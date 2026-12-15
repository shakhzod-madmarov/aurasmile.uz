# Aura Smile (`aura-smile.uz`)

Official trilingual website (`uz`, `ru`, `en`) and 24/7 online booking portal for **Aura Smile** dental clinic in Jizzakh, Uzbekistan (`Toshloq MFY, Gavhar ko'chasi, 85-uy`).

## Stack
- React 19 + React Router 7 + Tailwind CSS 3 + Vite SSR static prerendering
- Zero-dependency static SEO generator (`scripts/generate-sitemap.mjs`, `scripts/prerender.mjs`, `scripts/validate-jsonld.mjs`)
- Printable QR Review & Booking Stands generator (`scripts/generate_qr_stands.py`)

## Local Development
```bash
cd frontend
npm install
npm run dev
```

## Production Build & SEO Verification
```bash
cd frontend
npm run lint
npm run build
npm run verify:seo
```
