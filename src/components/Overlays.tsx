import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent, type PointerEvent } from "react";
import { DOMAINS, PROFILE, PROJECTS, STATS } from "../data";
import { useLocalTime, useOverlay } from "../hooks";
import { ArrowRight, ArrowUpRight, CloseIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";
import { SECTIONS } from "./Header";

const STAR = "M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z";

/* ------------------------------------------------------------------ */
/* Loader: one colour per discipline stacks up, then slides away       */
/* ------------------------------------------------------------------ */
const PILLS = [
  { label: PROFILE.name, c: "#1F1C1C", t: "#E8E4E0" },
  { label: "Python development", c: "#22304a", t: "#E8E4E0" },
  { label: "Cybersecurity", c: "#4a3540", t: "#E8E4E0" },
  { label: "Java & C++", c: "#7a8670", t: "#F3EEEC" },
  { label: "Web development", c: "#a4552c", t: "#F3EEEC" },
  { label: "Data science", c: "#C4B0B0", t: "#1A1818" },
];

export function Loader({ out }: { out: boolean }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (time: number) => {
      const progress = Math.min(1, (time - start) / 1600);
      const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      setPct(Math.round(eased * 100));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`loader${out ? " out" : ""}`} aria-hidden="true">
      <div className="ld__bg" />
      <div className="ld__stack">
        {PILLS.map((pill, k) => (
          <div
            key={pill.label}
            className={`ld__pill${pct >= k * (100 / PILLS.length) + 2 || pct >= 100 ? " on" : ""}`}
            style={{ "--k": k, "--c": pill.c, "--t": pill.t, "--dir": k % 2 ? -1 : 1 } as CSSProperties}
          >
            <span>{pill.label}</span>
          </div>
        ))}
      </div>
      <div className="ld__hud">
        <div className="ld__top">
          <span>
            <b>{PROFILE.name}</b> · Portfolio
          </span>
          <span>Python · Java · C++ · Cybersecurity</span>
        </div>
        <div className="ld__bot">
          <p className="ld__num">
            <small>Opening up the work</small>
            <span>{String(pct).padStart(3, "0")}</span>
          </p>
          <div className="ld__bar">
            <i style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen menu                                                    */
/* ------------------------------------------------------------------ */
const MENU = [
  ...SECTIONS.map((s) => ({ label: s.label, id: s.id })),
  { label: "Contact", id: "contact" },
  { label: "Résumé", id: "resume" },
];

type NavMenuProps = { open: boolean; onClose: () => void; onGo: (id: string) => void; onContact: () => void };

export function NavMenu({ open, onClose, onGo, onContact }: NavMenuProps) {
  const { time } = useLocalTime();
  useOverlay(open, onClose);
  if (!open) return null;

  const choose = (id: string) => {
    onClose();
    if (id === "contact") onContact();
    else if (id === "resume") window.open(PROFILE.resume, "_blank", "noopener,noreferrer");
    else window.setTimeout(() => onGo(id), 60); // after the scroll lock is released
  };

  return (
    <div className="navm open" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="shell navm__top">
        <span className="brand">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 48 48" fill="currentColor">
            <path d={STAR} />
          </svg>
          {PROFILE.firstName}
        </span>
        <button type="button" className="close-btn" onClick={onClose}>
          <CloseIcon />
          Close
        </button>
      </div>
      <nav className="shell navm__nav" aria-label="Menu">
        <ul>
          {MENU.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                className="navm__item"
                onClick={() => choose(item.id)}
                style={{ "--d": `${index * 45 + 80}ms` } as CSSProperties}
              >
                <small>{String(index + 1).padStart(2, "0")}</small>
                {item.label}
                <span className="navm__arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="shell navm__bot">
        <span>
          Pune time <span>{time}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            onClose();
            onContact();
          }}
        >
          Get in touch →
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ability card: a holographic trading card, tilt it, tap to flip      */
/* ------------------------------------------------------------------ */
const ABILITIES = [
  { k: "Code", v: "Python · Java · C++ · C" },
  { k: "Web", v: "HTML · CSS · JS · Node.js" },
  { k: "Security", v: "Network security · NGFW · IAM" },
  { k: "Data", v: "Preprocessing · ML · Visualisation" },
];

const cardPhotoFiles = import.meta.glob<string>("../assets/ability-photo.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
});
const publishedCardPhoto = Object.values(cardPhotoFiles)[0] ?? null;
const CARD_PHOTO_KEY = "shubham-ability-photo";

// Resize a local preview before storing it, so large phone photos fit in browser storage.
async function prepareCardPhoto(file: File): Promise<string> {
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Unable to read this image."));
      image.src = source;
    });
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to prepare this image.");
    context.fillStyle = "#e8e4e0";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.86);
  } finally {
    URL.revokeObjectURL(source);
  }
}

export function AbilityCard({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [flip, setFlip] = useState(false);
  const [photo, setPhoto] = useState<string | null>(() => {
    if (publishedCardPhoto) return publishedCardPhoto;
    try {
      const saved = localStorage.getItem(CARD_PHOTO_KEY);
      return saved?.startsWith("data:image/") ? saved : null;
    } catch {
      return null;
    }
  });
  const [photoMessage, setPhotoMessage] = useState("");
  const [preparingPhoto, setPreparingPhoto] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);
  useOverlay(open, onClose);

  useEffect(() => {
    if (!open) return;
    setLoaded(false);
    setFlip(false);
    const t = window.setTimeout(() => setLoaded(true), 700);
    return () => window.clearTimeout(t);
  }, [open]);

  if (!open) return null;

  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    const card = cardRef.current;
    if (!card || event.pointerType !== "mouse") return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--ry", `${x * 16}deg`);
    card.style.setProperty("--rx", `${-y * 12}deg`);
    card.style.setProperty("--px", x.toFixed(3));
    card.style.setProperty("--py", y.toFixed(3));
    card.style.setProperty("--lift", Math.min(1, Math.hypot(x, y) * 1.6).toFixed(3));
    card.classList.add("live");
  };

  const settle = () => {
    const card = cardRef.current;
    if (!card) return;
    for (const [k, v] of [["--ry", "0deg"], ["--rx", "0deg"], ["--px", "0"], ["--py", "0"], ["--lift", "0"]]) {
      card.style.setProperty(k, v);
    }
    card.classList.remove("live");
  };

  const choosePhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoMessage("Please choose a JPEG, PNG or WebP image.");
      return;
    }
    setPreparingPhoto(true);
    setPhotoMessage("");
    try {
      const image = await prepareCardPhoto(file);
      setPhoto(image);
      setFlip(false);
      try {
        localStorage.setItem(CARD_PHOTO_KEY, image);
        setPhotoMessage("Photo saved on this device only.");
      } catch {
        setPhotoMessage("Photo is ready to preview, but could not be saved on this device.");
      }
    } catch {
      setPhotoMessage("That image could not be opened. Please try a JPEG, PNG or WebP file.");
    } finally {
      setPreparingPhoto(false);
    }
  };

  return (
    <div className="holo on" role="dialog" aria-modal="true" aria-label={`${PROFILE.name}'s ability card`}>
      <div className={`holo__ld${loaded ? " out" : ""}`} aria-hidden="true">
        <div className="cl">
          <p className="cl__name">{PROFILE.name}</p>
          <div className="cl__line">
            <i style={{ transform: `scaleX(${loaded ? 1 : 0.45})` }} />
          </div>
          <p className="cl__row">
            <span>Loading the card</span>
            <b>{loaded ? "100%" : "45%"}</b>
          </p>
        </div>
      </div>
      <div className={`holo__lite${loaded ? " in" : ""}`}>
        <button
          type="button"
          ref={cardRef}
          className={`hc sgc${flip ? " flip" : ""}`}
          aria-label="Flip the ability card"
          onClick={() => setFlip((f) => !f)}
          onPointerMove={tilt}
          onPointerLeave={settle}
        >
          <i className="hc__aura" />
          <span className="hc__in">
            <span className="hc__face sgc__face sgc__front">
              <span className="sgc__frame" />
              <span className="sgc__top">
                <span>Ability card</span>
                <span>B.Tech · CSE</span>
              </span>
              <span className="sgc__win">
                {photo ? (
                  <img className="sgc__photo" src={photo} alt="" decoding="async" />
                ) : (
                  <span className="sgc__placeholder" aria-hidden="true">
                    <b>{PROFILE.initials}</b>
                    <small>Portrait</small>
                  </span>
                )}
                <i className="sgc__scan" />
                <span className="sgc__chip">Cybersecurity</span>
              </span>
              <span className="sgc__name">{PROFILE.name}</span>
              <span className="sgc__role">Software developer · Security enthusiast</span>
              <span className="sgc__stats">
                {ABILITIES.map((a) => (
                  <span className="sgc__row" key={a.k}>
                    <b>{a.k}</b>
                    <em>{a.v}</em>
                  </span>
                ))}
              </span>
              <span className="sgc__foot">
                <span>{PROFILE.location}</span>
                <span>@{PROFILE.githubHandle}</span>
              </span>
              <i className="sgc__foil" />
              <i className="hc__glare" />
              <i className="hc__rim" />
            </span>
            <span className="hc__face hc__back sgc__face sgc__back">
              <span className="sgc__frame" />
              <span className="sgc__mono">{PROFILE.initials}</span>
              <span className="sgc__facts">
                {STATS.map((s) => (
                  <span key={s.label}>
                    <b>{s.value}</b>
                    {s.label}
                  </span>
                ))}
              </span>
              <span className="sgc__motto">Technology that solves real-world problems.</span>
              <i className="sgc__foil" />
              <i className="hc__glare" />
              <i className="hc__rim" />
            </span>
          </span>
        </button>
        <div className="hc__controls">
          <p className="hc__hint">
            <span className="hc__hm">Move across the card</span>
            <span className="hc__ht">Tap the card</span> · tap to flip
          </p>
          {!publishedCardPhoto && (
            <label className="hc__photo-picker">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16V4m-4 4 4-4 4 4" />
                <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
              <span>{preparingPhoto ? "Preparing photo..." : photo ? "Change photo" : "Choose photo"}</span>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} disabled={preparingPhoto} />
            </label>
          )}
        </div>
        {!publishedCardPhoto && (
          <p className="hc__photo-note" role="status" aria-live="polite">
            {photoMessage || "Your photo preview is saved on this device only."}
          </p>
        )}
      </div>
      <button type="button" className="holo__x" onClick={onClose}>
        <CloseIcon />
        Close
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact modal: sends the visitor's message directly to inbox        */
/* ------------------------------------------------------------------ */
export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [sentMode, setSentMode] = useState<"direct" | "mailto">("direct");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  useOverlay(open, onClose);

  useEffect(() => {
    if (open) {
      setSent(false);
      setSending(false);
      setError("");
    }
  }, [open]);

  if (!open) return null;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    const accessKey = PROFILE.web3formsKey.trim();
    if (!accessKey) {
      const subject = encodeURIComponent(`Hello from ${cleanName}`);
      const body = encodeURIComponent(`Hi Shubham,\n\n${cleanMessage}\n\n${cleanName}\n${cleanEmail}`);
      setSentMode("mailto");
      setSent(true);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      return;
    }

    setSending(true);
    setError("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          subject: `Portfolio message from ${cleanName}`,
          from_name: cleanName,
          replyto: cleanEmail,
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Could not send message.");
      }
      setSentMode("direct");
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Unable to send right now. Please try again or email me directly below.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mTitle"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal__panel">
        <button type="button" className="x-btn" aria-label="Close" onClick={onClose}>
          <CloseIcon />
        </button>
        {!sent ? (
          <div>
            <div className="mhead">
              <p>Get in touch</p>
              <h2 id="mTitle">Let&apos;s talk about what you&apos;re building.</h2>
            </div>
            <div className="mlinks">
              <a href={`mailto:${PROFILE.email}`}>
                <MailIcon /> Email
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub
              </a>
              <a href={PROFILE.phoneHref}>
                <PhoneIcon /> Call
              </a>
            </div>
            <form className="mform" onSubmit={submit}>
              <label>
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Your name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={120}
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  maxLength={1500}
                  placeholder="An internship, a project, or just a hello."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>
              {error && (
                <p className="mform__err" role="alert">
                  {error}{" "}
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </p>
              )}
              <div className="mform__bot">
                <small>I usually reply within 24 hours.</small>
                <button type="submit" className="pill pill--dark pill--arrow" disabled={sending}>
                  <span className="pill__in">
                    {sending ? "Sending..." : "Send message"}
                    <span className="pill__badge">
                      <ArrowUpRight />
                    </span>
                  </span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="msuccess" role="status" aria-live="polite">
            <div className="msuccess__badge">
              <svg aria-hidden="true" focusable="false" viewBox="0 0 48 48" fill="currentColor">
                <path d={STAR} />
              </svg>
            </div>
            <h2>{sentMode === "direct" ? "Message sent" : "Almost there"}</h2>
            <p>
              {sentMode === "direct"
                ? "Thanks! Your message has been sent directly to my inbox. I'll get back to you within 24 hours."
                : "Your email app has opened with the message ready. Press send there and I'll get back to you within 24 hours."}
            </p>
            <p className="msuccess__alt">
              {sentMode === "direct" ? "Need an urgent reply?" : "Email app didn't open?"} Write to{" "}
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
            </p>
            <button type="button" className="pill pill--dark" onClick={onClose}>
              <span className="pill__in">Close</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Behind a door: the room (a domain, or a project)                   */
/* ------------------------------------------------------------------ */
export type Room = { kind: "domain" | "project"; index: number };

type RoomPageProps = {
  room: Room | null;
  onClose: () => void;
  onContact: () => void;
  onSeeProjects: () => void;
};

export function RoomPage({ room, onClose, onContact, onSeeProjects }: RoomPageProps) {
  useOverlay(room !== null, onClose);
  if (room === null) return null;
  const items = room.kind === "domain" ? DOMAINS : PROJECTS;
  const item = items[room.index];
  const total = String(items.length).padStart(2, "0");
  const kindWord = room.kind === "domain" ? "Domain" : "Project";
  const go = (step: number) => {
    const next = (room.index + step + items.length) % items.length;
    window.dispatchEvent(new CustomEvent<Room>("open-room", { detail: { kind: room.kind, index: next } }));
  };

  return (
    <div
      className="doorpage"
      key={`${room.kind}-${item.title}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="doorpageTitle"
      style={{ "--door-colour": item.colour, "--door-accent": item.accent } as CSSProperties}
    >
      <div className="doorpage__in">
        <div className="doorpage__top">
          <button type="button" className="doorpage__back" onClick={onClose}>
            {room.kind === "domain" ? "← All doors" : "← Project Lab"}
          </button>
          <div className="doorpage__nav">
            <button type="button" className="doorpage__back" onClick={() => go(-1)} aria-label="Previous">
              ←
            </button>
            <button type="button" className="doorpage__back" onClick={() => go(1)} aria-label="Next">
              →
            </button>
            <button type="button" className="doorpage__close" onClick={onClose}>
              Close <CloseIcon />
            </button>
          </div>
        </div>
        <div className="doorpage__body">
          <p className="doorpage__eye">
            {kindWord} {String(room.index + 1).padStart(2, "0")} / {total} · {item.tagline}
          </p>
          <h2 id="doorpageTitle">{item.title}</h2>
          <p className="doorpage__lead">{item.intro}</p>
          {item.stack && (
            <ul className="doorpage__stack" aria-label="Tools used">
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          )}
          <ul className="doorpage__list" aria-label={room.kind === "domain" ? "What I do" : "Key features"}>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="doorpage__cta">
            {room.kind === "project" && "github" in item && item.github && (
              <a href={item.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> View on GitHub
              </a>
            )}
            {room.kind === "project" && "live" in item && item.live && (
              <a className="ghost" href={item.live} target="_blank" rel="noopener noreferrer">
                Live demo <ArrowUpRight />
              </a>
            )}
            {room.kind === "domain" && (
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  onClose();
                  window.setTimeout(() => onSeeProjects(), 60);
                }}
              >
                See projects in this field <ArrowRight />
              </button>
            )}
            <button
              type="button"
              className="ghost"
              onClick={() => {
                onClose();
                onContact();
              }}
            >
              Talk about it <ArrowRight />
            </button>
          </div>
        </div>
        <p className="doorpage__num" aria-hidden="true">
          {String(room.index + 1).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Back to top with a scroll-progress ring                             */
/* ------------------------------------------------------------------ */
export function ToTop({ onTop }: { onTop: () => void }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setShow(window.scrollY > window.innerHeight * 0.7);
      const footer = document.querySelector(".sf");
      if (footer) setOnDark(footer.getBoundingClientRect().top < window.innerHeight * 0.62);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      className={`totop${show ? " show" : ""}`}
      data-on={onDark ? "dark" : "light"}
      aria-label="Back to top"
      onClick={onTop}
      style={{ "--len": 150.8, "--p": progress.toFixed(3) } as CSSProperties}
    >
      <svg className="ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" />
      </svg>
      <svg
        className="ar"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
      <span className="lbl">Back to top</span>
    </button>
  );
}
