import { Link, useLocation, usePage } from "./router.jsx";
import HomePage from "./home.jsx";
import { Icon, HeroArt, GlassArt, PageHero, ContactForm, MapEmbed, VisualAids } from "./components.jsx";
import {
  COMPANY, LEGAL_NAME, ADDRESS, EMAIL, PHONES, PILLS, THERAPIES, PRODUCTS, QUALITY,
  VISION, MISSION, MISSION_LONG, VALUES, ABOUT_INTRO, BELIEF, STRIVE, PROMISES, DIRECTOR, RESPONSIBILITY, NEWS, OPENINGS, slugify, therapySlug,
} from "./data.js";

const sameProduct = (n, p) => n === p.name || n.startsWith(p.name + " ");
const productTherapy = (p) => THERAPIES.find((t) => t.products.some((n) => sameProduct(n, p)));
const productPath = (p) => `/products/${slugify(p.name)}`;

function ProductCard({ p }) {
  return (
    <article className="prod-card">
      {p.images && <Link className="prod-img" to={productPath(p)} aria-label={p.name}><img src={p.images[0]} width="1000" height="1000" loading="lazy" alt={`${p.name} – ${p.indication} formulation pack by Aexa Pharma`} /></Link>}
      <div className="prod-head"><h3>{p.name}</h3><span className="tag">{p.dosage}</span></div>
      <p className="label">Active formulation</p>
      <ul className="formula">
        {p.formulation.map(([mol, dose]) => <li key={mol}><span>{mol}</span><b>{dose}</b></li>)}
      </ul>
      <p className="indic">{p.indication}</p>
      <p className="benefit">{p.benefit}</p>
      <Link className="btn sm" to={productPath(p)}>View Details</Link>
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
      <PageHero title="About Us" art={<img className="ph-img" src="/assets/about-hero.svg" width="1200" height="750" alt="Aexa Pharma manufacturing facility with medicines in the foreground" />}><p>{ABOUT_INTRO}</p></PageHero>
      <section className="alt">
        <div className="wrap alt-grid">
          <div className="alt-art about-img"><img src="/assets/about-lab.svg" width="800" height="500" loading="lazy" alt="Aexa Pharma laboratory illustration with flask, beaker, test tubes and capsules" /></div>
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
      <PageHero title="Products" art={<img className="ph-img" src="/assets/products-hero.jpg" width="1920" height="1080" alt="Aexa Pharma tablet, capsule and suspension product range displayed on a pharmacy counter" />}>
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
                  <span className="chip chip-dose">{p.dosage}</span>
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
  usePage(p ? p.name : "Product not found", p && p.benefit);
  if (!p) return <NotFound />;
  const t = productTherapy(p);
  const related = PRODUCTS.filter((x) => x !== p && productTherapy(x) === t).slice(0, 3);
  return (
    <>
      <PageHero title={p.name}>
        <p>{p.benefit}</p>
        <p className="crumb"><Link to="/products">Products</Link> / {t ? t.name : p.indication}</p>
      </PageHero>
      <section className="alt">
        <div className="wrap two">
          <div>
            {p.images && <div className="prod-gallery">{p.images.map((src, i) => <img key={src} src={src} width="1000" height="1000" loading={i ? "lazy" : "eager"} alt={`${p.name} pack ${i + 1}`} />)}</div>}
            <h2 className="blue-h">Active formulation</h2>
            <ul className="formula">{p.formulation.map(([m, d]) => <li key={m}><span>{m}</span><b>{d}</b></li>)}</ul>
            <p className="label">Dosage / presentation</p><p>{p.dosage}</p>
            <p className="label">Indication</p><p>{p.indication}</p>
          </div>
          <div>
            <h2 className="blue-h">Clinical benefit</h2>
            <p>{p.benefit}</p>
            <Link className="btn" to={`/contact?product=${encodeURIComponent(p.name)}`}>Inquire Now</Link>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section products">
          <div className="wrap">
            <h2 className="orange-h">More in {t.name}</h2>
            <div className="prod-grid">{related.map((r) => <ProductCard key={r.name} p={r} />)}</div>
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
      <PageHero title="Quality Standards">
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
      <PageHero title="Responsibility"><p>Caring for patients, partners and the environment is part of how we make medicines.</p></PageHero>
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

/* ---------------- Media / Careers ---------------- */
export function Media() {
  usePage("Gallery");
  return (
    <>
      <PageHero title="Gallery"><p>News, announcements and updates from {COMPANY}.</p></PageHero>
      <section className="alt">
        <div className="wrap">
          {NEWS.length === 0 ? (
            <p>No press releases have been published yet. For media enquiries, write to <a className="lnk" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          ) : (
            <div className="news">
              {NEWS.map((n) => (
                <article key={n.title}><time>{n.date}</time><h3>{n.title}</h3><p>{n.text}</p></article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function Careers() {
  usePage("Careers");
  return (
    <>
      <PageHero title="Careers"><p>Join a team that is advancing health and expanding hope.</p></PageHero>
      <section className="alt">
        <div className="wrap">
          <h2 className="blue-h">Current Openings</h2>
          {OPENINGS.length === 0 ? (
            <p>There are no open positions listed right now. You are welcome to send your resume to <a className="lnk" href={`mailto:${EMAIL}?subject=Career%20enquiry`}>{EMAIL}</a> and we will contact you when a suitable role opens.</p>
          ) : (
            <ul className="jobs">
              {OPENINGS.map((o) => (
                <li key={o.title}><b>{o.title}</b><span>{o.location} · {o.type}</span>
                  <a className="btn sm" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Application: " + o.title)}`}>Apply</a></li>
              ))}
            </ul>
          )}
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
      <PageHero title="Contact Us"><p>Our team responds to every inquiry within one business day.</p></PageHero>
      <section className="section contact">
        <div className="wrap contact-grid">
          <div className="ct-info">
            <span className="hm-kicker">Reach us</span>
            <h2 className="orange-h">Get in touch</h2>
            <p className="ct-name">{LEGAL_NAME}</p>
            <div className="ct-card"><span className="ct-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg></span><div><b>Address</b><p>{ADDRESS}</p></div></div>
            <div className="ct-card"><span className="ct-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg></span><div><b>Phone</b><p>{PHONES.map((x, i) => <span key={x.href}>{i > 0 && " · "}<a className="lnk" href={x.href}>{x.display}</a></span>)}</p></div></div>
            <div className="ct-card"><span className="ct-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span><div><b>Email</b><p><a className="lnk" href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div></div>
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
      <p>To request access to, or deletion of, your information, write to <a className="lnk" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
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
    <section className="alt"><div className="wrap legal center">
      <p className="nf-code">404</p>
      <h1 className="orange-h">Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="btn" to="/">Back to Home</Link>
    </div></section>
  );
}
