# AEXA Pharma – SEO Launch Checklist (aexapharma.com)

## 1. Deploy (Vercel)
- Build command: `npm run build` | Output directory: `dist`
- Vercel > Project > Settings > Domains: add both `aexapharma.com` and `www.aexapharma.com` (www auto-redirects to the main domain via vercel.json)

## 2. Google Search Console (sabse zaroori)
1. https://search.google.com/search-console > Add property > "Domain" > `aexapharma.com`
2. Vercel/DNS me TXT record add karke verify karo
3. Sitemaps > `https://aexapharma.com/sitemap.xml` submit karo
4. URL Inspection me home page + /products + har product page daalo > "Request indexing"
5. Har 1-2 hafte me Coverage / Pages report check karo

## 3. Bing Webmaster Tools
- https://www.bing.com/webmasters > Search Console se import karo (1 click)

## 4. Google Business Profile (local SEO – Thane)
- https://business.google.com par "Aexa Pharma Private Limited" banao
- Address, phone, email, website bilkul same rakho jaisa website pe hai
- Logo, photos, category: "Pharmaceutical company"

## 5. Backlinks & listings (ranking ka bada hissa)
- LinkedIn Company Page, Facebook, Instagram, YouTube
- IndiaMART, TradeIndia, Justdial, ExportersIndia, Sulekha listings (NAP same rakho)
- Jab social links ban jaye, `src/seo.js` me `SOCIAL_PROFILES` array me daal do

## 6. Content (har mahine)
- Naye product ya news aaye to `src/data.js` me add karo, sitemap/pages build pe khud ban jate hain
- `NEWS` array me press updates daalo, Gallery page fresh rahega

## 7. Check karne ke tools
- Rich results: https://search.google.com/test/rich-results
- Speed: https://pagespeed.web.dev
- Indexing check: Google me `site:aexapharma.com`
