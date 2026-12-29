# Frames Production Company website
React 19, Vite 8, React Router, GSAP ScrollTrigger and Lenis. Every page is also written out as plain HTML, so it reads without JavaScript.

```
npm install
npm run dev       # work on it
npm run build     # production files in dist/
npm run preview   # view dist/ at http://localhost:4173
npm test          # needs Google Chrome; run after a build
```

| Change | Where |
|---|---|
| Text, shows, awards, contact details | `src/data.js`, and the page files in `src/pages/` |
| Colours, type, layout | `src/style.css` |
| Pictures and video | `public/media/` (picture sizes are listed in `src/media.json`) |
| Contact form delivery | `VITE_FORM_ENDPOINT`, see `.env.example` |

`npm test` opens every page at desktop, tablet and phone width and fails on errors, missing files, sideways scrolling, dead links, or a broken form, filter, floor picker, gallery or showreel.

See also PROJECT_AUDIT, ASSET_MANIFEST, DESIGN_SYSTEM, VIDEO_WORKFLOW and DEPLOYMENT.
