/* 3D tilt + glare on cards via event delegation (no per-card wiring).
   Adds a perspective tilt toward the pointer; skipped on touch and for reduced motion. */
const GLARE = ".hm-card,.hm-tile,.hm-pcard,.hm-link,.hm-step";
const SEL = GLARE + ",.prod-card,.fm-card,.alt-grid>*,.feature-grid>*,.news article";
export function enableTilt3D() {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return () => {};
  let cur = null;
  const reset = (el) => { if (!el) return; el.style.transform = ""; el.style.removeProperty("--gx"); el.style.removeProperty("--gy"); el.classList.remove("tilting"); };
  const move = (e) => {
    const el = e.target.closest && e.target.closest(SEL);
    if (cur && cur !== el) { reset(cur); cur = null; }
    if (!el) return;
    cur = el;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.classList.add("tilting"); el.classList.toggle("glare", el.matches(GLARE));
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 9).toFixed(2)}deg) rotateY(${((px - 0.5) * 11).toFixed(2)}deg) translateZ(8px)`;
    el.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
  };
  const leave = () => { reset(cur); cur = null; };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerleave", leave);
  window.addEventListener("blur", leave);
  return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); window.removeEventListener("blur", leave); };
}
