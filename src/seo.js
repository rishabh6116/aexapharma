/* ------------------------------------------------------------------
   SEO single source of truth.
   Used by:
     - src/router.jsx  (usePage: updates <head> on every client-side navigation)
     - scripts/prerender.mjs (writes a real HTML file per URL at build time)
   Pure JS (no JSX, no DOM) so it also runs in Node.
   ------------------------------------------------------------------ */
import {
  LEGAL_NAME, COMPANY, ADDRESS, EMAIL, EMAILS, PHONES, TAGLINE, THERAPIES, PRODUCTS, slugify,
} from "./data.js";

export const GEO = { lat: 19.2183, lng: 72.9781 };
export const MAP_LINK = "https://www.google.com/maps?q=Rameshwar%20Bhuvan%2C%20Pokharan%20Road%20No.%201%2C%20Samata%20Nagar%2C%20Thane%20West%2C%20400606";

/* TODO: if your live domain is different, change it here (only place). */
export const SITE_URL = "https://aexapharma.com";
export const OG_IMAGE = `${SITE_URL}/assets/og-image.png`;
export const OG_IMAGE_ALT = "AEXA Pharma logo – WHO-GMP pharmaceutical manufacturer in Thane, Maharashtra";
export const SOCIAL_PROFILES = []; /* e.g. ["https://www.linkedin.com/company/aexa-pharma", "https://www.facebook.com/aexapharma"] */

const abs = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

export const productPath = (p) => `/products/${slugify(p.name)}`;
const activesOf = (p) => p.formulation.map(([m]) => m);
const activesWithDose = (p) => p.formulation.map(([m, d]) => (d && d !== "—" ? `${m} ${d}` : m));


/* ---------- Visible on-page text shared by React, prerender and JSON-LD ---------- */
const joinAnd = (arr) => (arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1]);
const phoneText = () => PHONES.map((x) => x.display).join(" / ");

export function productAbout(p) {
  return `${p.name} is a ${p.indication.toLowerCase()} formulation from ${LEGAL_NAME}, Thane, Maharashtra. It combines ${joinAnd(activesWithDose(p))}. ${p.benefit}`;
}

export function productFaqs(p) {
  return [
    [`What is ${p.name}?`, productAbout(p)],
    [`What is the composition of ${p.name}?`, `${p.name} contains ${joinAnd(activesWithDose(p))}${p.dosage && p.formulation.some(([, d]) => !d || d === "—") ? ` (${p.dosage})` : ""}.`],
    [`Who makes ${p.name}?`, `${p.name} is a brand of ${LEGAL_NAME}, ${ADDRESS}. Aexa Pharma formulations are manufactured under WHO-GMP compliant conditions.`],
    [`How can doctors, pharmacists or distributors enquire about ${p.name}?`, `Use the inquiry form on the Aexa Pharma contact page, call ${phoneText()} or write to ${EMAILS.join(" or ")}. The team replies within one business day.`],
    [`Can ${p.name} be used without a doctor's advice?`, `The information on this website is meant for healthcare professionals and trade partners. Use any medicine only as advised by a registered medical practitioner and refer to the approved label and pack insert.`],
  ];
}

export const HOME_FAQS = [
  ["What is AEXA Pharma?", `${LEGAL_NAME} (AEXA Pharma) is a pharmaceutical company in Thane, Maharashtra that develops and markets quality branded medicines and multi-therapeutic formulations for doctors, pharmacists and distributors across India.`],
  ["Where is AEXA Pharma located?", `${LEGAL_NAME}, ${ADDRESS}.`],
  ["Which medicines does AEXA Pharma offer?", `AEXA Pharma offers ${PRODUCTS.length} formulations across ${THERAPIES.length} therapeutic areas: ${joinAnd(THERAPIES.map((t) => t.name))}. Brands include ${joinAnd(PRODUCTS.map((x) => x.name))}.`],
  ["Is AEXA Pharma WHO-GMP compliant?", "AEXA Pharma formulations are manufactured under WHO-GMP compliant conditions, with raw-material testing, batch-wise validation and stability-tested packaging."],
  ["How can I contact AEXA Pharma?", `Call ${phoneText()}, email ${EMAILS.join(" or ")} or use the contact form on aexapharma.com. Doctors, pharmacists and distributors receive a reply within one business day.`],
];

const faqLd = (url, faqs) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

/* ---------- Per-page meta ---------- */
const STATIC_META = {
  "/": {
    title: "AEXA Pharma | WHO-GMP Pharma Company in Thane, Maharashtra",
    description:
      "AEXA Pharma – WHO-GMP compliant pharmaceutical manufacturer in Thane, Maharashtra. Anti-infective, gastro, respiratory and pain formulations for India.",
    keywords:
      "AEXA Pharma, Aexa Pharma Private Limited, aexapharma, pharma company in Thane, pharmaceutical company Thane Maharashtra, WHO-GMP pharmaceutical manufacturer, pharmaceutical formulations India, branded medicines India, anti-infective, antibacterial, gastroenterology, respiratory, pain management, pharma distributor Maharashtra, medicine manufacturer Thane",
    type: "WebPage",
  },
  "/about": {
    title: "About AEXA Pharma | Pharmaceutical Manufacturer, Thane",
    description:
      "Know AEXA Pharma Private Limited – a WHO-GMP compliant pharmaceutical manufacturer in Thane, Maharashtra, serving doctors, pharmacists and distributors.",
    keywords: "about AEXA Pharma, pharmaceutical company Thane, WHO-GMP manufacturer, Aexa Pharma Private Limited",
    type: "AboutPage",
    crumb: "About Us",
  },
  "/products": {
    title: "Pharma Products & Formulations | AEXA Pharma",
    description:
      "Explore AEXA Pharma formulations: Cefilan-OF, Rabelan-DSR, Mair-LC, Doxybid-100, Panocin, Ycof DM and Vimilan-OD across five therapeutic areas.",
    keywords:
      "AEXA Pharma products, Cefilan-OF, Rabelan-DSR, Mair-LC, Doxybid-100, Panocin, Ycof DM, Vimilan-OD, cefixime ofloxacin, rabeprazole domperidone, montelukast levocetirizine, nimesulide paracetamol",
    type: "CollectionPage",
    crumb: "Products",
  },
  "/quality": {
    title: "Quality Standards & WHO-GMP Manufacturing | AEXA Pharma",
    description:
      "How AEXA Pharma ensures quality: raw-material testing, WHO-GMP compliant facilities, batch-wise validation and stability-tested packaging.",
    keywords: "WHO-GMP manufacturing, pharma quality control, batch validation, raw material testing, AEXA Pharma quality",
    crumb: "Quality",
  },
  "/responsibility": {
    title: "Corporate Responsibility | AEXA Pharma",
    description:
      "AEXA Pharma's commitment to patient safety, ethical practice, the environment and community health.",
    keywords: "pharma corporate responsibility, patient safety, ethical pharma marketing, AEXA Pharma CSR",
    crumb: "Responsibility",
  },
  "/gallery": {
    title: "Media & News | AEXA Pharma",
    description: "News, announcements and press updates from AEXA Pharma Private Limited, Thane. Media enquiries welcome.",
    keywords: "AEXA Pharma news, pharma press releases, media enquiries",
    crumb: "Media",
  },
  "/contact": {
    title: "Contact AEXA Pharma | Thane, Maharashtra",
    description:
      "Contact AEXA Pharma Private Limited, Samata Nagar, Thane West 400606. Doctors, pharmacists and distributors – we reply within one business day.",
    keywords: "contact AEXA Pharma, pharma company Thane address, pharma distributor inquiry, Samata Nagar Thane West",
    type: "ContactPage",
    crumb: "Contact Us",
  },
  "/privacy-policy": {
    title: "Privacy Policy | AEXA Pharma",
    description: "How AEXA Pharma Private Limited collects and uses information submitted through its contact form.",
    crumb: "Privacy Policy",
  },
  "/disclaimer": {
    title: "Disclaimer | AEXA Pharma",
    description: "Important information for healthcare professionals and trade partners using the AEXA Pharma website.",
    crumb: "Disclaimer",
  },
};

export const NOT_FOUND_META = {
  title: "Page not found | AEXA Pharma",
  description: "The page you are looking for does not exist on the AEXA Pharma website.",
  noindex: true,
};

export function productMeta(p) {
  const actives = activesOf(p).join(" + ");
  return {
    title: clip(`${p.name} – ${actives} | AEXA Pharma`, 62),
    description: clip(
      `${p.name} (${activesWithDose(p).join(" + ")}) by AEXA Pharma, Thane. ${p.benefit} Manufactured under WHO-GMP compliant conditions.`,
      158
    ),
    keywords: `${p.name}, ${p.name} AEXA Pharma, ${activesOf(p).join(" + ")}, ${activesWithDose(p).join(" + ")}, ${activesOf(p).join(", ")}, ${p.indication}, ${p.indication} formulation India, Aexa Pharma Thane`,
    type: "ItemPage",
    crumb: p.name,
  };
}

/* Resolve meta for any path. Unknown paths -> noindex 404 meta. */
export function getMeta(path) {
  if (STATIC_META[path]) return { path, ...STATIC_META[path] };
  if (path.startsWith("/products/")) {
    const p = PRODUCTS.find((x) => slugify(x.name) === path.slice("/products/".length));
    if (p) return { path, ...productMeta(p), product: p };
  }
  return { path, ...NOT_FOUND_META };
}

/* All indexable URLs (drives sitemap + prerender) */
export const ALL_PATHS = [
  ...Object.keys(STATIC_META),
  ...PRODUCTS.map(productPath),
];

/* ---------- JSON-LD ---------- */
export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

export function organizationLd() {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    legalName: LEGAL_NAME,
    name: LEGAL_NAME,
    alternateName: [COMPANY, "AEXA Pharma", "Aexa Pharma Pvt Ltd"],
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/logo.png`, width: 1213, height: 291 },
    image: OG_IMAGE,
    geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
    hasMap: MAP_LINK,
    telephone: PHONES[0].display.replace(/\s+/g, "-"),
    email: EMAILS,
    description:
      "Pharmaceutical company in Thane, Maharashtra delivering quality branded medicines and multi-therapeutic WHO-GMP compliant formulations for doctors, pharmacists and distribution partners across India.",
    slogan: TAGLINE,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office No. G-1, Ground Floor, Rameshwar Bhuvan, Pokharan Road No. 1, Samata Nagar",
      addressLocality: "Thane West",
      addressRegion: "Maharashtra",
      postalCode: "400606",
      addressCountry: "IN",
    },
    contactPoint: [{
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: PHONES.map((p) => p.display.replace(/\s+/g, "-")),
      email: EMAILS,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    }],
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: THERAPIES.map((t) => t.name),
    ...(SOCIAL_PROFILES.length ? { sameAs: SOCIAL_PROFILES } : {}),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${SITE_URL}/`,
    name: "AEXA Pharma",
    alternateName: [LEGAL_NAME, "Aexa Pharma"],
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(meta) {
  if (meta.path === "/") return null;
  const items = [{ name: "Home", path: "/" }];
  if (meta.path.startsWith("/products/")) items.push({ name: "Products", path: "/products" });
  items.push({ name: meta.crumb || meta.title, path: meta.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path),
    })),
  };
}

function drugLd(p, meta) {
  return {
    "@type": "Drug",
    "@id": `${abs(meta.path)}#drug`,
    name: p.name,
    url: abs(meta.path),
    description: p.benefit,
    activeIngredient: activesWithDose(p),
    manufacturer: { "@id": ORG_ID },
    image: p.images ? p.images.map(abs) : OG_IMAGE,
  };
}

/* Returns one JSON-LD object (@graph) for the page. */
export function pageLd(meta) {
  if (meta.noindex) return null;
  const url = abs(meta.path);
  const graph = [organizationLd(), websiteLd()];
  const page = {
    "@type": meta.type || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE },
  };
  if (meta.path === "/") page.about = { "@id": ORG_ID };
  if (meta.path === "/contact") page.mainEntity = { "@id": ORG_ID };
  if (meta.path === "/products") {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: PRODUCTS.map((p, i) => ({
        "@type": "ListItem", position: i + 1, url: abs(productPath(p)), name: p.name,
      })),
    };
  }
  graph.push(page);
  if (meta.path === "/") graph.push(faqLd(url, HOME_FAQS));
  if (meta.product) {
    graph.push(faqLd(url, productFaqs(meta.product)));
    graph.push(drugLd(meta.product, meta));
    page.mainEntity = { "@id": `${abs(meta.path)}#drug` };
  }
  const bc = breadcrumbLd(meta);
  if (bc) graph.push(bc);
  return { "@context": "https://schema.org", "@graph": graph };
}

/* Everything the <head> needs, as plain data */
export function headModel(path) {
  const m = getMeta(path);
  const url = abs(m.path === "/" ? "/" : m.path);
  return {
    meta: m,
    title: m.title,
    description: m.description,
    keywords: m.keywords || "",
    canonical: m.noindex ? null : url,
    robots: m.noindex
      ? "noindex, follow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    og: {
      "og:type": "website",
      "og:site_name": "AEXA Pharma",
      "og:locale": "en_IN",
      "og:url": url,
      "og:title": m.title,
      "og:description": m.description,
      "og:image": OG_IMAGE,
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:image:alt": OG_IMAGE_ALT,
    },
    twitter: {
      "twitter:card": "summary_large_image",
      "twitter:title": m.title,
      "twitter:description": m.description,
      "twitter:image": OG_IMAGE,
      "twitter:image:alt": OG_IMAGE_ALT,
    },
    jsonLd: pageLd(m),
  };
}
