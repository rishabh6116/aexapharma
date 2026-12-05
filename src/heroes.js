/* Hero images per route. We preload them before a page change (and on link hover) so the new page
   appears with its picture already decoded, instead of popping in after a blank moment. */
const HERO = {
  "/about": "/assets/about-hero-full.webp",
  "/products": "/assets/products-hero-full-v2.webp",
  "/quality": "/assets/quality-hero-full.webp",
  "/responsibility": "/assets/responsibility-hero-full.webp",
  "/gallery": "/assets/gallery-hero-full.webp",
  "/contact": "/assets/contact-hero-full.webp",
};
const done = new Map();

export function preloadRoute(to, maxWait = 900) {
  const path = (to || "").split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";
  const src = HERO[path];
  if (!src) return Promise.resolve();
  if (!done.has(src)) {
    done.set(src, new Promise((resolve) => {
      const img = new Image();
      img.onload = img.onerror = () => resolve();
      img.src = src;
      if (img.decode) img.decode().then(resolve, resolve);
    }));
  }
  return Promise.race([done.get(src), new Promise((r) => setTimeout(r, maxWait))]);
}
