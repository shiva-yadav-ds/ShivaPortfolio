# Resume source and maintenance

`Shiva-Yadav-Resume.md` is the editable source for the one-page résumé. `scripts/build_resume.py` turns it into `src/assets/Resume.pdf`, which every download button on the portfolio uses.

**Layout.** A4, single column, 42 pt side margins, 10 pt body. Dates are right-aligned on the same line as the title, so text extraction reads title then date. Section names are standard (Education, Experience, Projects, Skills, Training). Contact details are in the body, not a header. There are no photos, icons, skill ratings or text boxes.

**Typeface.** Mona Sans, the portfolio's typeface, instanced from `src/assets/fonts/mona-sans-sy.woff2` at build time and embedded. Text stays selectable and extracts cleanly.

**Build** (Python 3):

```bash
pip install reportlab fonttools brotli
python3 scripts/build_resume.py
npm run build
```

The script stops with an error if the résumé runs past one page. Source conventions are listed at the top of the script. Use a no-break space (U+00A0) between a number and its noun so they never split across lines.

The research behind these choices is in `docs/resume-research.md`.

## Content decisions

- Target: Data Science / Machine Learning internships, confirmed by Shiva.
- Program: BS in Data Science, confirmed by Shiva. Start date is retained from the uploaded resume; an unconfirmed expected graduation date is omitted.
- Removed the hospital collaboration claim after Shiva confirmed it was false.
- Removed all unsupported accuracy, adoption, uptime, speed, engagement, satisfaction, and diagnostic-impact metrics, including the conflicting 0%, 9%, 92%, and 96% figures.
- Focused projects on the clinical ML application and IITM Scholar Hub already featured in the portfolio. Omitted the less-substantiated fake-news project, rather than assuming its dataset and evaluation results.
- Omitted school marks, student ID, interests, and the broad cloud/database/deep-learning keyword list to prioritize relevant project experience.
- Internship and training descriptions use existing resume/portfolio information. Review these against your actual work before applying.
- On 2026-10-15, reviewed the public clinical project's three training notebooks and `app.py`. Verified linear SVM classifiers, stratified 80/20 splits, StandardScaler fitted on the training partition, held-out accuracy calculations, and reuse of saved models/scalers in Streamlit. These concrete implementation details replace the generic clinical project bullets. No evaluation score was added, and the training notebooks were not rerun. Removed the earlier imputation claim because this review did not substantiate it. IITM Scholar Hub's private code was not audited.
- Clinical project evidence: [training notebooks](https://github.com/shiva-yadav-ds/Prediction-of-Disease-Outbreaks/tree/main/training_models) and [application](https://github.com/shiva-yadav-ds/Prediction-of-Disease-Outbreaks/blob/main/app.py).

- On 2026-12-15, the format and content were rewritten from the research in `docs/resume-research.md`:
  - The clinical project now sits under the Edunet internship it came from, instead of appearing twice.
  - Added the Examination Management Portal. Its figures (8 SQLAlchemy models, 58 routes, 8 tests, `BEGIN IMMEDIATE`, the partial unique index, the role-based access decorator) were counted in the public repository.
  - Added PDSA OPPE Lab (54 problems, eight topics) and the MLT notes (12 weeks), as shown on their live sites.
  - Replaced the summary paragraph with a one-line headline.
  - Regrouped the skills so that every skill listed is backed by a bullet.

## Before applying

Tailor the headline, skill order, and relevant bullets to the specific job description, using only skills and work you can explain. Add a metric only when you can describe its dataset or measurement method. For model evaluation, specify the held-out dataset or split, metric, and baseline rather than a standalone accuracy percentage. Follow the employer's requested file format.

PDF extraction and layout checks do not establish an ATS ranking or guarantee a shortlist. No proprietary ATS scoring service was used.

Formatting references:
- [Greenhouse: unsuccessful resume parsing](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse)
- [Harvard: creating a strong resume](https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/)
