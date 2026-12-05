import { useEffect, useRef } from "react";
import * as THREE from "three";

/* Site-wide ambient layer: small 3D capsules, tablets and spheres drift down the page margins,
   moving at different speeds as you scroll (parallax) and spinning with scroll. Pure decoration:
   pointer-events none, desktop only, off for reduced-motion, paused when the tab is hidden. */
const COLORS = [0xf7941d, 0x1c6e8c, 0xf7941d, 0x39b8da, 0xffb866];
const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.3, metalness: 0.15 });
const rnd = (i, k) => { const x = Math.sin(i * 91.3 + k * 17.7) * 43758.5453; return x - Math.floor(x); };

export default function Ambient3D() {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 1100) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -600, 600);
    camera.position.z = 100;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffe2bd, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(2, 3, 5); scene.add(key);

    const items = [];
    const cg = new THREE.CapsuleGeometry(0.16, 0.34, 6, 14), hg = new THREE.CapsuleGeometry(0.1601, 0.17, 6, 14);
    const tg = new THREE.CylinderGeometry(0.3, 0.3, 0.13, 28), sg = new THREE.SphereGeometry(0.28, 20, 14);
    const white = mat(0xffffff);
    for (let i = 0; i < 12; i++) {
      const kind = i % 3, color = COLORS[i % COLORS.length], g = new THREE.Group();
      if (kind === 0) { const c = new THREE.Mesh(cg, mat(color)), h = new THREE.Mesh(hg, white); h.position.y = -0.085; const w = new THREE.Group(); w.add(c, h); w.rotation.z = Math.PI / 2; g.add(w); }
      else if (kind === 1) g.add(new THREE.Mesh(tg, mat(color)));
      else g.add(new THREE.Mesh(sg, mat(color)));
      scene.add(g);
      items.push({ g, side: i % 2 ? 1 : -1, rx: rnd(i, 1), base: rnd(i, 2), speed: 0.18 + rnd(i, 3) * 0.5, k: 0.5 + rnd(i, 4) * 0.7, spin: 0.2 + rnd(i, 5) * 0.5, ph: rnd(i, 6) * 6.28 });
    }

    let W = 1, H = 1, gutter = 36;
    const size = () => {
      W = window.innerWidth; H = window.innerHeight;
      renderer.setSize(W, H, false);
      camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2; camera.updateProjectionMatrix();
      gutter = Math.max(0, (W - Math.min(W, 1400)) / 2) + 36;   // free space beside the content column
    };
    size();
    window.addEventListener("resize", size);

    let raf = 0; const t0 = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const t = (now - t0) / 1000, sy = window.scrollY, span = H + 160;
      items.forEach((it, i) => {
        const px = Math.max(18, Math.min(46, gutter - 12)) * it.k * 1.15;
        const x = it.side < 0 ? 6 + px / 2 + it.rx * Math.max(0, gutter - px - 10) : W - 6 - px / 2 - it.rx * Math.max(0, gutter - px - 10);
        let y = (it.base * span - sy * it.speed + t * 6 * it.speed) % span; if (y < 0) y += span; y -= 80;
        it.g.position.set(x - W / 2 + Math.sin(t * 0.6 + it.ph) * 3, H / 2 - y, 0);
        it.g.scale.setScalar(px / 0.66);
        it.g.rotation.x = t * it.spin + sy * 0.004; it.g.rotation.y = t * it.spin * 0.7 + i;
      });
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf); window.removeEventListener("resize", size);
      [cg, hg, tg, sg].forEach((g) => g.dispose());
      scene.traverse((o) => { if (o.material) o.material.dispose(); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div ref={host} className="amb3d" aria-hidden="true" />;
}
