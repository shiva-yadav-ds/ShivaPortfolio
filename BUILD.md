# Build, content and verification notes

## Commands

```sh
npm ci
npm run dev       # http://localhost:5173, client-rendered
npm run build     # vite build, then server-render into dist/index.html
npm run preview
```

`npm run build` runs three steps: the client build, an SSR build of
`src/entry-server.jsx` into `dist-ssr/`, and `scripts/prerender.mjs`, which
injects the rendered HTML into `dist/index.html` and deletes `dist-ssr/`.
`src/main.jsx` hydrates that markup in production and renders from scratch in
development.

## Where things live

| What | File |
|---|---|
| Profile links, skills matrix, timeline, "Also built" | `src/content.js` |
| Case studies (Scholar Hub, Exam Portal, Clinical Suite) | `src/components/Works.jsx` |
| Hero copy | `src/components/Hero.jsx` |
| Fig. 1 interactive SVM | `src/components/MarginFigure.jsx`, `src/lib/svm.js` |
| Design tokens and all styles | `src/index.css` |
| Résumé PDF (both download buttons) | `src/assets/Resume.pdf`, built from `resume/` |
| Project screenshots (WebP, 480/960/1440) | `src/assets/projects/` |
| Social preview, icons, robots, sitemap, llms.txt | `public/` |
| Contact form (EmailJS) | `src/components/Contact.jsx` |

## Content sources

Every fact comes from the résumé (`resume/Shiva-Yadav-Resume.md`), a public
repository, or the live project, checked in December 2026:

- **Exam Portal**: repository code and docs. Its 8 workflow tests were run on a
  fresh checkout and all passed. Screenshots come from a local run seeded with
  demo data (the repository has no public deployment).
- **Scholar Hub**: the live site. The repository is private, so the case study
  describes only what the site shows. The "ET Marks Predictor" is a backward
  calculation from the grading formula, not an ML model.
- **Clinical Suite**: implementation details verified in `resume/README.md` (linear SVMs,
  stratified 80/20 split, scaler fitted on training data only). No accuracy
  figure is shown, deliberately.
- Skills marked "IITM coursework" rely on Shiva's stated skills and coursework.

## Contact form

EmailJS returned `412 Gmail_API: Invalid grant` on 2026-10-15. Reconnect the
Gmail service in EmailJS (Email Services) to restore direct delivery. Until
then a failed send keeps the visitor's text and offers a pre-filled email.

## Verification (December 2026)

- Playwright screenshots at 1920, 1440, 1280, 1024, 768, 390 and 320 px: no
  horizontal overflow and no console errors at any width.
- Scripted checks: figure click, shift-click, tap, keyboard add, undo and reset;
  radio group arrow keys; every in-page anchor resolves; every external link
  opens in a new tab with `noopener`; résumé served as `application/pdf`; copy
  email; mobile menu open, Escape and link navigation with focus moved to the
  section heading; zero running animations under `prefers-reduced-motion`.
- Lighthouse 13 on the production build: mobile 99 / 100 / 100 / 100 and
  desktop 100 / 100 / 100 / 100 (Performance, Accessibility, Best Practices,
  SEO). Mobile LCP 0.8 s, CLS 0, 162 KiB transferred.
- axe-core 4 (WCAG 2.2 AA + best practices): 0 violations at 1440 px, 390 px
  and 390 px with the menu open.
