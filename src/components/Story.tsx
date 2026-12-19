import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CHAPTERS } from "../data";

const isYear = (mark: string) => /^\d{4}$/.test(mark);

/* the digits keep the last real year while a word (TCS, IEEE…) is shown */
const yearAt = (index: number) => {
  for (let k = index; k >= 0; k--) if (isYear(CHAPTERS[k].mark)) return CHAPTERS[k].mark;
  return CHAPTERS.find((c) => isYear(c.mark))?.mark ?? "2026";
};

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    let lastIndex = 0;

    const measureRail = () => {
      const section = sectionRef.current;
      const list = listRef.current;
      if (!section || !list) return;
      const items = Array.from(list.children) as HTMLElement[];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const r0 = list.offsetTop + first.offsetTop + first.offsetHeight * 0.12;
      const bottom = list.offsetTop + last.offsetTop + last.offsetHeight * 0.86;
      section.style.setProperty("--r0", `${r0}px`);
      section.style.setProperty("--rh", `${Math.max(0, bottom - r0)}px`);
    };

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const list = listRef.current;
      if (!section || !list) return;
      const items = Array.from(list.children) as HTMLElement[];
      if (!items.length) return;
      const focus = window.innerHeight * 0.52;
      let active = 0;
      let closest = Number.POSITIVE_INFINITY;
      items.forEach((item, i) => {
        const rect = item.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - focus);
        if (distance < closest) {
          closest = distance;
          active = i;
        }
      });
      if (active !== lastIndex) {
        lastIndex = active;
        setCurrent(active);
      }
      const firstRect = items[0].getBoundingClientRect();
      const lastRect = items[items.length - 1].getBoundingClientRect();
      const span = lastRect.bottom - firstRect.top;
      const p = Math.min(1, Math.max(0, span > 0 ? (focus - firstRect.top) / span : 0));
      section.style.setProperty("--p", p.toFixed(4));
      section.style.setProperty("--warm", p.toFixed(3));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      measureRail();
      onScroll();
    };

    measureRail();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const t = window.setTimeout(onResize, 600);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const chapter = CHAPTERS[current];
  const word = !isYear(chapter.mark);
  const digits = yearAt(current).split("");
  const total = String(CHAPTERS.length).padStart(2, "0");

  return (
    <section
      id="experience"
      className={`story${chapter.now ? " is-now" : ""}${current === 0 ? " at-start" : ""}`}
      aria-labelledby="storyTitle"
      data-ch={current}
      ref={sectionRef}
      style={{ "--n": CHAPTERS.length } as CSSProperties}
    >
      <div className="story__amb" aria-hidden="true">
        {CHAPTERS.map((c) => (
          <i key={c.title} />
        ))}
      </div>
      <div className="story__track">
        <div className="story__pin">
          <div className="shell story__stage">
            <div className="story__clock">
              <div className="story__bg" aria-hidden="true" />
              <p className="eyebrow">Experience &amp; education</p>
              <h2 className="story__h" id="storyTitle">
                Let&apos;s go back in time.
              </h2>
              <div className={`story__yr${word ? " is-word" : ""}`} aria-hidden="true">
                <span className="story__digits">
                  {digits.map((digit, i) => (
                    <span className="dg" key={i}>
                      <span className="dg__c" style={{ "--d": Number(digit) } as CSSProperties}>
                        {Array.from({ length: 10 }, (_, n) => (
                          <i key={n}>{n}</i>
                        ))}
                      </span>
                    </span>
                  ))}
                </span>
                {word && (
                  <span className="story__word" key={chapter.mark}>
                    {chapter.mark}
                  </span>
                )}
              </div>
              <p className="story__when" aria-hidden="true">
                {chapter.when}
              </p>
              <div className="story__meter" aria-hidden="true">
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="story__rw"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="story__count">{String(current + 1).padStart(2, "0")}</span>
                <span className="story__of">/ {total}</span>
                <i className="story__bar">
                  <b />
                </i>
              </div>
            </div>
            <div className="story__line">
              <span className="story__rail" aria-hidden="true" />
              <span className="story__ttrack" aria-hidden="true">
                <span className="story__tail" />
              </span>
              <span className="story__dtrack" aria-hidden="true">
                <span className="story__dot" />
              </span>
              <ol className="story__list" ref={listRef}>
                {CHAPTERS.map((item, i) => (
                  <li key={item.title} className={`ch${i === current ? " on" : ""}`} data-when={item.when}>
                    <p className="ch__date">{item.when}</p>
                    <h3 className="ch__t">{item.title}</h3>
                    <p className="ch__org">{item.org}</p>
                    <ul className="ch__b">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
