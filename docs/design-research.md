# Design research and direction

Internal reference for the December 2026 redesign. It records what was studied,
what was taken from it, and the decisions that followed. Nothing here is copied
from another site; each reference contributed a principle, not a layout.

## References studied

| Site | Who | What was worth learning |
|---|---|---|
| [brittanychiang.com](https://brittanychiang.com/) | Front-end engineer | Sticky left column with name, role and section links while the right column scrolls. Experience entries show stack chips under each role. Recruiter-scannable in seconds. |
| [rauno.me](https://rauno.me/) | Design engineer, Vercel | Interaction as identity: tiny, precise details carry the personality. Restraint everywhere else. |
| [paco.me](https://paco.me/) | Design engineer | A whole portfolio in one quiet grid of short lists. Proves density beats decoration. |
| [emilkowal.ski](https://emilkowal.ski/) | Design engineer | Projects as a plain list with one-line descriptions. Motion reserved for what responds to the user. |
| [wattenberger.com](https://wattenberger.com/) | Data visualization, GitHub Next | Personality through type and one playful object. Data-vis credibility shown, not claimed. |
| [ciechanow.ski](https://ciechanow.ski/) | Interactive explanations | Interactive figures that teach a mechanism. The figure is the content, framed by plain prose. |
| [distill.pub](https://distill.pub/) | ML research journal | Figures with real captions, generous margins, a clear typographic hierarchy for technical writing. |
| [colah.github.io](https://colah.github.io/) | ML research | Diagrams that explain how a model works beat screenshots of it. |
| [jalammar.github.io](https://jalammar.github.io/) | ML educator | "Visualizing ML one concept at a time": one idea per visual. |
| [lilianweng.github.io](https://lilianweng.github.io/) | ML researcher | Readable long-form technical writing; minimal chrome. |
| [eugeneyan.com](https://eugeneyan.com/) | ML engineer | Bio first, then work; no hero theatrics. Shows that clarity reads as seniority. |
| [huyenchip.com](https://huyenchip.com/) | ML engineer/author | Narrative "about" paragraph that states facts plainly. |
| [karpathy.ai](https://karpathy.ai/) | AI researcher | Reverse-chronological timeline with logos; the work speaks for itself. |
| [maggieappleton.com](https://maggieappleton.com/) | Designer/developer | Expressive serif display with plain body text; sentence-case, human copy. |
| [joshwcomeau.com](https://www.joshwcomeau.com/) | Front-end educator | Micro-interactions that respond to the pointer; respects reduced motion. |
| [shud.in](https://shud.in/) | Engineer, Vercel | Prose bio with inline links instead of icon rows. |
| [lynnandtonic.com](https://lynnandtonic.com/) | Designer | A bold, singular typographic idea makes a site memorable. |
| [robin-noguier.com](https://www.robin-noguier.com/) | Interactive designer (Awwwards) | Project reveals tied to scroll; WebGL used for one moment only. |
| [dennissnellenberg.com](https://dennissnellenberg.com/) | Freelance designer/dev (Awwwards) | Magnetic buttons and a short intro sequence. Also a caution: the intro delays content. |
| [bruno-simon.com](https://bruno-simon.com/) | Creative developer (Awwwards SOTM) | Memorable, but a recruiter must play a game to find facts. A caution for a job-seeking site. |
| [gianlucagradogna.com](https://gianlucagradogna.com/) | Designer (Awwwards SOTD) | Loading counter before content. Another caution about forced delays. |
| [Awwwards portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/) | Many | Common winning traits: one strong typographic voice, deliberate grid breaks, scroll-linked reveals on media only. |

## Conclusions

1. **Facts in the first screen.** The strongest engineer sites (Chiang, Yan, Karpathy)
   state name, role, education and contact immediately. Award-winning creative sites
   often hide facts behind intros; that is wrong for a job-seeking student.
2. **One signature object, quiet everywhere else.** Wattenberger, Ciechanowski and
   Rauno each have one memorable interactive idea. Scattered effects read as template.
3. **For ML profiles, explain mechanisms.** Distill, colah and Alammar earn trust with
   figures that show how a model works. A figure with a caption reads as scientific.
4. **Projects as case studies, not cards.** Problem, what was built, how it works,
   what was hard, evidence. Diagrams over adjectives.
5. **Motion answers the user.** Reveal media once, respond to pointer and clicks, never
   delay content, and honour `prefers-reduced-motion`.

## Weaknesses of the previous site (October 2026 build)

- Slogan copy ("Turning data into meaning. Ideas into impact.") said nothing specific.
- Visual identity used the most common generated-site pattern: near-black page with a
  single acid-lime accent, an italic serif accent word in the headline, all-caps
  tracked labels and 01/02/03 numbering on content that is not a sequence.
- The particle "Curiosity Lab" did not relate to any project.
- Missing verified content: the Edunet Foundation AI internship, the Examination
  Management Portal, the ISRO AI/ML programme.
- Content hidden until JavaScript reveal; full-page captures and crawlers that do not
  scroll saw blank sections.
- About 49 MB of unused 3D models in `public/` and unused 3D/animation dependencies.

## Direction: "Fit the line"

The identity comes from the subject itself. A linear SVM, the model behind the
AI Clinical Suite, finds the widest margin between two classes. That boundary line
becomes the site's signature: the hero is a live figure where visitors add points and
watch the model refit. Everything else is set like a well-made technical paper:
plot paper, ink, two class colours, real figure captions.

### Tokens

| Token | Value | Role |
|---|---|---|
| Paper | `#F3F4F0` | Page background: neutral plot paper, not warm cream |
| Ink | `#15171C` | Text and axes |
| Graphite | `#585D66` | Secondary text (≥ 6:1 on paper) |
| Rule | `#D6D8D1` | Grid lines and hairlines |
| Cobalt | `#2440C8` | Class A, links, focus, primary action |
| Amber | `#D9791A` | Class B marks only (never text) |

Type: **Mona Sans** (variable, OFL) used alone. The width axis is the typographic
device: expanded heavy cuts for display, normal width for reading. System monospace
appears only for real code and equations.

Layout: left-aligned 12-column grid, max 1320 px. Hero splits 5/7 between the bio and
the figure. Case studies use a sticky metadata column (role, stack, links) beside a
reading column with diagrams. No card grid.

### Review against generic defaults

- Rejected: dark page plus neon accent (the previous look), cream plus serif plus
  terracotta, and identical rounded cards. Chosen palette is derived from scientific
  plotting: paper, ink, a blue and an orange class.
- Rejected: all-caps eyebrows and numbered markers. Labels are sentence case; numbers
  appear only for figures, which really are numbered.
- Rejected: decorative cursor follower. The custom cursor appears only inside the
  figure, where it shows coordinates and the model's prediction.
- Rejected: Lenis/GSAP smooth scrolling. Native scrolling plus CSS scroll-driven
  reveals avoid scroll hijacking and add no JavaScript.
