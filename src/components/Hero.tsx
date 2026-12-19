import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { PROFILE, ROLES } from "../data";
import { usePhotoUrl } from "../hooks";
import { ArrowUpRight } from "./Icons";

const LONGEST = ROLES.reduce((a, b) => (b.length > a.length ? b : a), "");

function RoleCalendar() {
  const [index, setIndex] = useState(0);
  const [slots, setSlots] = useState(9);
  const calRef = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLSpanElement>(null);
  const leafRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const animating = useRef(false);
  const mounted = useRef(true);

  /* size the page to the longest role; shrink the calendar if the column is narrow */
  const fit = useCallback(() => {
    const cal = calRef.current;
    const body = bodyRef.current;
    const measure = measureRef.current;
    if (!cal || !body || !measure) return;
    cal.style.fontSize = "";
    const fs = parseFloat(getComputedStyle(cal).fontSize) || 16;
    let max = 0;
    for (const word of ROLES) {
      measure.textContent = word;
      max = Math.max(max, measure.getBoundingClientRect().width);
    }
    const wEm = max / fs + 0.86;
    cal.style.setProperty("--cal-w", `${wEm.toFixed(3)}em`);
    body.style.setProperty("--cal-w", `${wEm.toFixed(3)}em`);
    const h1 = cal.closest(".h1");
    if (h1) {
      const avail = h1.getBoundingClientRect().width - fs * 0.25;
      const need = wEm * fs;
      if (avail > 0 && need > avail) cal.style.fontSize = `${((fs * avail) / need).toFixed(2)}px`;
    }
    setSlots(Math.max(5, Math.round((wEm - 0.64) / 0.7) + 1));
  }, []);

  useEffect(() => {
    mounted.current = true;
    fit();
    document.fonts?.ready.then(() => mounted.current && fit()).catch(() => undefined);
    window.addEventListener("resize", fit);
    const t = window.setTimeout(fit, 500);
    return () => {
      mounted.current = false;
      window.clearTimeout(t);
      window.removeEventListener("resize", fit);
    };
  }, [fit]);

  const flip = useCallback(() => {
    if (animating.current) return;
    const leaf = leafRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!leaf || typeof leaf.animate !== "function" || reduced) {
      setIndex((i) => (i + 1) % ROLES.length);
      return;
    }
    animating.current = true;
    const animation = leaf.animate(
      [{ transform: "translateZ(.004em) rotateX(0deg)" }, { transform: "translateZ(.004em) rotateX(352deg)" }],
      { duration: 1050, easing: "cubic-bezier(.5,.05,.2,1)", fill: "forwards" }
    );
    animation.onfinish = () => {
      leaf.getAnimations().forEach((a) => a.cancel());
      animating.current = false;
      if (mounted.current) setIndex((i) => (i + 1) % ROLES.length);
    };
  }, []);

  useEffect(() => {
    let timer = 0;
    let cancelled = false;
    const loop = () => {
      if (cancelled) return;
      if (!document.hidden) flip();
      timer = window.setTimeout(loop, 3050);
    };
    timer = window.setTimeout(loop, 3000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [flip]);

  const holes = (amount: number) => Array.from({ length: amount }, (_, i) => <i key={i} />);
  const total = String(ROLES.length).padStart(2, "0");
  const next = (index + 1) % ROLES.length;

  return (
    <span className="cal-line">
      <span
        className="cal rv"
        id="cal"
        ref={calRef}
        style={{ "--d": "520ms" } as CSSProperties}
        role="button"
        tabIndex={0}
        aria-label={`${ROLES[index]}. Click to flip to the next role.`}
        onClick={flip}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            flip();
          }
        }}
      >
        <span className="cal__body" ref={bodyRef}>
          <span className="cal__stand" aria-hidden="true" />
          <span className="cal__stack">
            <span className="cal__back" aria-hidden="true">
              <span className="cal__holes">{holes(slots)}</span>
            </span>
            <span className="cal__page" data-under aria-hidden="true">
              <span className="cal__holes">{holes(slots)}</span>
              <span className="cal__word">{ROLES[next]}</span>
              <span className="cal__no">
                {String(next + 1).padStart(2, "0")} / {total}
              </span>
              <span className="cal__shade" />
            </span>
            <span className="cal__leaf" ref={leafRef} aria-hidden="true">
              <span className="cal__face">
                <span className="cal__holes">{holes(slots)}</span>
                <span className="cal__word">{ROLES[index]}</span>
                <span className="cal__no">
                  {String(index + 1).padStart(2, "0")} / {total}
                </span>
                <span className="cal__shade" />
              </span>
              <span className="cal__rear">
                <span className="cal__holes">{holes(slots)}</span>
              </span>
            </span>
          </span>
          <span className="cal__rings" aria-hidden="true">
            {holes(slots)}
          </span>
        </span>
        <span className="cal__measure" ref={measureRef} aria-hidden="true">
          {LONGEST}
        </span>
      </span>
    </span>
  );
}

type HeroProps = {
  onWork: () => void;
  onOpenCard: () => void;
};

export default function Hero({ onWork, onOpenCard }: HeroProps) {
  const photo = usePhotoUrl();
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__vig" aria-hidden="true" />

      <div className="hero__stage">
        <div className="fig fig--arch" onClick={onOpenCard}>
          <div className="arch">
            <span className="arch__opening">
              <img className="arch__photo" src={photo} alt={`Portrait of ${PROFILE.name}`} decoding="async" />
              <span className="arch__glow" aria-hidden="true" />
            </span>
          </div>
          <span className="arch__tag" aria-hidden="true">
            <i /> {PROFILE.location}
          </span>
          <button
            type="button"
            className="fig__card"
            onClick={(event) => {
              event.stopPropagation();
              onOpenCard();
            }}
            aria-haspopup="dialog"
          >
            My ability card
          </button>
        </div>
      </div>

      <div className="shell hero__content">
        <div className="hero__left">
          <p className="eyebrow rv" style={{ "--d": "200ms" } as CSSProperties}>
            {PROFILE.headline}
          </p>
          <h1 className="h1">
            <span className="sr-only">
              Hi, I&apos;m {PROFILE.firstName}. I am a software developer, Python developer, security enthusiast, Java
              programmer and problem solver.
            </span>
            <span aria-hidden="true">
              <span className="line">
                <span style={{ "--d": "250ms" } as CSSProperties}>Hi, I&apos;m {PROFILE.firstName}.</span>
              </span>
              <span className="line">
                <span className="soft" style={{ "--d": "370ms" } as CSSProperties}>
                  I am a
                </span>
              </span>
              <RoleCalendar />
            </span>
          </h1>
          <p className="hero__lead rv" style={{ "--d": "650ms" } as CSSProperties}>
            {PROFILE.intro}
          </p>
          <div className="ctas rv" style={{ "--d": "780ms" } as CSSProperties}>
            <a className="pill pill--dark pill--arrow" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
              <span className="pill__in">
                Check out my résumé
                <span className="pill__badge">
                  <ArrowUpRight />
                </span>
              </span>
            </a>
            <button type="button" className="pill pill--outline" onClick={onWork}>
              <span className="pill__in">See my projects</span>
            </button>
          </div>
        </div>
      </div>

      <div className="shell hero__bar rv">
        <span>{PROFILE.status}</span>
        <span className="mid">Based in {PROFILE.location}</span>
        <span className="scroll">
          Scroll to explore <i aria-hidden="true">↓</i>
        </span>
      </div>
    </section>
  );
}
