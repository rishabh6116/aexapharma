import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "./router.jsx";
import { Icon, HeroArt, VisualAids, Faq } from "./components.jsx";
import { HOME_FAQS } from "./seo.js";
import {
  COMPANY, LEGAL_NAME, PHONES, PILLS, THERAPIES, PRODUCTS, slugify, therapySlug,
} from "./data.js";

const Scene3D = lazy(() => import("./Scene3D.jsx"));
const productPath = (p) => `/products/${slugify(p.name)}`;
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Reveal-on-scroll for every .rv element on the page */
function useRv() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".rv")];
    if (!("IntersectionObserver" in window) || reduced()) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* Number that counts up when it scrolls into view (non-numeric values are shown as-is) */
function Counter({ value }) {
  const isNum = /^\d+$/.test(String(value));
  const ref = useRef(null);
  const [n, setN] = useState(isNum ? 0 : value);
  useEffect(() => {
    if (!isNum) return;
    const target = Number(value);
    if (!("IntersectionObserver" in window) || reduced()) { setN(target); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), D = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / D);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, isNum]);
  return <span ref={ref}>{n}</span>;
}


/* ---------------- Hero ---------------- */
function Hero() {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || reduced()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const words = ["Advancing", "Health,", "Expanding", "Hope."];
  const brand = "AEXA PHARMA";
  const lockRef = useRef(null);

  /* Align the tagline: starts under the "E" of AEXA, line 1 ends under the "M" of PHARMA.
     Everything is measured in layout units and applied as ratios/em, so it stays correct at any screen size. */
  useLayoutEffect(() => {
    const lock = lockRef.current;
    if (!lock) return;
    const fit = () => {
      const h1 = lock.querySelector(".hm-title");
      const chars = lock.querySelectorAll(".hm-bc");
      const w0 = lock.querySelector('.hm-w[data-k="0"]');
      const w1 = lock.querySelector('.hm-w[data-k="1"]');
      if (!h1 || chars.length < 10 || !w0 || !w1) return;
      const stats = lock.parentElement && lock.parentElement.querySelector(".hm-stats");
      if (stats) stats.style.left = window.innerWidth < 900 ? "0px" : "-6px"; /* small nudge left of exact centre */
      if (window.innerWidth < 900) { h1.style.removeProperty("--k"); h1.style.removeProperty("margin-left"); return; }
      const startX = chars[1].offsetLeft;                         // left edge of E
      const endX = chars[9].offsetLeft + chars[9].offsetWidth;    // right edge of M
      const target = endX - startX;
      const k0 = 0.5;
      h1.style.setProperty("--k", k0);
      h1.style.marginLeft = "0px";
      const line1 = w1.offsetLeft + w1.offsetWidth - w0.offsetLeft;
      if (!line1) return;
      h1.style.setProperty("--k", (k0 * target / line1).toFixed(4));
      h1.style.marginLeft = (startX / lock.offsetWidth * 100).toFixed(3) + "%";
    };
    fit();
    const again = () => requestAnimationFrame(fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
  }, []);

  return (
    <section className="hm-hero" ref={ref} onMouseMove={onMove}>
      <div className="hm-blob b1" aria-hidden="true" /><div className="hm-blob b2" aria-hidden="true" /><div className="hm-blob b3" aria-hidden="true" />
      <div className="hm-grain" aria-hidden="true" />
      <div className="wrap hm-hero-grid">
        <div className="hm-copy">
          <div className="hm-lockup-wrap">
          <div className="hm-lockup" ref={lockRef}>
            <div className="hm-brand" aria-hidden="true">
              {brand.split("").map((c, i) => <span className="hm-bc" key={i}>{c === " " ? "\u00a0" : c}</span>)}
            </div>
            <h1 className="hm-title" aria-label="Advancing Health, Expanding Hope.">
              {words.map((w, i) => (
                <span key={w}>
                  <span className={"hm-w" + (i > 1 ? " grad" : "")} data-k={i} style={{ "--i": i }} aria-hidden="true">{w}</span>
                  {i === 1 ? <br /> : " "}
                </span>
              ))}
            </h1>
          </div>
          <div className="hm-stats">
            {PILLS.map(([big, small]) => (
              <div className="hm-stat" key={small}>
                <b><Counter value={big} /></b>
                <span>{small}</span>
              </div>
            ))}
          </div>
          </div>
        </div>

        <div className="hm-visual hm-visual3d" aria-hidden="true">
          <div className="hm-core hm-core-fallback"><HeroArt /></div>
          <Suspense fallback={null}><Scene3D /></Suspense>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = ["WHO-GMP compliant", "Thane, Maharashtra", "42 ethical brands", "6 segments", "Doctors · Pharmacists · Distributors", "Quality care, always there"];
  const row = (k) => (
    <ul className="hm-mq-row" aria-hidden={k > 0} key={k}>
      {items.map((t) => <li key={t + k}><i />{t}</li>)}
    </ul>
  );
  return <div className="hm-marquee"><div className="hm-mq-track">{row(0)}{row(1)}</div></div>;
}

/* ---------------- Home ---------------- */
export default function HomePage() {
  useRv();
  const featured = PRODUCTS.filter((p) => p.images).slice(0, 5);
  const call = PHONES && PHONES[0];
  const why = [
    ["shield", "WHO-GMP compliant", "Manufacturing engineered under WHO-GMP compliant conditions."],
    ["bolt", "Validated at every stage", "Checkpoints from raw material to the finished pack."],
    ["sun", "Multi-therapeutic range", "Thirteen formulations across five therapeutic areas."],
    ["lungs", "Fast, direct response", "Every inquiry answered within one business day."],
  ];
  const steps = [
    ["01", "Raw material", "Inputs are verified before they enter production."],
    ["02", "Validated production", "WHO-GMP compliant processes, validated at every stage."],
    ["03", "Finished pack checks", "Safety and efficacy standards applied to every batch."],
    ["04", "Reaches patients", "Delivered through doctors, pharmacists and distributors."],
  ];
  return (
    <>
      <Hero />
      <Marquee />

      <section className="hm-sec hm-about" id="hm-about">
        <div className="wrap hm-about-grid">
          <div className="rv">
            <span className="hm-kicker">Who we are</span>
            <h2 className="hm-h2">Healthcare built on <span className="grad">trust and quality</span></h2>
            <p className="hm-lead">
              {LEGAL_NAME} develops and manufactures multi-therapeutic formulations for hospitals,
              pharmacies and distribution networks, engineered under WHO-GMP compliant conditions
              and validated at every stage of production. We are based in Thane, Maharashtra.
            </p>
            <Link className="hm-btn primary" to="/about">Know more</Link>
          </div>
          <div className="hm-tiles">
            {why.map(([ic, t, d], i) => (
              <article className="hm-tile rv" style={{ "--dl": i * 90 + "ms" }} key={t}>
                <span className="hm-cardtop">
                  <span className="hm-ico sm"><Icon name={ic} /></span>
                  <h3>{t}</h3>
                </span>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hm-sec hm-spec">
        <div className="wrap">
          <div className="hm-head rv">
            <span className="hm-kicker">Our expertise</span>
            <h2 className="hm-h2">Coverage across <span className="grad">five core specialties</span></h2>
            <p className="hm-lead">From dual-action antibacterials to daily antioxidant support, our portfolio is built around one principle: quality care, always there.</p>
          </div>
          <div className="hm-bento">
            {THERAPIES.map((t, i) => (
              <Link to={`/products#${therapySlug(t)}`} className={"hm-card rv s" + (i + 1)} style={{ "--dl": i * 80 + "ms" }} key={t.name}>
                <span className="hm-cardtop">
                  <span className="hm-ico sm"><Icon name={t.icon} /></span>
                  <h3>{t.name}</h3>
                </span>
                <p>{t.desc}</p>
                <span className="hm-foot">
                  <span className="hm-tags">{t.products.slice(0, 4).map((n) => <em key={n}>{n}</em>)}</span>
                  <span className="hm-more">Explore</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="hm-slides"><VisualAids /></div>

      <section className="hm-sec hm-prod">
        <div className="wrap">
          <div className="hm-head row rv">
            <div>
              <span className="hm-kicker">Our products</span>
              <h2 className="hm-h2">A glimpse of <span className="grad">our products</span></h2>
            </div>
            <Link className="hm-btn ghost" to="/products">View all products</Link>
          </div>
          <div className="hm-pgrid">
            {featured.map((p, i) => (
              <Link className="hm-pcard rv" style={{ "--dl": i * 90 + "ms" }} to={productPath(p)} key={p.name}>
                <span className="hm-pimg">
                  <img src={p.images[0]} width="1000" height="1000" loading="lazy" alt={`${p.name} – ${p.indication} formulation pack by Aexa Pharma`} />
                  <span className="hm-ptag">{p.indication}</span>
                </span>
                <span className="hm-pbody">
                  <span className="hm-ptext">
                    <strong>{p.name}</strong>
                    <span className="hm-more">View details</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <nav className="seo-links" aria-label="All AEXA Pharma formulations">
            <h3>All AEXA Pharma formulations</h3>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.name}><Link to={productPath(p)}>{p.name}</Link><span>{p.formulation.map(([m]) => m).join(" + ")}</span></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="hm-sec hm-process">
        <div className="wrap">
          <div className="hm-head center rv">
            <span className="hm-kicker">Quality first</span>
            <h2 className="hm-h2">From raw material to <span className="grad">finished pack</span></h2>
          </div>
          <ol className="hm-steps">
            {steps.map(([n, t, d], i) => (
              <li className="hm-step rv" style={{ "--dl": i * 110 + "ms" }} key={n}>
                <span className="hm-dot">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <p className="center" style={{ marginTop: 34 }}><Link className="hm-btn ghost" to="/quality">Our quality standards</Link></p>
        </div>
      </section>

      <Faq items={HOME_FAQS} title="About AEXA Pharma – frequently asked questions" />

      <section className="hm-cta-band">
        <div className="hm-blob b1" aria-hidden="true" /><div className="hm-blob b2" aria-hidden="true" />
        <div className="wrap hm-cta-in rv">
          <h2>Partner with {COMPANY}</h2>
          <p>Whether you are a doctor, pharmacist or distributor, our team responds to every inquiry within one business day.</p>
          <div className="hm-roles"><span>Doctors</span><span>Pharmacists</span><span>Distributors</span></div>
          <div className="hm-cta">
            <Link className="hm-btn primary" to="/contact">Get in touch</Link>
            {call && <a className="hm-btn ghost" href={call.href}>Call {call.display}</a>}
          </div>
        </div>
      </section>

      <section className="hm-sec hm-more-sec">
        <div className="wrap">
          <div className="hm-head rv">
            <h2 className="hm-h2">Find more about <span className="grad">{COMPANY}</span></h2>
          </div>
          <div className="hm-links">
            {[
              ["About Us", "Who we are, what we stand for and where we are headed.", "/about"],
              ["Our Products", "Thirteen formulations across five therapeutic areas.", "/products"],
              ["Quality Standards", "Validated checkpoints from raw material to finished pack.", "/quality"],
            ].map(([t, d, to], i) => (
              <Link className="hm-link rv" style={{ "--dl": i * 80 + "ms" }} to={to} key={t}>
                <h3>{t}</h3><p>{d}</p><span className="hm-more">Know more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
