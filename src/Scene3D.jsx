import { useEffect, useRef } from "react";
import * as THREE from "three";

/* Reusable 3D scenes. <Scene3D variant="molecule|helix|pills|gyro|product" theme="light|dark" />
   All variants: mouse parallax + scroll-driven spin, pause when off-screen / tab hidden,
   camera auto-fits the whole scene inside its box (nothing gets cropped). */
const ORANGE = 0xf7941d, TEAL = 0x1c6e8c, NAVY = 0x101a2e, WHITE = 0xffffff;
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.18, ...o });
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

const palette = (dark) => dark
  ? { a: ORANGE, b: 0x39b8da, c: 0xdfe9f2, d: WHITE, rung: 0xcfd8e3, ring: 0.7 }
  : { a: ORANGE, b: TEAL, c: NAVY, d: WHITE, rung: 0xd9d9d9, ring: 0.45 };

function capsuleMesh(color, scale = 1) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 8, 18), mat(color)));
  const half = new THREE.Mesh(new THREE.CapsuleGeometry(0.1601, 0.17, 8, 18), mat(WHITE, { roughness: 0.3, metalness: 0.05 }));
  half.position.y = -0.085; half.scale.set(1.001, 1, 1.001);
  g.add(half);
  g.rotation.z = Math.PI / 2; g.scale.setScalar(scale);
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}
function tabletMesh(color, scale = 1) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.13, 40), mat(color, { roughness: 0.4 })));
  const groove = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.012, 0.025), mat(0x000000, { transparent: true, opacity: 0.3 }));
  groove.position.y = 0.067; g.add(groove);
  g.scale.setScalar(scale);
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}
const floaty = (m, x, y, z, i) => { m.position.set(x, y, z); m.userData = { base: new THREE.Vector3(x, y, z), ph: i * 1.7, spin: 0.3 + (i % 5) * 0.07 }; return m; };
const driftAll = (list, t) => list.forEach((m) => {
  const u = m.userData;
  m.position.y = u.base.y + Math.sin(t * 0.9 + u.ph) * 0.28;
  m.rotation.x = t * u.spin; m.rotation.y = t * u.spin * 0.7;
});

/* ---------- variants: each returns { root, extent, update(t) } ---------- */
function buildMolecule(C) {
  const root = new THREE.Group(), mol = new THREE.Group(); root.add(mol);
  const N = 14, atoms = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
    atoms.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(1.9 + (i % 3) * 0.12));
  }
  const cols = [C.a, C.b, C.c, C.d];
  atoms.forEach((p, i) => {
    const s = i % 5 === 0 ? 0.3 : 0.17 + (i % 3) * 0.04;
    const m = new THREE.Mesh(new THREE.SphereGeometry(s, 32, 24), mat(cols[i % 4], { roughness: 0.25, metalness: 0.2 }));
    m.position.copy(p); mol.add(m);
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 2), mat(C.a, { roughness: 0.2, metalness: 0.25, flatShading: true }));
  mol.add(core);
  const bondMat = mat(C.rung, { roughness: 0.4, metalness: 0.3 });
  const bond = (a, b) => {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 8), bondMat);
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    mol.add(m);
  };
  atoms.forEach((p, i) => { bond(new THREE.Vector3(), p); if (i % 2 === 0) bond(p, atoms[(i + 3) % N]); });
  const rings = [];
  [[3.0, C.a, 0.25], [3.5, C.c, -0.5], [2.5, C.b, 0.9]].forEach(([R, c, tilt], i) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TorusGeometry(R, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: C.ring })));
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: c }));
    g.add(bead); g.rotation.set(Math.PI / 2 + tilt, i * 0.6, 0);
    g.userData = { speed: 0.25 + i * 0.12, R }; root.add(g); rings.push(g);
  });
  const caps = [[-3.4, 1.8, 1, C.a, 1.3], [3.6, 1.2, -0.5, C.b, 1.0], [-3.0, -2.2, 0.8, C.b, 0.9], [3.2, -2.0, 1.2, C.a, 1.15], [0.4, 3.3, -1, C.a, 0.8]]
    .map(([x, y, z, c, s], i) => { const m = floaty(capsuleMesh(c, s), x, y, z, i); root.add(m); return m; });
  return { root, extent: 4.4, update(t, sp = 0) {
    mol.scale.setScalar(1 + sp * 0.55); root.position.y = sp * -0.7; root.position.x = sp * 0.5;
    mol.rotation.y = t * 0.35 + sp * 2.2; mol.rotation.x = Math.sin(t * 0.4) * 0.25; core.rotation.y = -t * 0.8;
    rings.forEach((g) => { const a = t * g.userData.speed * 2; g.children[1].position.set(Math.cos(a) * g.userData.R, Math.sin(a) * g.userData.R, 0); g.rotation.z = t * g.userData.speed * 0.2; g.scale.setScalar(1 + sp * 0.35); });
    driftAll(caps, t);
    caps.forEach((m, i) => { m.position.x = m.userData.base.x * (1 + sp * 0.5); m.position.z = m.userData.base.z + sp * 2 * (i % 2 ? 1 : -1); });
  } };
}

function buildHelix(C) {
  const root = new THREE.Group(), h = new THREE.Group(); root.add(h);
  const n = 26, H = 7.2, R = 1.25, turns = 2.4;
  const sg = new THREE.SphereGeometry(0.2, 24, 18), m1 = mat(C.a), m2 = mat(C.b), rungM = mat(C.rung, { roughness: 0.5 });
  const rungLen = R * 2, rg = new THREE.CylinderGeometry(0.045, 0.045, rungLen, 8);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), y = (u - 0.5) * H, a = u * turns * Math.PI * 2;
    const p1 = new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R), p2 = new THREE.Vector3(-p1.x, y, -p1.z);
    const s1 = new THREE.Mesh(sg, m1), s2 = new THREE.Mesh(sg, m2);
    s1.position.copy(p1); s2.position.copy(p2);
    const rod = new THREE.Mesh(rg, rungM); rod.position.set(0, y, 0);
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
    h.add(s1, s2, rod);
  }
  h.rotation.z = 0.35;
  const caps = [[-3.0, 2.2, 1, C.a, 1.0], [3.1, -1.6, 0.8, C.b, 1.1], [2.8, 2.6, -0.8, C.b, 0.8], [-2.9, -2.4, 0.6, C.a, 0.9]]
    .map(([x, y, z, c, s], i) => { const m = floaty(capsuleMesh(c, s), x, y, z, i); root.add(m); return m; });
  return { root, extent: 4.3, update(t) { h.rotation.y = t * 0.5; driftAll(caps, t); } };
}

function buildPills(C) {
  const root = new THREE.Group(), items = [];
  const cols = [C.a, C.b, C.a, C.d];
  for (let i = 0; i < 18; i++) {
    const th = rnd(i, 1) * Math.PI * 2, ph = Math.acos(2 * rnd(i, 2) - 1), r = 2.3 + rnd(i, 3) * 1.4;
    const x = r * Math.sin(ph) * Math.cos(th), y = r * Math.cos(ph) * 0.95, z = r * Math.sin(ph) * Math.sin(th) * 0.6;
    const s = 0.8 + rnd(i, 4) * 0.8;
    const m = floaty(i % 3 === 0 ? tabletMesh(cols[i % 4], s) : capsuleMesh(cols[i % 4], s), x, y, z, i);
    root.add(m); items.push(m);
  }
  const big = capsuleMesh(C.a, 2.6); root.add(big);
  return { root, extent: 4.5, update(t) { driftAll(items, t); big.rotation.y = t * 0.6; big.rotation.z = Math.sin(t * 0.5) * 0.4; big.rotation.x = t * 0.25; } };
}

function buildGyro(C) {
  const root = new THREE.Group(), gy = new THREE.Group(); root.add(gy);
  const rings = [[1.7, 0.05, C.a, 0.9], [2.4, 0.045, C.b, -0.7], [3.1, 0.04, C.c, 0.5]].map(([R, w, c, sp]) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TorusGeometry(R, w, 12, 160), mat(c, { roughness: 0.3, metalness: 0.35 })));
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 16), mat(c)); b.position.set(R, 0, 0); g.add(b);
    g.userData = { sp }; gy.add(g); return g;
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 1), mat(C.a, { roughness: 0.2, metalness: 0.25, emissive: C.a, emissiveIntensity: 0.3, flatShading: true }));
  gy.add(core);
  return { root, extent: 3.7, update(t) {
    rings.forEach((g, i) => { g.rotation.x = t * g.userData.sp * 0.6 + i; g.rotation.y = t * g.userData.sp * 0.4 + i * 1.3; });
    core.rotation.y = t * 0.7; core.rotation.x = t * 0.4;
  } };
}

function buildProduct(C) {
  const root = new THREE.Group();
  const cap = capsuleMesh(C.a, 3.3), tab = tabletMesh(C.d, 2.6);
  cap.position.set(-0.6, 0.4, 0); tab.position.set(1.7, -1.3, 0.5); root.add(cap, tab);
  const dots = []; for (let i = 0; i < 10; i++) { const m = floaty(new THREE.Mesh(new THREE.SphereGeometry(0.09 + rnd(i, 7) * 0.08, 16, 12), mat(i % 2 ? C.b : C.a)), (rnd(i, 8) - 0.5) * 7, (rnd(i, 9) - 0.5) * 7, (rnd(i, 10) - 0.5) * 2, i); root.add(m); dots.push(m); }
  return { root, extent: 4.4, update(t) {
    cap.rotation.y = t * 0.6; cap.rotation.x = Math.sin(t * 0.5) * 0.35; cap.position.y = 0.4 + Math.sin(t) * 0.18;
    tab.rotation.x = t * 0.5; tab.rotation.z = t * 0.3; tab.position.y = -1.3 + Math.cos(t * 0.9) * 0.15;
    dots.forEach((m) => { m.position.y = m.userData.base.y + Math.sin(t * 0.8 + m.userData.ph) * 0.25; });
  } };
}
const BUILD = { molecule: buildMolecule, helix: buildHelix, pills: buildPills, gyro: buildGyro, product: buildProduct };

export default function Scene3D({ variant = "molecule", theme = "light" }) {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, theme === "dark" ? 0x8fb8d8 : 0xffe2bd, 1.05));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 5, 6); scene.add(key);
    const rim = new THREE.PointLight(ORANGE, 40, 20); rim.position.set(-5, -2, 3); scene.add(rim);

    const built = (BUILD[variant] || buildMolecule)(palette(theme === "dark"));
    scene.add(built.root);

    const size = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const t = Math.tan((camera.fov * Math.PI) / 360);
      camera.position.z = Math.max(built.extent / t, built.extent / (t * Math.min(1, camera.aspect))) * 1.04;
      camera.updateProjectionMatrix();
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(el);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => { mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2; mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true, raf = 0; const t0 = performance.now();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(el);

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (now - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
      const sp = reduce ? 0 : Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      if (!reduce) built.update(t, sp);
      built.root.rotation.y = mouse.x * 0.35 + 0;
      built.root.rotation.x = mouse.y * 0.2;
      camera.position.x = mouse.x * 0.5; camera.position.y = -mouse.y * 0.35; camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [variant, theme]);
  return <div ref={host} className="s3d" aria-hidden="true" />;
}
