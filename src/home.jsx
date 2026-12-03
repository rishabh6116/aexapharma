import { useEffect, useRef, useState } from "react";
import { Link } from "./router.jsx";
import { Icon, HeroArt, VisualAids } from "./components.jsx";
import {
  COMPANY, LEGAL_NAME, PHONES, PILLS, THERAPIES, PRODUCTS, slugify, therapySlug,
} from "./data.js";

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

const Arrow = () => (
  <svg className="hm-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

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
  return (
    <section className="hm-hero" ref={ref} onMouseMove={onMove}>
      <div className="hm-blob b1" aria-hidden="true" /><div className="hm-blob b2" aria-hidden="true" /><div className="hm-blob b3" aria-hidden="true" />
      <div className="hm-grain" aria-hidden="true" />
      <div className="wrap hm-hero-grid">
        <div className="hm-copy">
          <h1 className="hm-title" aria-label="Advancing Health, Expanding Hope.">
            {words.map((w, i) => (
              <span className={"hm-w" + (i > 1 ? " grad" : "")} style={{ "--i": i }} key={w} aria-hidden="true">{w}&nbsp;</span>
            ))}
          </h1>
          <p className="hm-sub">Quality care, always there. {COMPANY} develops multi-therapeutic formulations for doctors, pharmacists and distributors across India.</p>
          <div className="hm-cta">
            <Link className="hm-btn primary" to="/products">Explore Products</Link>
            <Link className="hm-btn ghost" to="/contact">Partner with us</Link>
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

        <div className="hm-visual" aria-hidden="true">
          <div className="hm-ring r1"><i /></div>
          <div className="hm-ring r2"><i /><i /></div>
          <div className="hm-ring r3"><i /></div>
          <div className="hm-core"><HeroArt /></div>
          <span className="hm-cap c1" /><span className="hm-cap c2" /><span className="hm-cap c3" /><span className="hm-cap c4" />
        </div>
      </div>
      <a className="hm-scroll" href="#hm-about" aria-label="Scroll to content"><span /></a>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = ["WHO-GMP compliant", "Thane, Maharashtra", "13 formulations", "5 therapeutic areas", "Doctors · Pharmacists · Distributors", "Quality care, always there"];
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
  const featured = PRODUCTS.filter((p) => p.images).slice(0, 4);
  const call = PHONES && PHONES[0];
  const why = [
    ["shield", "WHO-GMP compliant", "Manufacturing engineered under WHO-GMP compliant conditions."],
    ["bolt", "Validated at every stage", "Checkpoints from raw material to the finished pack."],
    ["sun", "Multi-therapeutic range", "Twelve formulations across five therapeutic areas."],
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
            <Link className="hm-btn primary" to="/about">Know more <Arrow /></Link>
          </div>
          <div className="hm-tiles">
            {why.map(([ic, t, d], i) => (
              <article className="hm-tile rv" style={{ "--dl": i * 90 + "ms" }} key={t}>
                <span className="hm-ico"><Icon name={ic} /></span>
                <h3>{t}</h3>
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
                  <span className="hm-more">Explore <Arrow /></span>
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
              <h2 className="hm-h2">A glimpse of <span className="grad">our range</span></h2>
            </div>
            <Link className="hm-btn ghost" to="/products">View all products <Arrow /></Link>
          </div>
          <div className="hm-pgrid">
            {featured.map((p, i) => (
              <Link className="hm-pcard rv" style={{ "--dl": i * 90 + "ms" }} to={productPath(p)} key={p.name}>
                <span className="hm-pimg"><img src={p.images[0]} width="1000" height="1000" loading="lazy" alt={`${p.name} – ${p.indication} formulation pack by Aexa Pharma`} /></span>
                <span className="hm-pbody">
                  <span className="hm-ptag">{p.indication}</span>
                  <span className="hm-prow">
                    <strong>{p.name}</strong>
                    <span className="hm-more">View details</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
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
          <p className="center" style={{ marginTop: 34 }}><Link className="hm-btn ghost" to="/quality">Our quality standards <Arrow /></Link></p>
        </div>
      </section>

      <section className="hm-cta-band">
        <div className="hm-blob b1" aria-hidden="true" /><div className="hm-blob b2" aria-hidden="true" />
        <div className="wrap hm-cta-in rv">
          <h2>Partner with {COMPANY}</h2>
          <p>Whether you are a doctor, pharmacist or distributor, our team responds to every inquiry within one business day.</p>
          <div className="hm-roles"><span>Doctors</span><span>Pharmacists</span><span>Distributors</span></div>
          <div className="hm-cta">
            <Link className="hm-btn light" to="/contact">Get in touch <Arrow /></Link>
            {call && <a className="hm-btn outline" href={call.href}>Call {call.display}</a>}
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
              ["Our Products", "Twelve formulations across five therapeutic areas.", "/products"],
              ["Quality Standards", "Validated checkpoints from raw material to finished pack.", "/quality"],
              ["Careers", "Build a career in healthcare with our Thane-based team.", "/careers"],
            ].map(([t, d, to], i) => (
              <Link className="hm-link rv" style={{ "--dl": i * 80 + "ms" }} to={to} key={t}>
                <h3>{t}</h3><p>{d}</p><span className="hm-more">Know more <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
