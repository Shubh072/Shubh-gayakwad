import { useEffect, useRef, type CSSProperties } from "react";
import { COURSEWORK, STATS } from "../data";

const LEAD =
  "My name is Shubham Gayakwad. I'm pursuing a B.Tech in Computer Science with a specialisation in Cybersecurity, and I build solutions that use technology to solve complex, real-world problems.";
const HIGHLIGHT = new Set(["Cybersecurity,", "real-world"]);

const CARDS = [
  {
    title: "Foundation",
    text: "Coursework that taught me to design, implement and analyse secure systems, and to bring a problem-solving mindset to modern digital security challenges.",
    tags: COURSEWORK,
  },
  {
    title: "Engineering",
    text: "A strong software engineering base built through projects and hands-on internships, from backend APIs and databases to AI-driven features.",
    tags: ["Python", "Java", "C++", "MySQL", "Linux", "Excel"],
  },
  {
    title: "Leadership",
    text: "At the IEEE Student Chapter Innovare (Pimpri Chinchwad University) I've been a Workshop Member and led the Cultural and Japanese Committees, organising technical and cultural events.",
    tags: ["Event management", "Team of 40+", "Cross-cultural events"],
  },
];

export default function About() {
  const leadRef = useRef<HTMLParagraphElement>(null);
  const words = LEAD.split(" ");

  /* the statement fills in word by word as it scrolls through the viewport */
  useEffect(() => {
    const lead = leadRef.current;
    if (!lead) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lead.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = lead.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.86 - rect.top) / (rect.height + vh * 0.38);
      lead.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="about" className="about" aria-labelledby="aboutTitle">
      <div className="shell about__in">
        <div className="about__top">
          <p className="eyebrow">About me</p>
          <h2 className="sr-only" id="aboutTitle">
            About Shubham
          </h2>
          <p className="about__lead" ref={leadRef} style={{ "--n": words.length } as CSSProperties}>
            {words.map((word, i) => (
              <span key={i} className={`w${HIGHLIGHT.has(word) ? " hl" : ""}`} style={{ "--i": i } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="about__grid">
          {CARDS.map((card, i) => (
            <article className="about__card" key={card.title}>
              <span className="about__no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <ul className="tags">
                {card.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <dl className="about__stats">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
