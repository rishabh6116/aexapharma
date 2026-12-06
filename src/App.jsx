import { useEffect, useLayoutEffect, useState, useRef } from "react";
import { flushSync } from "react-dom";
import "./styles.css";
import "./gemini.css";
import { useLocation } from "./router.jsx";
import { preloadRoute } from "./heroes.js";
import { enableTilt3D } from "./tilt3d.js";
import { enableScrollFx } from "./scrollfx.js";
import { Header, Footer } from "./components.jsx";
import {
  Home, About, Products, ProductDetail, Quality, Responsibility,
  Media, Contact, Privacy, Disclaimer, NotFound,
} from "./pages.jsx";

const ROUTES = {
  "/": Home,
  "/about": About,
  "/products": Products,
  "/quality": Quality,
  "/responsibility": Responsibility,
  "/gallery": Media,
  "/contact": Contact,
  "/privacy-policy": Privacy,
  "/disclaimer": Disclaimer,
};

/* Fade-up elements as they scroll into view */
function useReveal(path) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll(".th,.fm-card,.prod-card,.alt-grid>*,.two>*,.touch .wrap,.feature-grid>*,.jobs li,.news article,.contact-grid>*,.about-close .wrap")].filter((el) => !el.className.split(" ").some((c) => c.startsWith("sx")));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
    return () => io.disconnect();
  }, [path]);
}

function useScrolled() {
  useEffect(() => {
    const on = () => {
      document.querySelector(".header")?.classList.toggle("scrolled", window.scrollY > 8);
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      document.querySelector(".wa-float")?.classList.toggle("show", window.scrollY > 400);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
}


export default function App() {
  const { path } = useLocation();
  const [shown, setShown] = useState(path);
  const [leaving, setLeaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const first = useRef(true);

  /* Page change: the AEXA logo animation (same as the loading screen) fades in, the next page's hero image
     is preloaded and swapped in underneath it, then the logo fades away. Reduced-motion users get an instant swap. */
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (path === shown) return;
    let cancelled = false;
    const timers = [];
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const swap = () => {
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      setShown(path);
      requestAnimationFrame(() => { root.style.scrollBehavior = ""; });
    };
    if (reduce) { preloadRoute(path).then(() => { if (!cancelled) swap(); }); return () => { cancelled = true; }; }
    setBusy(true);
    const fadeIn = new Promise((r) => timers.push(setTimeout(r, 260)));
    Promise.all([preloadRoute(path), fadeIn]).then(() => {
      if (cancelled) return;
      swap();
      timers.push(setTimeout(() => { if (!cancelled) setBusy(false); }, 520));
    });
    return () => { cancelled = true; timers.forEach(clearTimeout); setBusy(false); };
  }, [path]);

  useLayoutEffect(() => enableScrollFx(), [shown]);   /* scroll-linked animations (runs before paint so nothing flashes) */
  useEffect(() => enableTilt3D(), [shown]);
  useReveal(shown);
  useScrolled();
  let page;
  if (shown.startsWith("/products/")) page = <ProductDetail slug={shown.slice("/products/".length)} />;
  else {
    const Page = ROUTES[shown] || NotFound;
    page = <Page />;
  }
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <main id="main" key={shown} className={"page-fade" + (leaving ? " leaving" : "")}>{page}</main>
      <Footer />
      <div className={"route-loader" + (busy ? " on" : "")} aria-hidden="true"><div className="rl-box"><img src="/icon.svg" width="512" height="512" alt="" /></div></div>
      <a className="wa-float" href="https://wa.me/916393359969?text=Hi" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M16.003 3C8.83 3 3 8.83 3 16c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.72A12.94 12.94 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16.003 3zm0 23.7c-1.97 0-3.9-.53-5.58-1.53l-.4-.24-3.98 1.02 1.06-3.88-.26-.4A10.66 10.66 0 0 1 5.3 16c0-5.9 4.8-10.7 10.7-10.7 5.9 0 10.7 4.8 10.7 10.7 0 5.9-4.8 10.7-10.697 10.7zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.58-.95-.84-1.59-1.89-1.77-2.2-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.08 1.3 3.29.16.21 2.25 3.44 5.46 4.82.76.33 1.36.52 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.16-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z"/></svg>
      </a>
    </>
  );
}
