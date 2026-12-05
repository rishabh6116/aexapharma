export const COMPANY = "Aexa Pharma";
export const LEGAL_NAME = "Aexa Pharma Private Limited";
export const LOCATION = "Thane, Maharashtra, India";
export const ADDRESS =
  "Office No. G-1, Ground Floor, Rameshwar Bhuvan, Pokharan Road No. 1, Samata Nagar, Thane West – 400606, Maharashtra";
export const EMAILS = ["md@aexapharma.com", "aexapharma@gmail.com"];
export const EMAIL = EMAILS[0]; // primary email
export const PHONES = [
  { display: "+91 96546 31123", href: "tel:+919654631123" },
  { display: "+91 63933 59969", href: "tel:+916393359969" },
]; // keep display and href in sync
// Contact form -> email via Web3Forms (https://web3forms.com).
// 1) Get a free Access Key by entering the email that should RECEIVE inquiries. 2) Paste it below.
// To change the receiving email later: generate a new key for the new email and replace this value.
export const WEB3FORMS_KEY = "5e3756cd-c693-4478-943f-50369ca49999";
export const TAGLINE = "Advancing Health, Expanding Hope";
export const MAP_SRC =
  "https://www.google.com/maps?q=Rameshwar%20Bhuvan%2C%20Pokharan%20Road%20No.%201%2C%20Samata%20Nagar%2C%20Thane%20West%2C%20400606&output=embed";

export const PILLS = [
  ["42", "ethical brands"],
  ["6", "segments"],
  ["WHO-GMP", "compliance manufacturing"],
  ["Thane", "Maharashtra, India"],
];

export const THERAPIES = [
  {
    name: "Anti-Infective / Antibacterial",
    icon: "shield",
    desc: "Broad-spectrum and dual-action antibacterial formulations for mixed and resistant infections, with probiotic support where clinically indicated.",
    products: ["Cefilan-OF", "Cefilan-200", "Cefelan-200", "Doxybid-100", "Supermero-1gm"],
  },
  {
    name: "Gastroenterology & GERD",
    icon: "stomach",
    desc: "Sustained-release and combination therapies for acid reflux, dyspepsia and hyperacidity.",
    products: ["Rabelan-DSR", "Odilan-MD"],
  },
  {
    name: "Respiratory & Anti-Allergic",
    icon: "lungs",
    desc: "Fast-acting formulations for seasonal allergic rhinitis, asthmatic allergies, and dry or allergic cough, with pediatric options.",
    products: ["Mair-LC (Tablets & Syrup)", "Ycof DM", "Ycof-AM"],
  },
  {
    name: "Pain Management & Anti-Inflammatory",
    icon: "bolt",
    desc: "Rapid-relief analgesic and anti-inflammatory combinations for pain, inflammation and fever.",
    products: ["Panocin"],
  },
  {
    name: "Daily Support & Antioxidants",
    icon: "sun",
    desc: "Multivitamin, mineral and antioxidant formulations that support recovery from debility, degeneration and oxidative stress.",
    products: ["Vimilan-OD", "Kidvital"],
  },
];

export const PRODUCTS = [
  {
    name: "Cefilan-OF",
    images: ["/assets/products/cefilan-of-v2.webp"],
    dosage: "200mg + 200mg",
    formulation: [["Cefixime", "200mg"], ["Ofloxacin", "200mg"]],
    indication: "Anti-Infective",
    benefit: "Dual-action broad-spectrum antibacterial coverage engineered for mixed bacterial infections.",
  },
  {
    /* TODO: confirm exact composition for Cefilan-200 */
    name: "Cefilan-200",
    images: ["/assets/products/cefilan-200-v2.webp"],
    dosage: "200mg",
    formulation: [["Cefixime", "200mg"]],
    indication: "Anti-Infective",
    benefit: "Cefixime-based antibacterial therapy for bacterial infections.",
  },
  {
    name: "Rabelan-DSR",
    images: ["/assets/products/rabelan-dsr-v2.webp"],
    dosage: "20mg + 30mg SR",
    formulation: [["Rabeprazole", "20mg"], ["Domperidone SR", "30mg"]],
    indication: "Gastroenterology",
    benefit: "Complete relief in GERD, dyspepsia and hyperacidity with sustained-release comfort.",
  },
  {
    name: "Mair-LC",
    images: ["/assets/products/mair-lc-tablets-v2.webp", "/assets/products/mair-lc-syrup-v2.webp"],
    dosage: "Tablets & Syrup",
    formulation: [["Montelukast", "—"], ["Levocetirizine", "—"]],
    indication: "Respiratory & Anti-Allergic",
    benefit: "Fast relief for seasonal allergic rhinitis and asthmatic allergies; pediatric formula available.",
  },
  {
    name: "Vimilan-OD",
    images: ["/assets/products/vimilan-v2.webp"],
    dosage: "Once Daily",
    formulation: [["Multivitamins & Minerals", "—"], ["Omega-3 & Antioxidants", "—"]],
    indication: "Daily Support",
    benefit: "Essential support in debility, degeneration and oxidative stress.",
  },
  {
    name: "Doxybid-100",
    images: ["/assets/products/doxybid-100-v2.webp"],
    dosage: "100mg",
    formulation: [["Doxycycline", "100mg"], ["Lactic Acid Bacillus", "—"]],
    indication: "Anti-Infective",
    benefit: "Advanced antibiotic therapy paired with probiotic gut defense.",
  },
  {
    name: "Panocin",
    images: ["/assets/products/panocin-v2.webp"],
    dosage: "100mg + 500mg",
    formulation: [["Nimesulide", "100mg"], ["Paracetamol", "500mg"]],
    indication: "Pain Management",
    benefit: "Rapid relief for pain, inflammation and fever.",
  },
  {
    name: "Ycof DM",
    images: ["/assets/products/ycof-dm-v2.webp"],
    dosage: "Triple-Action",
    formulation: [["Dextromethorphan", "—"], ["Chlorpheniramine", "—"], ["Phenylephrine", "—"]],
    indication: "Respiratory",
    benefit: "Triple-action relief for dry and allergic cough.",
  },
  {
    name: "Cefelan-200",
    images: ["/assets/products/cefelan-200-v2.webp"],
    dosage: "200mg Dispersible",
    formulation: [["Cefixime", "200mg"], ["Lactic Acid Bacillus", "—"]],
    indication: "Anti-Infective",
    benefit: "Dispersible cefixime with probiotic support to protect gut flora during antibiotic therapy.",
  },
  {
    name: "Supermero-1gm",
    images: ["/assets/products/supermero-1gm-v2.webp"],
    dosage: "1gm Injection",
    formulation: [["Meropenem", "1gm"]],
    indication: "Anti-Infective",
    benefit: "Broad-spectrum carbapenem injection for serious bacterial infections. Single-dose vial for I.V. use only.",
  },
  {
    name: "Odilan-MD",
    images: ["/assets/products/odilan-md-v2.webp"],
    dosage: "Mouth Dissolving",
    formulation: [["Ondansetron", "—"]],
    indication: "Gastroenterology",
    benefit: "Mouth-dissolving tablets for the prevention and relief of nausea and vomiting.",
  },
  {
    name: "Ycof-AM",
    images: ["/assets/products/ycof-am-v2.webp"],
    dosage: "100ml Syrup",
    formulation: [["Terbutaline Sulphate", "—"], ["Ambroxol Hydrochloride", "—"], ["Guaiphenesin", "—"], ["Menthol", "—"]],
    indication: "Respiratory",
    benefit: "Bronchodilator and expectorant syrup for productive cough with wheeze and chest congestion.",
  },
  {
    name: "Kidvital",
    images: ["/assets/products/kidvital-v2.webp"],
    dosage: "200ml Syrup",
    formulation: [["Lycopene", "—"], ["Multivitamins", "—"], ["Multiminerals", "—"]],
    indication: "Daily Support",
    benefit: "Lycopene with multivitamin and multimineral syrup for children's everyday nutritional support.",
  },
];

export const QUALITY = [
  ["Raw Material Testing", "Every API is verified for purity and potency prior to production."],
  ["WHO-GMP Facilities", "Manufacturing under internationally benchmarked GMP protocols."],
  ["Batch-Wise Validation", "Each production batch is logged, tested and documented for traceability."],
  ["Stability & Packaging", "Formulations are stability-tested and sealed under controlled conditions."],
];


export const ROLES = ["Doctor", "Pharmacist", "Distributor/Wholesaler", "Retailer", "Consumer"]; // shown as "Profile" in the contact form


export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const therapySlug = (t) => slugify(t.name);

/* Main navigation (dropdown children = sub). Edit labels/paths here. */
export const NAV = [
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Quality", to: "/quality" },
  { label: "Responsibility", to: "/responsibility" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact Us", to: "/contact" },
];

/* About Us content (from the company introduction letter) */
export const ABOUT_INTRO = "Aexa Pharma Private Limited is a Thane, Maharashtra-based pharmaceutical company committed to promoting and delivering quality branded medicines at genuine and affordable prices.";
export const VISION = "To become a trusted pharmaceutical company recognized for quality medicines, ethical business practices and affordable healthcare.";
export const MISSION = "To serve humanity by making quality branded medicines accessible at genuine prices.";
export const MISSION_LONG = "Our mission is to make quality healthcare accessible to society by providing reliable, quality-driven pharmaceutical formulations at reasonable prices, contributing towards a healthier society and a stronger nation.";
export const BELIEF = "At Aexa Pharma, we strongly believe that healthcare is not just a business but a social responsibility. Our foundation is built on four core values:";
export const VALUES = [
  ["Ethics", "Conducting business with honesty, transparency and integrity."],
  ["Commitment", "Maintaining consistent quality and building lasting trust."],
  ["Humanity", "Putting people's health and well-being at the centre of everything we do."],
  ["Social Responsibility", "Contributing positively towards society and the nation's healthcare needs."],
];
export const STRIVE = "We continuously strive to bring the best pharmaceutical formulations, maintaining our commitment to quality, reliability and genuine pricing.";
export const PROMISES = ["Quality Medicines", "Genuine Prices", "Better Health", "A Healthier Nation"];
export const DIRECTOR = { name: "Ashish Kumar Pandey", role: "Director" };
export const RESPONSIBILITY = [
  ["Patient Safety", "Formulations are manufactured and documented to GMP standards so they can be traced from raw material to pack."],
  ["Ethical Practice", "We communicate product information accurately and responsibly to healthcare professionals."],
  ["Environment", "We aim to reduce waste and use resources carefully across our operations and packaging."],
  ["Community Health", "We support health awareness initiatives in the communities where we work."],
];
/* Add press items here: { date: "2026-01-15", title: "...", text: "..." } */
export const NEWS = [];
/* Add openings here: { title: "Medical Representative", location: "Thane", type: "Full-time" } */
export const OPENINGS = [];
