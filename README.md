# NagarikPortal — All government service information in one place

Next.js (App Router) frontend-only. English: `/`  ·  Nepali: `/np`

## चलाउने
```bash
npm install
cp .env.example .env.local   # र आफ्नो domain / AdSense slot भर्नुहोस्
npm run dev                  # http://localhost:3000
```

## नयाँ सेवा थप्ने
`data/services.js` मा एउटा object थप्नुहोस् (en + np दुवै)। Card, detail page, sitemap आफैं बन्छ।

## तस्बिर
`public/images/services/` मा: national-id.jpg, driving-licence.jpg, pan-card.jpg, police-report.jpg
(नभए emoji fallback देखिन्छ)। सिफारिस: 4:5 अनुपात (जस्तै 800×1000)।

## सेटिङ
- सम्पर्क, owner, social links: `lib/site.js`
- सबै पाठ (EN/नेपाली): `lib/i18n.js`
- Deploy पछि `NEXT_PUBLIC_SITE_URL` (canonical/sitemap/hreflang का लागि) अनिवार्य सेट गर्नुहोस्।

## SEO / AEO / GEO / AdSense
`/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/ads.txt`, hreflang, JSON-LD (WebSite, Organization, ItemList, FAQPage, HowTo, Breadcrumb), About/Contact/Privacy/Terms/Disclaimer पृष्ठ।
AdSense ad unit बनाएपछि `NEXT_PUBLIC_ADSENSE_SLOT` सेट गर्नुहोस्।
