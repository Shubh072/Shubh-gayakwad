import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { DoorItem } from "../data";

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

type Placement = { left: number; top: number; width: number };

type DoorWallProps = {
  id: string;
  srTitle: string;
  paint: [string, string];
  hint: string;
  items: DoorItem[];
  cta: string; // label on the cursor chip over a door
  openVerb: string; // aria wording, e.g. "Open the … door"
  onOpen: (index: number) => void;
};

/**
 * A wall of arched doors. Desktop: hovering a door describes it on the wall
 * beside it; phones/tablets: the wall swipe-scrolls and the centred door is
 * described above the row. Clicking a door opens the room behind it.
 */
export default function DoorWall({ id, srTitle, paint, hint, items, cta, openVerb, onOpen }: DoorWallProps) {
  const [hover, setHover] = useState<number | null>(null);
  const [centered, setCentered] = useState(0);
  const [compact, setCompact] = useState(false);
  const [place, setPlace] = useState<Placement | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, on: false });
  const wallRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const units = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023.98px)");
    const sync = () => {
      setCompact(mq.matches);
      setHover(null);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const placeBeside = useCallback(
    (index: number) => {
      const wall = wallRef.current;
      const unit = units.current[index];
      if (!wall || !unit) return;
      const w = wall.getBoundingClientRect();
      const u = unit.getBoundingClientRect();
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const width = Math.min(21 * rem, w.width * 0.34);
      const gap = 2 * rem;
      let left = u.right - w.left + gap;
      if (left + width > w.width) left = u.left - w.left - gap - width;
      setPlace({ left: Math.max(0, left), top: u.top - w.top + u.height * 0.16, width });
    },
    []
  );

  const onRowScroll = () => {
    const row = rowRef.current;
    if (!row) return;
    const middle = row.scrollLeft + row.clientWidth / 2;
    let best = 0;
    let distance = Number.POSITIVE_INFINITY;
    units.current.forEach((unit, i) => {
      if (!unit) return;
      const d = Math.abs(unit.offsetLeft + unit.offsetWidth / 2 - middle);
      if (d < distance) {
        distance = d;
        best = i;
      }
    });
    setCentered(best);
  };

  const centre = (index: number) => {
    const row = rowRef.current;
    const unit = units.current[index];
    if (!row || !unit) return;
    row.scrollTo({ left: unit.offsetLeft + unit.offsetWidth / 2 - row.clientWidth / 2, behavior: "smooth" });
  };

  const shown = compact ? centered : hover;
  const info = shown === null ? null : items[shown];
  const infoStyle = {
    ...(!compact && place ? { left: place.left, top: place.top, width: place.width } : {}),
    "--door-ink": info?.colour ?? "#6B4F4F",
  } as CSSProperties;

  return (
    <section
      id={id}
      className={`doors in${!compact && hover !== null ? " focus" : ""}`}
      aria-label={srTitle}
    >
      <div className="doors__tex" aria-hidden="true" />
      <div className="doors__pin">
        <div className="shell doors__wall" ref={wallRef}>
          <h2 className="sr-only">{srTitle}</h2>
          <p className="paint" aria-hidden="true">
            {paint[0]} <br className="mbr" />
            {paint[1]}
          </p>
          <p className="doors__hint" aria-hidden="true">
            {hint}
          </p>
          <div className={`dinfo${info && (compact || place) ? " on" : ""}`} aria-live="polite" style={infoStyle}>
            {info && (
              <>
                <h3 className="dinfo__h">{info.title}</h3>
                <p className="dinfo__t">{info.tagline}</p>
                <ul className="dinfo__p" key={shown ?? -1}>
                  {info.points.slice(0, compact ? 3 : 5).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <p className="doors__dots" aria-hidden="true">
            {items.map((item, i) => (
              <i key={item.title} className={i === shown ? "on" : ""} />
            ))}
          </p>
          <ul
            className="doors__row"
            ref={rowRef}
            onScroll={compact ? onRowScroll : undefined}
            onMouseLeave={() => {
              setHover(null);
              setCursor((c) => ({ ...c, on: false }));
            }}
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse" || compact) return;
              const overDoor = (event.target as HTMLElement).closest(".doorway");
              setCursor({ x: event.clientX, y: event.clientY, on: Boolean(overDoor) });
            }}
          >
            {items.map((item, index) => {
              const style = {
                "--i": index,
                "--door": item.colour,
                "--door-dk": item.colourDark,
                "--glow": hexToRgb(item.accent),
                "--spill": hexToRgb(item.accent),
              } as CSSProperties;
              return (
                <li
                  key={item.title}
                  ref={(el) => {
                    units.current[index] = el;
                  }}
                  className={`unit${shown === index ? " on" : ""}`}
                  style={style}
                >
                  <button
                    type="button"
                    className="doorway"
                    aria-label={`${openVerb} ${item.title} door: ${item.tagline}`}
                    onClick={() => {
                      setHover(null);
                      setCursor((c) => ({ ...c, on: false }));
                      onOpen(index);
                    }}
                    onMouseEnter={() => {
                      if (compact) return;
                      setHover(index);
                      placeBeside(index);
                    }}
                    onFocus={() => {
                      if (compact) centre(index);
                      else {
                        setHover(index);
                        placeBeside(index);
                      }
                    }}
                    onBlur={() => {
                      if (!compact) setHover(null);
                    }}
                  >
                    <span className="casing" />
                    <span className="opening">
                      <span className="room" />
                      <span className="spill" />
                      <span className="door">
                        <span className="door__flute" />
                        <span className="plate">{item.plate}</span>
                        <span className="handle" aria-hidden="true">
                          <span className="handle__lever" />
                          <span className="handle__lock" />
                        </span>
                        <span className="door__shade" />
                        <span className="leak" />
                      </span>
                      <span className="sill" />
                    </span>
                    <span className="pool" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="doors__floor" aria-hidden="true" />
      <div
        className={`door-cursor${cursor.on ? " on" : ""}`}
        aria-hidden="true"
        style={{ transform: `translate3d(${cursor.x + 18}px, ${cursor.y + 18}px, 0)` }}
      >
        {cta}
      </div>
    </section>
  );
}
