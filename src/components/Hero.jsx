import React from "react";
import MarginFigure from "./MarginFigure";
import { DownloadIcon, Magnetic, Out } from "./UI";
import { profile } from "../content";
import resume from "../assets/Resume.pdf";

export default function Hero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          Shiva <span>Yadav</span>
        </h1>
        <p className="hero-lede">
          I’m a data science student at IIT Madras. I train machine learning
          models, design the databases behind applications, and build the web
          apps that put both to use.
        </p>
        <p className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          Looking for internships in AI/ML, data science and full-stack
          engineering. Based in {profile.location}.
        </p>
        <div className="hero-actions">
          <Magnetic href="#work" className="btn btn-primary">
            See my work
          </Magnetic>
          <Magnetic href={resume} className="btn" download="Shiva-Yadav-Resume.pdf">
            Download résumé <DownloadIcon />
          </Magnetic>
        </div>
        <ul className="hero-links" aria-label="Contact and profiles">
          <li>
            <a className="u-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <Out className="u-link" href={profile.github}>GitHub</Out>
          </li>
          <li>
            <Out className="u-link" href={profile.linkedin}>LinkedIn</Out>
          </li>
        </ul>
        <dl className="hero-facts">
          <div>
            <dt>Studying</dt>
            <dd>BS in Data Science and Applications, IIT Madras, since January 2025</dd>
          </div>
          <div>
            <dt>Most recently</dt>
            <dd>AI Intern, Edunet Foundation, January to March 2025</dd>
          </div>
        </dl>
      </div>
      <div className="hero-figure">
        <MarginFigure />
      </div>
    </section>
  );
}
