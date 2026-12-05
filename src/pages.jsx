import { useState } from "react";
import { Link, useLocation, usePage } from "./router.jsx";
import HomePage from "./home.jsx";
import { Icon, HeroArt, GlassArt, PageHero, ContactForm, EmailLink, MapEmbed, VisualAids, Faq, ImageLightbox } from "./components.jsx";
import { productAbout, productFaqs } from "./seo.js";
import {
  COMPANY, LEGAL_NAME, ADDRESS, EMAIL, EMAILS, PHONES, PILLS, THERAPIES, PRODUCTS, QUALITY,
  VISION, MISSION, MISSION_LONG, VALUES, ABOUT_INTRO, BELIEF, STRIVE, PROMISES, DIRECTOR, RESPONSIBILITY, NEWS, OPENINGS, slugify, therapySlug,
} from "./data.js";

const sameProduct = (n, p) => n === p.name || n.startsWith(p.name + " ");
const productTherapy = (p) => THERAPIES.find((t) => t.products.some((n) => sameProduct(n, p)));
const productPath = (p) => `/products/${slugify(p.name)}`;

function ProductCard({ p }) {
  const showDose = (d) => d && !/^[\u2013\u2014-]+$/.test(String(d).trim());
  return (
    <article className="rel-card">
      <Link className="rel-img" to={productPath(p)} aria-label={p.name}>
        {p.images
          ? <img src={p.images[0]} width="1000" height="1000" loading="lazy" alt={`${p.name} – ${p.indication} formulation pack by Aexa Pharma`} />
          : <span className="rel-ph" aria-hidden="true"><svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 20.5a4.95 4.95 0 0 1-7-7l10-10a4.95 4.95 0 0 1 7 7z" /><path d="M8.5 8.5l7 7" /></svg></span>}
      </Link>
      <div className="rel-main">
        <span className="rel-tag">{p.indication}</span>
        <h3><Link to={productPath(p)}>{p.name}</Link></h3>
        <p className="rel-benefit">{p.benefit}</p>
      </div>
      <div className="rel-form">
        <span className="rel-label">Active formulation</span>
        <ul>
          {p.formulation.map(([mol, dose]) => <li key={mol}>{mol}{showDose(dose) && <b>{dose}</b>}</li>)}
        </ul>
      </div>
      <Link className="rel-btn" to={productPath(p)}>View details</Link>
    </article>
  );
}

/* ---------------- Home (redesigned: see home.jsx) ---------------- */
export function Home() {
  usePage("");
  return <HomePage />;
}

/* ---------------- About ---------------- */
export function About() {
  usePage("About Us", `${LEGAL_NAME} is a pharmaceutical company based in Thane, Maharashtra.`);
  return (
    <>
      <PageHero title="About Us" bg={{ src: "/assets/about-hero-full.webp", width: 2200, height: 943 }}><p>{ABOUT_INTRO}</p></PageHero>
      <section className="alt">
        <div className="wrap alt-grid">
          <div className="alt-art about-img"><img src="/assets/about-intro.webp" width="1400" height="788" loading="lazy" alt="Pharmacist handing a medicine pack to a smiling customer at a pharmacy counter" /></div>
          <div>
            <h2 className="blue-h">Introducing {LEGAL_NAME}</h2>
            <p>{MISSION_LONG}</p>
            <p>{BELIEF}</p>
          </div>
        </div>
      </section>
      <section className="findmore">
        <div className="wrap">
          <h2 className="orange-h">Our Core Values</h2>
          <div className="fm-grid">
            {VALUES.map(([t, d]) => <article className="fm-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
          <p style={{ marginTop: 30 }}>{STRIVE}</p>
        </div>
      </section>
      <section className="alt">
        <div className="wrap two">
          <div><h2 className="blue-h">Our Vision</h2><p>{VISION}</p></div>
          <div><h2 className="blue-h">Our Mission</h2><p>{MISSION}</p></div>
        </div>
      </section>
      <section className="alt tint about-close">
        <div className="wrap center">
          <h2 className="orange-h">{COMPANY}</h2>
          <p className="about-tag">Always for the best formulation</p>
          <div className="chips" style={{ justifyContent: "center" }}>
            {PROMISES.map((x) => <span className="chip" key={x}>{x}</span>)}
          </div>
          <div className="about-sign"><span className="about-name">{DIRECTOR.name}</span><span className="about-role">{DIRECTOR.role}</span></div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Products ---------------- */
const ORDERED = THERAPIES.flatMap((t) =>
  t.products.map((n) => PRODUCTS.find((x) => sameProduct(n, x))).filter(Boolean).map((p, k) => ({ p, t, first: k === 0 }))
);
export function Products() {
  usePage("Products", "Aexa Pharma formulations across anti-infective, gastroenterology, respiratory, pain management and daily-support categories.");
  return (
    <>
      <PageHero title="Products" bg={{ src: "/assets/products-hero-full-v2.webp", width: 2200, height: 943 }}>
        <p>We produce a focused portfolio of multi-therapeutic formulations targeting a range of acute and chronic conditions. Our range spans five therapeutic areas, each manufactured under WHO-GMP compliant conditions.</p>
      </PageHero>
      {ORDERED.map(({ p, t, first }, i) => (
        <section id={first ? therapySlug(t) : undefined} key={p.name} className={`alt th-sec ${i % 2 ? "" : "tint"}`}>
          <div className="wrap">
            <article className={`alt-grid th-row ${i % 2 ? "rev" : ""}`}>
              <Link to={productPath(p)} className={`alt-art th-art icon-art${p.images ? " has-img" : ""}`} aria-label={p.name}>
                {p.images
                  ? <img src={p.images[0]} width="1000" height="1000" loading="lazy" alt={`${p.name} – ${p.indication} formulation pack by Aexa Pharma`} />
                  : <Icon name={t.icon} />}
              </Link>
              <div>
                <h2 className="blue-h">{p.name}</h2>
                <p>{p.benefit}</p>
                <div className="chips th-chips">
                  {p.formulation.map(([m, d]) => (
                    <span className="chip chip-ing" key={m}>
                      <b>{m}</b>{d !== "—" && <em>{d}</em>}
                    </span>
                  ))}
                </div>
                <div className="th-actions">
                  <Link className="btn sm" to={productPath(p)}>View Details</Link>{" "}
                  <Link className="btn sm ghost-o" to={`/contact?product=${encodeURIComponent(p.name)}`}>Inquire Now</Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      ))}
    </>
  );
}

export function ProductDetail({ slug }) {
  const p = PRODUCTS.find((x) => slugify(x.name) === slug);
  const [zoomImg, setZoomImg] = useState(null); // src of the pack image shown enlarged (null = closed)
  usePage(p ? p.name : "Product not found", p && p.benefit);
  if (!p) return <NotFound />;
  const t = productTherapy(p);
  const related = PRODUCTS.filter((x) => x !== p && productTherapy(x) === t).slice(0, 3);
  return (
    <>
      <PageHero title={p.name} bg={p.images ? { src: p.images[0], width: 1000, height: 1000, product: true } : undefined}>
        <p>{p.benefit}</p>
        <p className="crumb"><Link to="/products">Products</Link> / {t ? t.name : p.indication}</p>
      </PageHero>
      <section className="alt">
        <div className="wrap two prod-two">
          <div className="prod-left">
            {p.images && <div className="prod-gallery">{p.images.map((src, i) => (
              <button key={src} type="button" className="prod-zoom" aria-label={`View ${p.name} pack ${i + 1} full size`} title="Click to view full size" onClick={() => setZoomImg({ src, alt: `${p.name} pack ${i + 1}` })}>
                <img src={src} width="1000" height="1000" loading={i ? "lazy" : "eager"} alt={`${p.name} pack ${i + 1}`} />
                <span className="prod-zoom-ico" aria-hidden="true">⤢</span>
              </button>
            ))}</div>}
          </div>
          <div className="prod-info">
            <h2 className="blue-h">Clinical benefit</h2>
            <p>{p.benefit}</p>
            <h2 className="blue-h">Active formulation</h2>
            <ul className="fx">
              {p.formulation.map(([m, d]) => (
                <li key={m}>
                  <span className="fx-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.5 20.5a4.95 4.95 0 0 1-7-7l10-10a4.95 4.95 0 0 1 7 7z" /><path d="M8.5 8.5l7 7" /></svg>
                  </span>
                  <span className="fx-name">{m}<small>Active ingredient</small></span>
                  {d && !/^[\u2013\u2014-]+$/.test(String(d).trim()) && <b className="fx-dose">{d}</b>}
                </li>
              ))}
            </ul>
            <p className="label">Indication</p><p>{p.indication}</p>
            <h2 className="blue-h" style={{ marginTop: 22 }}>About {p.name}</h2>
            <p>{productAbout(p)}</p>
            <table className="spec-table">
              <caption className="sr-only">{p.name} product details</caption>
              <tbody>
                <tr><th scope="row">Brand</th><td>{p.name}</td></tr>
                <tr><th scope="row">Composition</th><td>{p.formulation.map(([m, d]) => (d && d !== "—" ? `${m} ${d}` : m)).join(" + ")}</td></tr>
                <tr><th scope="row">Category</th><td>{t ? t.name : p.indication}</td></tr>
                <tr><th scope="row">Marketed by</th><td>{LEGAL_NAME}, Thane, Maharashtra</td></tr>
              </tbody>
            </table>
            <Link className="btn" to={`/contact?product=${encodeURIComponent(p.name)}`}>Inquire Now</Link>
          </div>
        </div>
      </section>
      {zoomImg && <ImageLightbox src={zoomImg.src} alt={zoomImg.alt} onClose={() => setZoomImg(null)} />}
      <Faq items={productFaqs(p)} title={`${p.name} – frequently asked questions`} />
      {related.length > 0 && (
        <section className="section products">
          <div className="wrap">
            <h2 className="orange-h">More in {t.name}</h2>
            <div className="rel-list">{related.map((r) => <ProductCard key={r.name} p={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}

/* ---------------- Quality / Responsibility ---------------- */
export function Quality() {
  usePage("Quality Standards");
  return (
    <>
      <PageHero title="Quality Standards" bg={{ src: "/assets/quality-hero-full.webp", width: 2200, height: 943 }}>
        <p>Every batch passes through validated checkpoints before it reaches a pharmacy shelf.</p>
      </PageHero>
      <section className="findmore">
        <div className="wrap">
          <h2 className="orange-h">Precision at Every Stage of Production</h2>
          <div className="fm-grid">
            {QUALITY.map(([t, d]) => <article className="fm-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>
    </>
  );
}

export function Responsibility() {
  usePage("Responsibility");
  return (
    <>
      <PageHero title="Responsibility" bg={{ src: "/assets/responsibility-hero-full.webp", width: 2200, height: 943 }}><p>Caring for patients, partners and the environment is part of how we make medicines.</p></PageHero>
      <section className="findmore">
        <div className="wrap">
          <div className="fm-grid">
            {RESPONSIBILITY.map(([t, d]) => <article className="fm-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Media ---------------- */
export function Media() {
  usePage("Gallery");
  return (
    <>
      <PageHero title="Gallery" bg={{ src: "/assets/gallery-hero-full.webp", width: 2200, height: 943 }}><p>A look at the {COMPANY} product range.</p></PageHero>
      <section className="alt">
        <div className="wrap">
          <div className="gal-grid">
            {PRODUCTS.flatMap((pr) => pr.images.map((src, i) => ({ pr, src, i }))).map(({ pr, src, i }, k) => (
              <figure className="gal-item" key={src}>
                <img src={src} width="1000" height="1000" loading={k < 4 ? "eager" : "lazy"} decoding="async" alt={`${pr.name} – ${pr.indication} pack by Aexa Pharma${pr.images.length > 1 ? ` (${i + 1} of ${pr.images.length})` : ""}`} />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Contact / legal / 404 ---------------- */
export function Contact() {
  usePage("Contact Us");
  const { params } = useLocation();
  const product = params.get("product");
  return (
    <>
      <PageHero title="Contact Us" bg={{ src: "/assets/contact-hero-full.webp", width: 2200, height: 943 }}><p>Our team responds to every inquiry within one business day.</p></PageHero>
      <section className="section contact">
        <div className="wrap contact-grid">
          <div className="ct-info">
            <span className="hm-kicker">Reach us</span>
            <h2 className="orange-h">Get in touch</h2>
            <p className="ct-name">{LEGAL_NAME}</p>
            <div className="ct-card"><span className="ct-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg></span><div><b>Address</b><p>{ADDRESS}</p></div></div>
            <div className="ct-card"><span className="ct-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg></span><div><b>Phone</b><p>{PHONES.map((x, i) => <span key={x.href}>{i > 0 && " / "}<a className="lnk" href={x.href}>{x.display}</a></span>)}</p></div></div>
            <div className="ct-card"><span className="ct-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span><div><b>Email</b><p>{EMAILS.map((m, i) => <span key={m}>{i > 0 && " / "}<EmailLink className="lnk" email={m} /></span>)}</p></div></div>
          </div>
          <ContactForm defaultMessage={product ? `I would like to inquire about ${product}.` : ""} />
        </div>
        <div className="wrap"><MapEmbed /></div>
      </section>
    </>
  );
}

export function Privacy() {
  usePage("Privacy Policy");
  return (
    <section className="alt"><div className="wrap legal">
      <h1 className="orange-h">Privacy Policy</h1>
      {/* TODO: DRAFT — have this reviewed/replaced by your legal advisor. */}
      <p>{LEGAL_NAME} collects only the information you submit through our contact form (name, profile, email, phone number and message) in order to respond to your inquiry.</p>
      <p>We do not sell your personal information. We may share it only with service providers who help us respond to you, or where required by law.</p>
      <p>To request access to, or deletion of, your information, write to <EmailLink className="lnk" /> or <EmailLink className="lnk" email={EMAILS[1]} />.</p>
    </div></section>
  );
}

export function Disclaimer() {
  usePage("Disclaimer");
  return (
    <section className="alt"><div className="wrap legal">
      <h1 className="orange-h">Disclaimer</h1>
      {/* TODO: DRAFT — have this reviewed/replaced by your legal advisor. */}
      <p>The information on this website is intended for healthcare professionals and trade partners and is provided for general information only. It is not medical advice and does not replace the advice of a registered medical practitioner.</p>
      <p>Prescription medicines should be used only under the supervision of a doctor. Product details may change without notice; please refer to the approved product label and pack insert.</p>
    </div></section>
  );
}

export function NotFound() {
  usePage("Page not found");
  return (
    <section className="alt"><div className="wrap nf-page center">
      <h1 className="orange-h">Page not found</h1>
      <p>The page you are looking for does not exist.</p>
    </div></section>
  );
}
