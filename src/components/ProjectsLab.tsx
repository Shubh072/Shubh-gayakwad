import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { Project } from "../data";
import { ArrowRight, ArrowUpRight, GitHubIcon } from "./Icons";

const FILTERS = ["All", "AI & Data", "Full Stack", "Web"] as const;
type Filter = (typeof FILTERS)[number];

const POSITIONS = [
  { x: 50, y: 16 },
  { x: 79, y: 38 },
  { x: 68, y: 76 },
  { x: 32, y: 76 },
  { x: 21, y: 38 },
];
const CONNECTIONS = [
  [0, 4],
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
];

function hexToRgb(hex: string) {
  const value = parseInt(hex.replace("#", ""), 16);
  return `${(value >> 16) & 255},${(value >> 8) & 255},${value & 255}`;
}

function projectCode(project: Project) {
  return project.title
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

type ProjectsLabProps = {
  items: Project[];
  onOpen: (index: number) => void;
};

/**
 * An interactive engineering exhibit: explore projects as connected systems,
 * inspect their architecture, or put two builds side by side.
 */
export default function ProjectsLab({ items, onOpen }: ProjectsLabProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIndices, setCompareIndices] = useState<number[]>([]);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => {
        const matchesFilter = filter === "All" || project.category === filter;
        const haystack = [project.title, project.tagline, project.category, project.intro, ...(project.stack ?? [])]
          .join(" ")
          .toLowerCase();
        return matchesFilter && (!needle || haystack.includes(needle));
      });
  }, [filter, items, query]);

  const active = items[activeIndex];
  const compared = compareIndices.map((index) => items[index]);
  const sectionStyle = {
    "--project": active.colour,
    "--project-dark": active.colourDark,
    "--project-accent": active.accent,
    "--project-rgb": hexToRgb(active.accent),
  } as CSSProperties;

  useEffect(() => {
    if (filtered.length) setActiveIndex(filtered[0].index);
  }, [filtered]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.matches("input, textarea, select, [contenteditable='true']");
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        searchRef.current?.focus({ preventScroll: true });
      }
      if (event.key === "Escape" && document.activeElement === searchRef.current) {
        setQuery("");
        searchRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const choose = (index: number) => {
    if (!compareMode) {
      setActiveIndex(index);
      return;
    }
    setCompareIndices((current) => {
      if (current.includes(index)) return current.filter((value) => value !== index);
      if (current.length >= 2) return current;
      return [...current, index];
    });
  };

  const move = (event: KeyboardEvent<HTMLDivElement>, direction: number) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key) || !filtered.length) return;
    event.preventDefault();
    const current = filtered.findIndex(({ index }) => index === activeIndex);
    const next = (Math.max(0, current) + direction + filtered.length) % filtered.length;
    const index = filtered[next].index;
    setActiveIndex(index);
    nodeRefs.current[index]?.focus();
  };

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    const map = mapRef.current;
    if (!map || event.pointerType !== "mouse") return;
    const rect = map.getBoundingClientRect();
    map.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width - 0.5) * 10}px`);
    map.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height - 0.5) * 10}px`);
  };

  const settle = () => {
    mapRef.current?.style.setProperty("--mx", "0");
    mapRef.current?.style.setProperty("--my", "0");
  };

  const toggleCompareMode = () => {
    setCompareMode((current) => !current);
    if (compareMode) setCompareIndices([]);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`plab${visible ? " is-visible" : ""}`}
      aria-labelledby="projectsTitle"
      style={sectionStyle}
    >
      <div className="plab__grid" aria-hidden="true" />
      <div className="shell plab__in">
        <header className="plab__head">
          <div>
            <p className="eyebrow">
              <i /> Project Lab · Interactive showcase
            </p>
            <h2 id="projectsTitle">
              Inside the <span>Project Lab.</span>
            </h2>
          </div>
          <p className="plab__intro">
            Don&apos;t just scroll past the work. Explore the systems behind five builds, trace their architecture,
            compare their capabilities and open the full case study.
          </p>
        </header>

        <div className="plab__toolbar">
          <label className="plab__search">
            <span className="sr-only">Search projects</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, tools, ideas..."
              autoComplete="off"
            />
            {query ? (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                ×
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </label>

          <div className="plab__filters" role="group" aria-label="Filter projects by category">
            {FILTERS.map((option) => {
              const count = option === "All" ? items.length : items.filter((item) => item.category === option).length;
              return (
                <button
                  key={option}
                  type="button"
                  className={filter === option ? "on" : ""}
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option} <span>{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={`plab__compareToggle${compareMode ? " on" : ""}`}
            aria-pressed={compareMode}
            onClick={toggleCompareMode}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="5" width="7" height="14" rx="1.5" />
              <rect x="14" y="5" width="7" height="14" rx="1.5" />
            </svg>
            {compareMode ? "Exit compare" : "Compare"}
            {compareIndices.length > 0 && <span>{compareIndices.length}</span>}
          </button>
        </div>

        <div className="plab__results">
          <p aria-live="polite">
            <span>{String(filtered.length).padStart(2, "0")}</span> of {String(items.length).padStart(2, "0")} projects
            {filter !== "All" && ` · ${filter}`}
          </p>
          <p className="plab__keyHint">
            <kbd>←</kbd> <kbd>→</kbd> navigate <span>·</span> <kbd>/</kbd> search
          </p>
        </div>

        {!filtered.length ? (
          <div className="plab__empty" role="status">
            <span aria-hidden="true">∅</span>
            <h3>No signal found.</h3>
            <p>Try another keyword or reset the filters to bring every project back into view.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Reset the lab <ArrowRight />
            </button>
          </div>
        ) : compareMode ? (
          <div className="plab__compare">
            <div className="plab__compareHead">
              <div>
                <p className="plab__micro">Comparison mode / 02 slots</p>
                <h3>Put two systems side by side.</h3>
              </div>
              {compareIndices.length > 0 && (
                <button type="button" onClick={() => setCompareIndices([])}>
                  Clear selection
                </button>
              )}
            </div>

            <div className="plab__compareOptions" role="group" aria-label="Choose two projects to compare">
              {filtered.map(({ project, index }) => {
                const selected = compareIndices.includes(index);
                const disabled = compareIndices.length >= 2 && !selected;
                return (
                  <button
                    key={project.title}
                    type="button"
                    className={selected ? "on" : ""}
                    aria-pressed={selected}
                    disabled={disabled}
                    onClick={() => choose(index)}
                  >
                    <span className="plab__optionNo">{String(index + 1).padStart(2, "0")}</span>
                    <span className="plab__optionText">
                      <b>{project.title}</b>
                      <small>{project.category}</small>
                    </span>
                    <span className="plab__optionCheck" aria-hidden="true">
                      {selected ? "✓" : "+"}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="plab__compareStatus" aria-live="polite">
              {compareIndices.length === 2
                ? "Comparison ready. Explore the differences below."
                : `Select ${2 - compareIndices.length} more project${compareIndices.length === 1 ? "" : "s"} to build the comparison.`}
            </p>

            {compared.length === 2 && (
              <div className="plab__tableWrap">
                <table className="plab__table">
                  <thead>
                    <tr>
                      <th scope="col">System</th>
                      {compared.map((project) => (
                        <th scope="col" key={project.title}>
                          <span>{project.category}</span>
                          {project.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Focus</th>
                      {compared.map((project) => (
                        <td key={project.title}>{project.tagline}</td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Stack</th>
                      {compared.map((project) => (
                        <td key={project.title}>
                          <ul className="plab__tableTags">
                            {(project.stack ?? []).map((tech) => (
                              <li key={tech}>{tech}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">System flow</th>
                      {compared.map((project) => (
                        <td key={project.title} className="plab__tableFlow">
                          {project.flow.map((stage, index) => (
                            <span key={stage}>
                              {stage}
                              {index < project.flow.length - 1 && <ArrowRight />}
                            </span>
                          ))}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Capabilities</th>
                      {compared.map((project) => (
                        <td key={project.title}>
                          <ul className="plab__tablePoints">
                            {project.points.slice(0, 3).map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row">Explore</th>
                      {compared.map((project) => (
                        <td key={project.title}>
                          <button type="button" className="plab__tableLink" onClick={() => onOpen(items.indexOf(project))}>
                            Open case study <ArrowUpRight />
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="plab__workbench">
            <div
              className="plab__map"
              ref={mapRef}
              role="group"
              aria-label="Interactive project system map. Use arrow keys to move between projects."
              onKeyDown={(event) => move(event, event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1)}
              onPointerMove={tilt}
              onPointerLeave={settle}
            >
              <div className="plab__mapTop">
                <span>
                  <i /> Interactive system map
                </span>
                <span>{String(filtered.length).padStart(2, "0")} nodes indexed</span>
              </div>

              <svg className="plab__constellation" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <radialGradient id="plabGlow">
                    <stop offset="0%" stopColor="var(--project-accent)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="var(--project-accent)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="46" fill="url(#plabGlow)" />
                <g className="plab__orbits">
                  <circle cx="50" cy="50" r="34" />
                  <circle cx="50" cy="50" r="25" />
                  <circle cx="50" cy="50" r="15" />
                </g>
                <g className="plab__spokes">
                  {filtered.map(({ index }) => {
                    const point = POSITIONS[index];
                    return <line key={`spoke-${index}`} x1="50" y1="50" x2={point.x} y2={point.y} />;
                  })}
                </g>
                <g className="plab__links">
                  {CONNECTIONS.map(([from, to]) => {
                    if (!filtered.some(({ index }) => index === from) || !filtered.some(({ index }) => index === to)) return null;
                    return (
                      <line
                        key={`${from}-${to}`}
                        x1={POSITIONS[from].x}
                        y1={POSITIONS[from].y}
                        x2={POSITIONS[to].x}
                        y2={POSITIONS[to].y}
                      />
                    );
                  })}
                </g>
              </svg>

              <button
                type="button"
                className="plab__core"
                onClick={() => onOpen(activeIndex)}
                aria-label={`Open ${active.title} case study`}
              >
                <span className="plab__coreRing" aria-hidden="true" />
                <small>System core</small>
                <b>{projectCode(active)}</b>
                <span>
                  Inspect <ArrowUpRight />
                </span>
              </button>

              {filtered.map(({ project, index }) => {
                const point = POSITIONS[index];
                const selected = activeIndex === index;
                return (
                  <button
                    key={project.title}
                    ref={(element) => {
                      nodeRefs.current[index] = element;
                    }}
                    type="button"
                    className={`plab__node${selected ? " on" : ""}`}
                    style={
                      {
                        "--x": `${point.x}%`,
                        "--y": `${point.y}%`,
                        "--node": project.accent,
                        "--node-rgb": hexToRgb(project.accent),
                        "--delay": `${index * 0.7}s`,
                      } as CSSProperties
                    }
                    aria-label={`Project ${index + 1}: ${project.title}. ${project.tagline}`}
                    aria-pressed={selected}
                    onClick={() => choose(index)}
                  >
                    <span className="plab__nodeOrbit" aria-hidden="true" />
                    <span className="plab__nodeDot">{String(index + 1).padStart(2, "0")}</span>
                    <span className="plab__nodeName">{project.title}</span>
                  </button>
                );
              })}

              <div className="plab__mapBottom">
                <p>
                  <span>Selected system</span>
                  <b>{active.title}</b>
                </p>
                <p>
                  <span>Classification</span>
                  <b>{active.category}</b>
                </p>
              </div>
              <div className="plab__scan" aria-hidden="true" />
            </div>

            <article className="plab__inspector" key={active.title} aria-live="polite">
              <div className="plab__inspectorTop">
                <span>{active.category}</span>
                <span>PRJ / {String(activeIndex + 1).padStart(2, "0")}</span>
              </div>
              <h3>{active.title}</h3>
              <p className="plab__tagline">{active.tagline}</p>
              <p className="plab__description">{active.intro}</p>

              <div className="plab__flow">
                <p className="plab__micro">Architecture flow</p>
                <ol>
                  {active.flow.map((stage, index) => (
                    <li key={stage}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <b>{stage}</b>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="plab__capabilities">
                <p className="plab__micro">Core capabilities</p>
                <ul>
                  {active.points.slice(0, 3).map((point) => (
                    <li key={point}>
                      <span aria-hidden="true">↗</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="plab__stack" aria-label="Tools and technologies">
                {(active.stack ?? []).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="plab__actions">
                <button type="button" className="plab__open" onClick={() => onOpen(activeIndex)}>
                  Open case study <ArrowRight />
                </button>
                <a href={active.github} target="_blank" rel="noopener noreferrer" aria-label={`${active.title} on GitHub`}>
                  <GitHubIcon />
                </a>
                {active.live && (
                  <a href={active.live} target="_blank" rel="noopener noreferrer" aria-label={`${active.title} live demo`}>
                    Live <ArrowUpRight />
                  </a>
                )}
              </div>
            </article>
          </div>
        )}

        <div className="plab__foot">
          <span>PLAB / Portfolio systems archive</span>
          <span>Select a node to inspect · Compare to evaluate</span>
        </div>
      </div>
    </section>
  );
}
