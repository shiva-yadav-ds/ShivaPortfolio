import React from "react";
import { SectionHead } from "./UI";
import { evidence, skills } from "../content";

const labelFor = Object.fromEntries(evidence.map((e) => [e.key, e.label]));

export default function Skills() {
  return (
    <section className="section skills wrap" id="skills" aria-labelledby="skills-title">
      <SectionHead id="skills-title" title="Skills, and where I’ve used them">
        Instead of ratings, each skill is mapped to the project or course
        where I used it, so you can check the work.
      </SectionHead>

      <div className="matrix-scroll">
        <table className="matrix">
          <caption className="sr-only">
            Skills grouped by area, with the projects and coursework where each was used.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="matrix-corner">Skill</th>
              {evidence.map((e) => (
                <th scope="col" key={e.key}>
                  <a href={e.href}>{e.label}</a>
                </th>
              ))}
            </tr>
          </thead>
          {skills.map((group) => (
            <tbody key={group.group}>
              <tr className="matrix-group">
                <th scope="colgroup" colSpan={evidence.length + 1}>
                  {group.group}
                </th>
              </tr>
              {group.items.map(([skill, used]) => (
                <tr key={skill}>
                  <th scope="row">{skill}</th>
                  {evidence.map((e) => (
                    <td key={e.key}>
                      {used.includes(e.key) ? (
                        <>
                          <span className="hit" aria-hidden="true" />
                          <span className="sr-only">Used</span>
                        </>
                      ) : (
                        <span className="sr-only">Not used</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      <div className="skill-list">
        {skills.map((group) => (
          <section key={group.group} aria-label={group.group}>
            <h3>{group.group}</h3>
            <ul>
              {group.items.map(([skill, used]) => (
                <li key={skill}>
                  <span className="skill-name">{skill}</span>
                  <span className="skill-where">{used.map((k) => labelFor[k]).join(", ")}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
