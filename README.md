# Shiva Yadav — portfolio

Personal site of Shiva Yadav, data science student at IIT Madras: projects as
case studies, skills mapped to where they were used, résumé and contact.

Live: <https://shiva-yadav-ds.vercel.app/>

![Portfolio preview](public/og.png)

## What's inside

- **Fig. 1, a live linear SVM.** The hero figure trains a support vector machine
  in the browser (simplified SMO, `src/lib/svm.js`). Click or tap to add points;
  the boundary, margin and support vectors refit. Works with the keyboard and
  announces changes to screen readers.
- **Case studies** for IITM Scholar Hub, the Examination Management Portal and
  the AI Clinical Suite, with diagrams and real screenshots.
- **Skills matrix** linking each skill to the project or course where it was used.
- Prerendered HTML (React `renderToString` at build time), one self-hosted
  variable font, no animation or 3D libraries. CSS scroll-driven animations with
  `prefers-reduced-motion` respected.

## Stack

React 18 and Vite 6. Plain CSS with design tokens in `src/index.css`.
EmailJS for the contact form, loaded only when a message is sent.

## Run

```bash
npm ci
npm run dev
```

```bash
npm run build     # client build + server render into dist/index.html
npm run preview
```

Deploys to Vercel or Netlify unchanged (`vercel.json`, `netlify.toml`).

See [BUILD.md](BUILD.md) for where content lives and how it was verified, and
[docs/design-research.md](docs/design-research.md) for the design rationale.

## Font

Mona Sans is © The Mona Sans Project Authors, under the SIL Open Font License
(`src/assets/fonts/monasans-OFL.txt`). It is subset to Latin and limited to the
width and weight ranges the site uses.
