import { DOMAINS, PROFILE, PROJECTS } from "../data";
import { useLocalTime } from "../hooks";
import { SECTIONS } from "./Header";
import { ArrowRight } from "./Icons";

type FooterProps = {
  onDoor: (index: number) => void;
  onDomain: (index: number) => void;
  onContact: () => void;
  onGo: (id: string) => void;
};

export default function Footer({ onDoor, onDomain, onContact, onGo }: FooterProps) {
  const { time } = useLocalTime();
  return (
    <div className="sfw" id="contact">
      <footer className="sf" aria-labelledby="sfTitle">
        <div className="sf__in">
          <p className="sf__eye">
            <i /> Open to internships &amp; collaborations
          </p>
          <h2 className="sf__h" id="sfTitle">
            Got an opportunity?<span>Let&apos;s build it together.</span>
          </h2>
          <p className="sf__p">
            I&apos;m always interested in discussing cybersecurity projects, collaboration opportunities, or just having a
            conversation about technology and security.
          </p>
          <div className="sf__cta">
            <button type="button" className="sf__btn" onClick={onContact}>
              Get in touch
              <b>
                <ArrowRight />
              </b>
            </button>
            <a className="sf__ghost" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
              View résumé ↗
            </a>
          </div>
          <div className="sf__cols">
            <div>
              <h3>Domains</h3>
              <ul className="work">
                {DOMAINS.map((domain, index) => (
                  <li key={domain.title}>
                    <button type="button" onClick={() => onDomain(index)}>
                      {domain.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Projects</h3>
              <ul className="work">
                {PROJECTS.map((project, index) => (
                  <li key={project.title}>
                    <button type="button" onClick={() => onDoor(index)}>
                      {project.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Navigate</h3>
              <ul>
                {SECTIONS.map((section) => (
                  <li key={section.id}>
                    <button type="button" onClick={() => onGo(section.id)}>
                      {section.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Connect</h3>
              <ul>
                <li>
                  <a href={`mailto:${PROFILE.email}`}>Email</a>
                </li>
                <li>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                </li>
                <li className="st">
                  Pune time&nbsp;<span>{time}</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="sf__bot">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </span>
            <span>
              {PROFILE.headline} · {PROFILE.location}
            </span>
            <button type="button" onClick={() => onGo("home")}>
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
