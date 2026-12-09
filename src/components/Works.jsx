import React, { useRef } from "react";
import { Out, SectionHead } from "./UI";
import { alsoBuilt } from "../content";

import hub480 from "../assets/projects/scholar-hub-480.webp";
import hub960 from "../assets/projects/scholar-hub-960.webp";
import hub1440 from "../assets/projects/scholar-hub-1440.webp";
import empAdmin480 from "../assets/projects/emp-admin-480.webp";
import empAdmin960 from "../assets/projects/emp-admin-960.webp";
import empAdmin1440 from "../assets/projects/emp-admin-1440.webp";
import empStudent480 from "../assets/projects/emp-student-480.webp";
import empStudent960 from "../assets/projects/emp-student-960.webp";
import empExaminer480 from "../assets/projects/emp-examiner-480.webp";
import empExaminer960 from "../assets/projects/emp-examiner-960.webp";
import clinical480 from "../assets/projects/clinical-suite-480.webp";
import clinical960 from "../assets/projects/clinical-suite-960.webp";
import clinical1440 from "../assets/projects/clinical-suite-1440.webp";

function Shot({ src, set, sizes, alt, width, height, caption, className = "", href, cue }) {
  const frame = useRef(null);
  // A label that follows the pointer over a linked preview. Pointer-events are
  // off, so it never blocks the click; touch devices never see it.
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = frame.current.getBoundingClientRect();
    frame.current.style.setProperty("--cx", `${e.clientX - r.left}px`);
    frame.current.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };
  const img = (
    <img
      src={src}
      srcSet={set}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
  return (
    <figure className={`shot ${className}`}>
      {href ? (
        <a
          ref={frame}
          className="shot-frame shot-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onPointerMove={move}
        >
          {img}
          <span className="shot-cue" aria-hidden="true">{cue}</span>
          <span className="sr-only"> (opens {cue.toLowerCase()} in a new tab)</span>
        </a>
      ) : (
        <div className="shot-frame">{img}</div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Meta({ items }) {
  return (
    <dl className="case-meta">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const lifecycle = [
  ["Draft", "Admin", "Creates the exam, its timeline and the grading rubric."],
  ["Slot creation", "Examiners", "Publish time slots with a seat capacity. Clashes are rejected."],
  ["Booking open", "Students", "Book or cancel one seat inside the booking window."],
  ["Booking closed", "Examiners", "No new bookings. Examiners finish grading, rubric by rubric."],
  ["Completed", "Admin", "Allowed only once every booking is fully evaluated."],
  ["Results published", "Students", "Scorecards become visible."],
];

function ScholarHub() {
  return (
    <article className="case case-hub" id="scholar-hub" aria-labelledby="hub-title">
      <div className="case-side">
        <h3 id="hub-title">IITM Scholar Hub</h3>
        <p className="case-summary">
          A free toolkit for IIT Madras BS students: grade and CGPA
          calculators, an end-term target calculator, and week-wise
          previous-year questions for eight courses.
        </p>
        <Meta
          items={[
            ["Role", "Designed and built it"],
            ["Stack", "React, TypeScript, Vercel"],
            ["Source", "Private repository"],
          ]}
        />
        <p className="case-links">
          <Out className="btn btn-small btn-primary" href="https://iitm-scholar-hub.vercel.app/">
            Open the live site
          </Out>
        </p>
      </div>
      <div className="case-main">
        <Shot
          className="reveal-media"
          src={hub960}
          set={`${hub480} 480w, ${hub960} 960w, ${hub1440} 1440w`}
          sizes="(min-width: 1100px) 760px, 92vw"
          width={1440}
          height={900}
          alt="Scholar Hub home page with the headline 'Less searching. More doing.' and shortcuts for exams, study and career."
          caption="iitm-scholar-hub.vercel.app, captured December 2026."
          href="https://iitm-scholar-hub.vercel.app/"
          cue="Live site"
        />
        <div className="case-cols">
          <section>
            <h4>The problem</h4>
            <p>
              Course grades in the IITM BS programme come from per-course
              formulas, and practice material is spread across many places.
              Students end up redoing the same arithmetic and searching for
              the same papers every term.
            </p>
          </section>
          <section>
            <h4>What I built</h4>
            <ul className="ticks">
              <li><strong>End-term target calculator.</strong> Pick the grade you want; it works backward through the course formula to the end-term score you need.</li>
              <li><strong>Grade and CGPA calculators</strong> for quiz scores and credits.</li>
              <li><strong>Week-wise question banks</strong> for eight courses, six of which I wrote.</li>
              <li>Course resources, learning roadmaps, a résumé generator and a Python cheatsheet. No sign-up.</li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}

function ExamPortal() {
  return (
    <article className="case case-emp" id="emp" aria-labelledby="emp-title">
      <div className="case-side">
        <h3 id="emp-title">Examination Management Portal</h3>
        <p className="case-summary">
          A Flask application that runs viva and oral exams end to end. Admins
          configure exams, examiners publish slots and grade against rubrics,
          and students book a seat and see published results.
        </p>
        <Meta
          items={[
            ["Role", "Sole developer"],
            ["Stack", "Python, Flask, SQLAlchemy, SQLite, Flask-Login, Flask-WTF, Jinja, Bootstrap"],
            ["Year", "2026"],
            ["Tests", "8 workflow tests, all passing on a fresh checkout"],
          ]}
        />
        <p className="case-links">
          <Out className="btn btn-small btn-primary" href="https://github.com/shiva-yadav-ds/Examination-Management-Portal-EMP-">
            Read the source
          </Out>
        </p>
      </div>
      <div className="case-main">
        <div className="case-cols">
          <section>
            <h4>The problem</h4>
            <p>
              A viva needs several schedules to agree: examiner availability,
              seat capacity, a booking window and grading. In spreadsheets that
              leads to double bookings, clashing slots and results published
              before everyone is graded.
            </p>
          </section>
          <section>
            <h4>The hard parts</h4>
            <ul className="ticks">
              <li><strong>Two people, one last seat.</strong> Booking, cancelling and closing run as single transactions. SQLite takes the write lock up front with <code>BEGIN IMMEDIATE</code>; databases with row locks use <code>SELECT … FOR UPDATE</code> on the exam.</li>
              <li><strong>One active booking per exam,</strong> enforced by a partial unique index as well as in code.</li>
              <li><strong>No time clashes</strong> for students or examiners; back-to-back slots are allowed.</li>
              <li><strong>No partial results.</strong> Publishing is refused until every booking has marks for every rubric.</li>
            </ul>
          </section>
        </div>

        <figure className="lifecycle-fig" aria-labelledby="fig2-cap">
          <ol className="lifecycle">
            {lifecycle.map(([state, who, what], i) => (
              <li key={state} style={{ "--i": i }}>
                <span className="lc-state">{state}</span>
                <span className="lc-who">{who}</span>
                <span className="lc-what">{what}</span>
              </li>
            ))}
          </ol>
          <figcaption id="fig2-cap">
            <strong>Fig. 2</strong> The exam lifecycle. Each step is a server-side
            state; every action re-checks it inside its own transaction, so a
            stale page cannot book into a closed exam.
          </figcaption>
        </figure>

        <div className="shot-strip">
          <Shot
            className="reveal-media"
            src={empAdmin960}
            set={`${empAdmin480} 480w, ${empAdmin960} 960w, ${empAdmin1440} 1440w`}
            sizes="(min-width: 1100px) 760px, 92vw"
            width={1440}
            height={900}
            alt="Admin view of an exam: lifecycle controls with a Close Booking button, exam details, and a table of four slots with booked counts and Available or Full status."
            caption="Admin: lifecycle controls and slot occupancy."
          />
          <Shot
            className="reveal-media"
            src={empStudent960}
            set={`${empStudent480} 480w, ${empStudent960} 960w`}
            sizes="(min-width: 1100px) 372px, 92vw"
            width={960}
            height={600}
            alt="Student view of the same exam, confirming the student's booking, with evaluation criteria and available time slots."
            caption="Student: booking confirmed."
          />
          <Shot
            className="reveal-media"
            src={empExaminer960}
            set={`${empExaminer480} 480w, ${empExaminer960} 960w`}
            sizes="(min-width: 1100px) 372px, 92vw"
            width={960}
            height={600}
            alt="Examiner dashboard with counts of open exams, slots and booked candidates, and a list of pending evaluations."
            caption="Examiner: pending evaluations."
          />
        </div>
        <p className="fine">Screenshots from a local run with demo data.</p>
      </div>
    </article>
  );
}

function ClinicalSuite() {
  return (
    <article className="case case-clinical" id="clinical-suite" aria-labelledby="clinical-title">
      <div className="case-side">
        <h3 id="clinical-title">AI Clinical Suite</h3>
        <p className="case-summary">
          A Streamlit app that estimates the risk of heart disease, diabetes and
          Parkinson’s disease from clinical measurements. Built during my AI
          internship at Edunet Foundation.
        </p>
        <Meta
          items={[
            ["Role", "Built it as my internship project"],
            ["Stack", "Python, scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, Streamlit"],
            ["Year", "2025"],
          ]}
        />
        <p className="case-links">
          <Out className="btn btn-small btn-primary" href="https://clinical-ai-diagnostic-suite.streamlit.app/">
            Open the app
          </Out>
          <Out className="btn btn-small" href="https://github.com/shiva-yadav-ds/Prediction-of-Disease-Outbreaks">
            Source
          </Out>
        </p>
        <p className="fine">
          Hosted on Streamlit Community Cloud, which sleeps idle apps; the first
          visit can take a minute to wake it.
        </p>
      </div>
      <div className="case-main">
        <figure className="pipeline-fig" aria-labelledby="fig3-cap">
          <div className="pipeline">
            <p className="pl-row-label">Training, once per disease</p>
            <ol className="pl-row">
              <li>Dataset (CSV)</li>
              <li>Stratified 80/20 split</li>
              <li><strong>StandardScaler</strong> fitted on the training split only</li>
              <li><strong>Linear SVM</strong></li>
              <li>Accuracy on the held-out 20%</li>
            </ol>
            <p className="pl-row-label">In the app</p>
            <ol className="pl-row pl-serve">
              <li>Form inputs</li>
              <li>Saved scaler</li>
              <li>Saved model</li>
              <li>Risk estimate</li>
            </ol>
          </div>
          <figcaption id="fig3-cap">
            <strong>Fig. 3</strong> Three models share one pipeline. The scaler
            fitted during training is saved with its model, so app inputs get
            exactly the same transformation and test data never leaks into training.
          </figcaption>
        </figure>
        <div className="case-split">
          <Shot
            className="reveal-media"
            src={clinical960}
            set={`${clinical480} 480w, ${clinical960} 960w, ${clinical1440} 1354w`}
            sizes="(min-width: 1100px) 440px, 92vw"
            width={1354}
            height={876}
            alt="Diabetes risk assessment form in the AI Clinical Suite with numeric inputs for glucose, insulin, BMI and age, and an Assess button."
            caption="The diabetes assessment form."
            href="https://clinical-ai-diagnostic-suite.streamlit.app/"
            cue="Live app"
          />
          <section>
            <h4>Design notes</h4>
            <p>
              Each disease has its own model and scaler, saved together and
              loaded by the app, so the notebook and the app transform inputs
              identically. Form fields use clinical units such as mg/dL and
              mmHg, so a person can fill them in without knowing the feature names.
            </p>
            <p className="fine">
              An educational project, not a medical device. It does not diagnose anyone.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

export default function Works() {
  return (
    <section className="section work wrap" id="work" aria-labelledby="work-title">
      <SectionHead id="work-title" title="Selected work">
        Three projects across what I do: a student-facing web app, a Flask
        backend with real concurrency rules, and a machine learning application.
      </SectionHead>
      <ScholarHub />
      <ExamPortal />
      <ClinicalSuite />

      <section className="also" id="also-built" aria-labelledby="also-title">
        <h3 id="also-title">Also built</h3>
        <ul className="also-list">
          {alsoBuilt.map((item) => (
            <li key={item.name}>
              <h4>{item.name}</h4>
              <p>{item.text}</p>
              <p className="also-stack">{item.stack}</p>
              <p className="also-links">
                <Out className="u-link" href={item.live}>Live</Out>
                <Out className="u-link" href={item.source}>Source</Out>
              </p>
            </li>
          ))}
        </ul>
        <p className="also-more">
          Everything else is on{" "}
          <Out className="u-link" href="https://github.com/shiva-yadav-ds">GitHub</Out>.
        </p>
      </section>
    </section>
  );
}
