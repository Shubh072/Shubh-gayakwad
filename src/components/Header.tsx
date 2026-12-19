import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { PROFILE } from "../data";
import { useLocalTime } from "../hooks";
import { MenuIcon } from "./Icons";

type HeaderProps = {
  onGo: (id: string) => void;
  onMenu: () => void;
  onContact: () => void;
};

/* in page order, so the scroll-spy can simply take the last section passed */
export const SECTIONS = [
  { label: "Home", id: "home" },
  { label: "Domains", id: "domains" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Certifications", id: "certifications" },
];

export default function Header({ onGo, onMenu, onContact }: HeaderProps) {
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);
  const [current, setCurrent] = useState("home");
  const { time, date, short } = useLocalTime();

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setStuck(y > 24);
      if (y < 120) setAway(false);
      else if (y > last + 10 && y > 520) setAway(true);
      else if (y < last - 12) setAway(false);
      last = y;
      const line = window.innerHeight * 0.4;
      let active = "home";
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= line) active = section.id;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`hdr rv${stuck ? " stuck" : ""}${away ? " away" : ""}`}>
      <div className="shell hdr__in">
        <nav aria-label="Primary">
          <ul className="nav">
            {SECTIONS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onGo(item.id)}
                  aria-current={current === item.id ? "location" : undefined}
                >
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={onContact}>
                <span>Contact</span>
              </button>
            </li>
            <li>
              <a className="nav__resume" href={PROFILE.resume} target="_blank" rel="noopener noreferrer">
                <span>Résumé ↗</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="hdr__right">
          <div className="chip clock" aria-label={`Local time in ${PROFILE.location}`}>
            <span className="clock__lbl">Local time</span>
            <span className="clock__time tnum">{time}</span>
            <span className="clock__sep" aria-hidden="true">
              •
            </span>
            <span className="clock__date">{date}</span>
            <span className="clock__ds">{short}</span>
          </div>
          <button type="button" className="chip menu-btn" onClick={onMenu} aria-haspopup="dialog" aria-label="Menu">
            <span>
              <MenuIcon />
              <span className="word">Menu</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function PullCord({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [pull, setPull] = useState({ dx: 0, dy: 0 });
  const [dragging, setDragging] = useState(false);
  const [snapped, setSnapped] = useState(false);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    moved: boolean;
    toggled: boolean;
  } | null>(null);
  const snapTimer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(snapTimer.current), []);

  const triggerSnap = () => {
    setSnapped(true);
    window.clearTimeout(snapTimer.current);
    snapTimer.current = window.setTimeout(() => setSnapped(false), 520);
  };

  const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

  const onPointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      toggled: false,
    };
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const state = dragRef.current;
    if (!state || state.id !== event.pointerId) return;
    const rawDx = event.clientX - state.startX;
    const rawDy = event.clientY - state.startY;
    if (Math.hypot(rawDx, rawDy) > 5) state.moved = true;
    const dx = clamp(rawDx * 0.42, -18, 18);
    const dy = clamp(rawDy, -4, 46);
    setPull({ dx, dy });
    if (dy >= 24 && !state.toggled) {
      state.toggled = true;
      triggerSnap();
      onToggle();
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const state = dragRef.current;
    if (!state || state.id !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const wasClick = !state.moved;
    dragRef.current = null;
    setDragging(false);

    if (wasClick) {
      setPull({ dx: 0, dy: 26 });
      triggerSnap();
      onToggle();
      window.setTimeout(() => setPull({ dx: 0, dy: 0 }), 170);
    } else {
      setPull({ dx: 0, dy: 0 });
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    setPull({ dx: 0, dy: 26 });
    triggerSnap();
    onToggle();
    window.setTimeout(() => setPull({ dx: 0, dy: 0 }), 170);
  };

  const endX = 40 + pull.dx;
  const endY = 148 + pull.dy;
  // Subtle natural slack curve that pulls taut as dy increases
  const slack = Math.max(0, 1 - pull.dy / 28);
  const ctrlX = 40 + pull.dx * 0.48 - 2.6 * slack;
  const ctrlY = endY * 0.54;
  const wirePath = `M 40 4 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
  const tiltDeg = (pull.dx * -0.45).toFixed(2);

  return (
    <div
      className={`cordx${dark ? " is-dark" : ""}${dragging ? " is-dragging" : ""}${snapped ? " is-snapped" : ""}`}
      style={{ "--pull-x": `${pull.dx.toFixed(1)}px`, "--pull-y": `${pull.dy.toFixed(1)}px`, "--pull-tilt": `${tiltDeg}deg` } as CSSProperties}
    >
      <div className="cordx__assembly">
        <svg className="cordx__wire" viewBox="0 0 80 220" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cordWireGrad" x1="38" y1="0" x2="42" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3c352f" />
              <stop offset="50%" stopColor="#8d7a64" />
              <stop offset="100%" stopColor="#564a3e" />
            </linearGradient>
            <linearGradient id="cordBrass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7a5b32" />
              <stop offset="45%" stopColor="#e6c489" />
              <stop offset="100%" stopColor="#6a4d28" />
            </linearGradient>
          </defs>
          {/* Ceiling escutcheon / grommet */}
          <rect x="33" y="0" width="14" height="5" rx="2" fill="url(#cordBrass)" />
          <circle cx="40" cy="5.5" r="3" fill="#231f1c" stroke="url(#cordBrass)" strokeWidth="1.2" />
          {/* Braided light wire + subtle specular thread */}
          <path d={wirePath} stroke="rgba(0,0,0,0.22)" strokeWidth="3.4" strokeLinecap="round" transform="translate(1.2, 1)" />
          <path d={wirePath} stroke="url(#cordWireGrad)" strokeWidth="2.4" strokeLinecap="round" />
          <path d={wirePath} stroke="rgba(255,244,224,0.28)" strokeWidth="0.7" strokeDasharray="2 3" strokeLinecap="round" />
          {/* Brass crimp collar attached directly to the wire tip */}
          <rect
            x={endX - 3.5}
            y={endY - 2}
            width="7"
            height="7"
            rx="1.8"
            fill="url(#cordBrass)"
          />
        </svg>

        <button
          type="button"
          className="cordx__knob"
          role="switch"
          aria-checked={dark}
          aria-label={dark ? "Switch to light mode (pull the cord)" : "Switch to dark mode (pull the cord)"}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
        >
          <span className="cordx__collar" aria-hidden="true" />
          <span className="cordx__grip" aria-hidden="true" />
          <span className="cordx__bead" aria-hidden="true" />
          <span className="cordx__hint" aria-hidden="true">
            {dark ? "Pull for light" : "Pull for dark"}
          </span>
        </button>
      </div>
    </div>
  );
}
