import type { CSSProperties } from "react";
import { PROFILE, SKILL_GROUPS } from "../data";
import { ArrowUpRight } from "./Icons";

const TINTS = ["#22304a", "#4a3540", "#7a8670", "#a4552c", "#6B5C5C"];

export default function Skills() {
  return (
    <section id="skills" className="kit" aria-labelledby="kitTitle">
      <div className="shell">
        <header className="sec__head">
          <p className="eyebrow">Technical skills</p>
          <h2 className="sec__h" id="kitTitle">
            My toolbox.
          </h2>
          <p className="sec__p">The languages, frameworks and tools I use to build, secure and ship software.</p>
        </header>
        <div className="kit__grid">
          {SKILL_GROUPS.map((group, i) => (
            <article className="kit__card" key={group.title} style={{ "--tint": TINTS[i % TINTS.length] } as CSSProperties}>
              <div className="kit__top">
                <span className="kit__no">
                  <i /> {String(i + 1).padStart(2, "0")}
                </span>
                <span>{group.items.length} skills</span>
              </div>
              <h3>{group.title}</h3>
              <ul className="kit__chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
          <a className="kit__card kit__cta" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
            <div className="kit__top">
              <span className="kit__no">06</span>
              <span>PDF</span>
            </div>
            <h3>Want the full picture?</h3>
            <p>Education, internships, projects and skills, all on one page.</p>
            <span className="kit__go">
              Open my résumé <ArrowUpRight />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
