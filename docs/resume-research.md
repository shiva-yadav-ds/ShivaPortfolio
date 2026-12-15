# Résumé research (December 2026)

This is an internal note on how strong early-career tech résumés are built, and
which of those rules shaped `resume/Shiva-Yadav-Resume.md`.

**How the research was done.** I reviewed about 35 sources. They fall into
four groups:

- university career offices (Harvard, MIT, and IIT Madras's own internship rules)
- hiring managers and recruiters writing under their own names (Laszlo Bock,
  Gergely Orosz, a Stack Overflow hiring manager)
- recruiter research (TheLadders eye-tracking study) and ATS vendor
  documentation (Greenhouse)
- community standards (the Tech Interview Handbook, r/EngineeringResumes,
  Jake's Resume)

Résumé-builder vendor blogs were read last and given the least weight.

**What could not be done.** Real résumés of people hired at top companies are
not published in a verifiable form. The "FAANG résumé examples" online are
builder samples, so I treated them as illustrations, not evidence.

## Primary sources

| Source | What it settles |
|---|---|
| [IIT Madras, Internship Resume Guidelines 2025–26](https://internship.iitm.ac.in/downloads/Internship_Resume_Guidelines_2025-26.pdf) | Every claim must be provable; personal projects need a link to the code or report; CGPA is stated exactly, never rounded; mark ongoing courses with `*`. For the campus portal only: contact details are left off because the portal supplies them. |
| [Tech Interview Handbook, Resume](https://www.techinterviewhandbook.org/resume/) | One page; 0.5 in margins acceptable; 10 pt minimum; plain headings; Education first while still studying; at least two linked projects; GPA only if strong. |
| [Harvard FAS, Create a strong resume](https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/) | Specific and active rather than general and passive; no pronouns, photos, age or references; consistent formatting; reverse chronological order. |
| [MIT CAPD, Resume checklist](https://capd.mit.edu/resources/resume-checklist/) | One page; 10–12 pt; 0.5–1 in margins; bold for headings; spell out institution names; month and year for dates; past tense for finished work. |
| [Greenhouse, Unsuccessful resume parse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse) | Parsers fail on images, text boxes, columns, headers and footers, letter-spaced text, and contact details placed in a header. |
| [Laszlo Bock via CNBC: the X-Y-Z formula](https://www.cnbc.com/2018/08/16/google-recruiters-share-the-3-part-formula-for-stronger-resumes.html) | "Accomplished X, as measured by Y, by doing Z": every bullet needs an outcome, evidence for it, and the method. |
| [Gergely Orosz on freeCodeCamp](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/) | Tailor to the posting; technical readers click through to linked projects, so the links must work and show good work. |
| [Stack Overflow blog, a hiring manager](https://stackoverflow.blog/2020/11/25/how-to-write-an-effective-developer-resume-advice-from-a-hiring-manager/) | Single column; new grads lead with internships and real work; list languages without proficiency levels; keep what matters on page one. |
| [TheLadders eye-tracking study, 2018](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf) | First screen lasts about 7.4 s; readers scan titles, organisations and dates in an F pattern; clutter, columns and long sentences performed worst. |

## Secondary sources consulted

r/EngineeringResumes wiki (via mirrors); Jake's Resume (Overleaf, MIT
licence); Deedy and Awesome-CV templates; Jobscan on tables and columns;
TechInterview.org new-grad and ATS guides; Toptal; Rutgers CS; Mintlify
Summer 2026 internships guide; Kickresume and Enhancv FAANG samples;
IGotAnOffer; Interview Kickstart; Coursera, Exponent and Buffalo ML résumé
guides; Dataquest and Towards Data Science on data-science interns; Duke, VT
and Glassdoor on summaries versus objectives; Hiration and DEV on skill bars;
IIT Guwahati, Kanpur and Delhi placement rules; TeamLease, Apna and TimesJobs
recruiter surveys (India); Jobrise's review of fresher résumés.

## Where the sources agree

1. **One page, one column, real text.** No photos, icons, skill bars, tables
   used for layout, or content placed in headers and footers. The PDF must
   extract cleanly as text, in reading order.
2. **Standard section names in a predictable order.** For a student:
   Education, then Experience, Projects, Skills, then everything else.
3. **Titles, organisations and dates are what get read.** Bold the role or
   project, right-align the dates, and keep one entry per visual block.
4. **Bullets show outcome, evidence and method.** Start with a strong past-tense
   verb. Use numbers that are true and checkable, such as models, routes,
   tests, problems or weeks. Never invent percentages.
5. **Skills are a plain, grouped list.** No ratings, and every skill listed is
   backed up by a bullet above it.
6. **Links do work for you.** Linked projects get opened by technical readers,
   so each one must go to a working app or readable code.
7. **Tailor every application.** Reorder the skills and bullets to match each
   posting, but never claim beyond what can be explained in an interview.

## Where they disagree, and what was chosen

| Question | Choice | Reason |
|---|---|---|
| Summary or objective? | A one-line headline under the name; no summary paragraph | For students a summary repeats the page below it. The headline still gives the role match in the first two seconds. |
| Typeface | Mona Sans, the same as the portfolio, embedded | ATS advice about "standard fonts" concerns substituting fonts in Word files. An embedded PDF font extracts identically, which was checked with `pdftotext`. |
| Contact details | Kept in the body, including phone | Direct and off-campus applications need them. Remove them for IIT Madras's campus portal, which adds its own. |
| CGPA | Left out until confirmed | IITM requires the exact grade-card value; nothing was rounded or guessed. |
