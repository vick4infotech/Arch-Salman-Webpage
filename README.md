# Hon. Architect Salman Idris — Portfolio & Public Record (React + Vite)

A fast, image-rich, mobile-first website built with:
- React (Vite)
- React Router
- Tailwind CSS
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Update content (easy)

All content lives in `src/data/`:
- `projects.js` (most important)
- `profile.js`
- `faqs.js`
- `legislative.js`
- `professional.js`

Add/modify projects by editing `src/data/projects.js`. Each project supports:
- title, location, description, status, date
- category (for filtering)
- images (array with src/caption/alt)
- featured (shows on Home)

## Images & performance

Images use:
- `loading="lazy"` and `decoding="async"`
- fixed aspect ratio containers to reduce layout shift

Tip: if you have local high-res images later, place them in `public/images/` and update the URLs in the data files.

## Deploy (Netlify / Vercel)

This is a standard Vite static build:
- Build command: `npm run build`
- Output directory: `dist`

## Notes on credibility

Some lists (bills/motions) are structured for easy updates and include “Verify/Update” cues until you insert confirmed records.
