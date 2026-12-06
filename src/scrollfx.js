/* Scroll-linked animation (no library). Each element gets a progress value --p (0 -> 1) as it
   scrolls into view and --c (-1..1, its position in the viewport); CSS turns them into 3D motion.
   Because it is scrubbed, it also plays backwards when you scroll up. Heroes get --hp (0..1). */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

const GROUPS = [
  ["sx-l", ".hm-about-grid > div:first-child, .two:not(.prod-two) > *:nth-child(odd)"],
  ["sx-r", ".hm-tiles, .two:not(.prod-two) > *:nth-child(even)"],
  ["sx-head", ".hm-head, .hm-cta-in, .about-close .wrap, .touch .wrap, .th"],
  ["sx", ".hm-card, .hm-pcard, .hm-link, .hm-step, .prod-card, .fm-card, .feature-grid > *, .alt-grid > *, .news article, .jobs li"],
];

/* Viewport top of an element WITHOUT its own transform (so the animation can't feed back into its own
   measurement). Uses the parent's real rect plus the small offset inside it. We avoid summing offsetTop up
   the whole page because this site uses CSS zoom, which makes offsetTop and scroll positions disagree. */
const stableTop = (el) => {
  const par = el.parentElement;
  if (!par) return el.getBoundingClientRect().top;
  const rel = el.offsetParent === par ? el.offsetTop : el.offsetTop - par.offsetTop;
  return par.getBoundingClientRect().top + rel;
};

export function enableScrollFx() {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const root = document.documentElement;


  const seen = new Set(), items = [], counts = new Map();
  GROUPS.forEach(([cls, sel]) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.remove("rv", "reveal", "in");
      el.classList.add(cls);
      const idx = counts.get(el.parentElement) || 0; counts.set(el.parentElement, idx + 1);
      items.push({ el, head: cls === "sx-head", d: (idx % 4) * 0.08, p: -1, c: 9, needC: el.classList.contains("hm-pcard") });
    });
  });
  const heroes = [...document.querySelectorAll(".hm-hero, .page-hero")];
  const steps = document.querySelector(".hm-steps");
  const marquee = document.querySelector(".hm-marquee");

  let lastY = window.scrollY, sk = 0, raf = 0, quiet = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight, sy = window.scrollY;
    root.style.setProperty("--k", window.innerWidth < 700 ? "0.55" : "1");

    /* read everything first, write after (avoids layout thrash) */
    const tops = items.map((it) => stableTop(it.el));
    const hs = items.map((it) => it.el.offsetHeight);
    const stepsTop = steps ? steps.getBoundingClientRect().top : 0;
    const heroH = heroes.map((h) => h.offsetHeight || 1);

    items.forEach((it, i) => {
      const top = tops[i];
      /* far off-screen and already settled: nothing to update */
      if ((it.p === 0 && top > vh * 1.6) || (it.p === 1 && (top < -vh * 1.6 - hs[i] || top > vh * 1.6))) return;
      const start = vh * (it.head ? 0.97 : 0.99), end = vh * (it.head ? 0.74 : 0.68);
      const p0 = clamp((start - top) / (start - end));
      const p = ease(clamp((p0 - it.d) / (1 - it.d)));
      const c = clamp((top + hs[i] / 2 - vh / 2) / vh, -1, 1);
      if (Math.abs(p - it.p) > 0.003) { it.el.style.setProperty("--p", p.toFixed(3)); it.p = p; }
      if (it.needC && Math.abs(c - it.c) > 0.003) { it.el.style.setProperty("--c", c.toFixed(3)); it.c = c; }
    });
    heroes.forEach((h, i) => h.style.setProperty("--hp", clamp(sy / heroH[i]).toFixed(3)));
    if (steps) steps.style.setProperty("--lp", clamp((vh * 0.88 - stepsTop) / (vh * 0.5)).toFixed(3));

    /* marquee leans with scroll speed */
    const v = sy - lastY; lastY = sy;
    sk += (clamp(v * 0.3, -6, 6) - sk) * 0.2;
    if (marquee) marquee.style.setProperty("--sk", sk.toFixed(2));
    quiet = Math.abs(v) > 0.5 || Math.abs(sk) > 0.05 ? 0 : quiet + 1;
    if (quiet < 8) raf = requestAnimationFrame(update);
  };
  const kick = () => { quiet = 0; if (!raf) raf = requestAnimationFrame(update); };

  update();
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick);
  window.addEventListener("load", kick);
  const ro = new ResizeObserver(kick); ro.observe(document.body);
  return () => {
    window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); window.removeEventListener("load", kick);
    ro.disconnect(); cancelAnimationFrame(raf);
  };
}
