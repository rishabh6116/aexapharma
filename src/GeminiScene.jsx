import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* Hero sphere: dark embossed sphere + orbit lines + emissive orange disc.
   Every transform is a pure function of scroll progress p (0..1), so reverse scroll restores the same state.
   Replace the procedural pattern with your own artwork via PATTERN_SRC (asset slot: hero-brand-pattern). */
const PATTERN_SRC = null;

export default function GeminiScene() {
  const box = useRef(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const el = box.current;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let R;
    const touch = matchMedia("(pointer:coarse)").matches; /* phones: lighter WebGL (no MSAA, 1x pixels, ~30fps) so scrolling stays smooth */
    try { R = new THREE.WebGLRenderer({ antialias: !touch, alpha: true, powerPreference: "low-power" }); } catch (e) { setFallback(true); return; }
    R.setPixelRatio(touch ? 1 : Math.min(devicePixelRatio, 1.5));
    el.appendChild(R.domElement);
    R.domElement.style.cssText = "width:100%;height:100%;display:block";
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50); cam.position.z = 7;

    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512;
    const x = cv.getContext("2d"); x.fillStyle = "#808080"; x.fillRect(0, 0, 1024, 512); x.strokeStyle = "#fff"; x.lineWidth = 7;
    for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { // placeholder pattern: interlocking rings
      const cx = i * 64 + 32, cy = j * 64 + 32;
      x.beginPath(); x.arc(cx - 12, cy, 18, 0, 7); x.stroke(); x.beginPath(); x.arc(cx + 12, cy, 18, 0, 7); x.stroke();
    }
    const tex = new THREE.CanvasTexture(cv); tex.wrapS = THREE.RepeatWrapping;
    if (PATTERN_SRC) new THREE.TextureLoader().load(PATTERN_SRC, (t) => { sph.material.bumpMap = t; sph.material.needsUpdate = true; draw(); });

    const G = new THREE.Group(); sc.add(G); const lines = [];
    const sph = new THREE.Mesh(new THREE.SphereGeometry(1.9, 64, 48), new THREE.MeshStandardMaterial({ color: 0x332f42, roughness: 0.55, metalness: 0.2, bumpMap: tex, bumpScale: 3 }));
    sph.material.transparent = true; sph.renderOrder = 2; /* sphere paints over the orbit lines, so they never show on top of it */
    G.add(sph);
    [[2.9, 0.9, 0.5, 0.2], [3.4, 1.1, -0.35, -0.5], [2.5, 0.6, 0.9, 0.9]].forEach(([a, b, rx, rz]) => {
      const pts = []; for (let i = 0; i <= 128; i++) { const t = (i / 128) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(t) * a, Math.sin(t) * b, 0)); }
      const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, depthTest: false }));
      l.renderOrder = 1; l.rotation.set(rx, 0, rz); G.add(l); lines.push(l);
    });
    const gc = document.createElement("canvas"); gc.width = gc.height = 128; const g = gc.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64); gr.addColorStop(0, "rgba(255,140,50,.9)"); gr.addColorStop(1, "rgba(255,122,26,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const disc = new THREE.Group();
    const dm = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48), new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true })); dm.renderOrder = 3; /* orange disc removed */
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.renderOrder = 3; glow.position.z = -0.01; sc.add(disc); /* disc + glow removed */
    const lo = new THREE.PointLight(0xff7a1a, 3.2, 20); lo.position.set(5, 1, 3); sc.add(lo);
    const lp = new THREE.PointLight(0x7b4dff, 2.2, 20); lp.position.set(-5, 2, 3); sc.add(lp); const amb = new THREE.AmbientLight(0x6a5f80, 0.8); sc.add(amb);

    /* dark-mode sphere skin: soft ember/purple haze like the page background (flat charcoal replaced) */
    const dc = document.createElement("canvas"); dc.width = 512; dc.height = 256; const dg = dc.getContext("2d");
    dg.fillStyle = "#17121f"; dg.fillRect(0, 0, 512, 256);
    [[90, 190, 150, "rgba(150,82,34,.55)"], [400, 60, 160, "rgba(104,70,200,.5)"], [250, 130, 120, "rgba(170,62,52,.32)"], [470, 210, 120, "rgba(120,80,40,.35)"], [30, 50, 110, "rgba(90,60,170,.35)"]].forEach(([cx, cy, r, c]) => {
      const rg = dg.createRadialGradient(cx, cy, 0, cx, cy, r); rg.addColorStop(0, c); rg.addColorStop(1, "rgba(0,0,0,0)"); dg.fillStyle = rg; dg.fillRect(0, 0, 512, 256); });
    const dtex = new THREE.CanvasTexture(dc); dtex.wrapS = THREE.RepeatWrapping; if (THREE.SRGBColorSpace) dtex.colorSpace = THREE.SRGBColorSpace;
    const ltc = document.createElement("canvas"); ltc.width = 512; ltc.height = 256; const lg = ltc.getContext("2d");
    lg.fillStyle = "#e9e4de"; lg.fillRect(0, 0, 512, 256);
    [[90, 190, 150, "rgba(255,150,70,.42)"], [400, 60, 160, "rgba(150,110,255,.38)"], [250, 130, 120, "rgba(240,110,80,.2)"], [470, 210, 120, "rgba(255,170,90,.3)"], [30, 50, 110, "rgba(150,110,255,.25)"]].forEach(([cx, cy, r, c]) => {
      const rg = lg.createRadialGradient(cx, cy, 0, cx, cy, r); rg.addColorStop(0, c); rg.addColorStop(1, "rgba(255,255,255,0)"); lg.fillStyle = rg; lg.fillRect(0, 0, 512, 256); });
    const ltex = new THREE.CanvasTexture(ltc); ltex.wrapS = THREE.RepeatWrapping; if (THREE.SRGBColorSpace) ltex.colorSpace = THREE.SRGBColorSpace;
    const tint = () => { const lt = document.documentElement.dataset.theme === "light"; lines.forEach((l) => { l.material.color.set(lt ? 0x14111a : 0xffffff); l.material.opacity = lt ? 0.35 : 0.28; });
      sph.material.color.set(lt ? 0x1c1a20 : 0x15121c); sph.material.emissive.set(0xffffff); sph.material.emissiveMap = lt ? ltex : dtex; sph.material.needsUpdate = true; sph.material.roughness = lt ? 0.8 : 0.7; amb.color.set(0xffffff); amb.intensity = lt ? 3.4 : 0.9; lo.intensity = lt ? 1.4 : 3.2; lp.intensity = lt ? 1 : 2.2; draw(); };
    const mo = new MutationObserver(tint); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    /* Phones / narrow screens: centre the sphere on the AEXA PHARMA + tagline block (measured from the page), so the text sits in the middle of the sphere exactly like on desktop. */
    let gy = 0;
    const measure = () => {
      const b = document.querySelector(".gm-brand"), t = document.querySelector(".gm-title"); if (!b || !t) return;
      const sr = el.getBoundingClientRect(), br = b.getBoundingClientRect(), tr = t.getBoundingClientRect();
      if (!sr.height) return;
      const cy = (br.top + tr.bottom) / 2 - sr.top;
      gy = (0.5 - cy / sr.height) * 2 * cam.position.z * Math.tan((cam.fov / 2) * Math.PI / 180);
    };
    let p = 0, run = false, vis = true, raf = 0;
    const draw = () => {
      const a = cam.aspect, k = a < 0.8 ? Math.min(0.58, a * 1.06) : a < 1.2 ? 0.82 : 1; /* phones: smaller sphere so the orbit lines show around it (scales with screen width) */
      G.scale.setScalar(k); G.position.set(0, a < 1.2 ? gy : 0, 0); /* no scroll-linked shift: the sphere stays fixed inside the hero, so it never drifts up and then pops back down */
      disc.position.set(a < 0.8 ? 1.9 : 3.1, a < 0.8 ? 1.6 : 0.5, 1.5); disc.scale.setScalar(k);
      R.render(sc, cam);
    };
    const size = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); measure(); draw(); };
    let last = 0;
    const loop = (t) => { if (!run) return; raf = requestAnimationFrame(loop); if (t - last < (touch ? 40 : 16)) return; last = t; sph.rotation.y = t * 0.00008; G.rotation.z = Math.sin(t * 0.0003) * 0.04; draw(); };
    const sync = () => { const on = vis && !rm && !document.hidden && p < 1; if (on && !run) { run = true; raf = requestAnimationFrame(loop); } else if (!on) run = false; };
    const prog = () => { p = Math.min(1, Math.max(0, scrollY / (el.clientHeight || innerHeight))); if (!run) draw(); };
    const onScroll = () => { if (!rm) prog(); sync(); };
    const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; sync(); }); io.observe(el);
    const lost = (e) => { e.preventDefault(); setFallback(true); run = false; };
    R.domElement.addEventListener("webglcontextlost", lost);
    addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); document.addEventListener("visibilitychange", sync);
    size(); prog(); sync(); tint();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { measure(); if (!run) draw(); }) : null;
    const copy = document.querySelector(".gm-copy"); if (ro && copy) ro.observe(copy);
    const re = () => { measure(); if (!run) draw(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(re);
    const t1 = setTimeout(re, 600), t2 = setTimeout(re, 1800);
    return () => {
      run = false; cancelAnimationFrame(raf); io.disconnect(); mo.disconnect(); if (ro) ro.disconnect(); clearTimeout(t1); clearTimeout(t2);
      removeEventListener("scroll", onScroll); removeEventListener("resize", size); document.removeEventListener("visibilitychange", sync);
      R.dispose(); R.domElement.remove();
    };
  }, []);
  return <div className={"gm-scene" + (fallback ? " nogl" : "")} ref={box} aria-hidden="true"><div className="gm-fb" /></div>;
}
