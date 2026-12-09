import React from "react";
import { SectionHead } from "./UI";
import { timeline } from "../content";

export default function About() {
  return (
    <section className="section about wrap" id="about" aria-labelledby="about-title">
      <SectionHead id="about-title" title="About" />
      <div className="about-grid">
        <div className="about-prose">
          <p className="about-lead">
            I’m Shiva, a student in IIT Madras’s BS in Data Science and
            Applications. I like problems where the data question and the
            engineering question turn out to be the same problem.
          </p>
          <p>
            A model is only useful once someone can reach it, and a web app is
            only trustworthy when its rules still hold when two people click at
            the same moment. My projects tend to sit on that line: a classifier
            with a form a person can fill in, an exam portal whose bookings
            survive a race.
          </p>
          <p>
            A lot of what I’ve built is for other students in my programme:
            Scholar Hub, a practice lab for the data structures exam, and
            week-wise question banks for six courses.
          </p>
          <p>
            I’m looking for an internship in machine learning, data science or
            full-stack engineering, where I can learn from people who ship and
            maintain real systems.
          </p>
        </div>

        <div className="journey">
          <h3>Education and experience</h3>
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.title}>
                <p className="tl-when">{item.when || " "}</p>
                <div className="tl-body">
                  <h4>{item.title}</h4>
                  <p className="tl-org">
                    {item.org}
                    <span className="tl-kind">{item.kind}</span>
                  </p>
                  {item.text && <p className="tl-text">{item.text}</p>}
                  {item.link && (
                    <a className="u-link tl-link" href={item.link}>
                      Read the case study
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
