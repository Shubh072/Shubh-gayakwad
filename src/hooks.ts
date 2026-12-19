import { useEffect, useState } from "react";
import { PROFILE } from "./data";
import { PHOTO_SRC } from "./media";

/**
 * The built-in photo is embedded so the site always works. If a newer photo
 * is dropped in as public/photo.jpg (and the site rebuilt), it is preferred.
 */
export function usePhotoUrl(): string {
  const [url, setUrl] = useState(PHOTO_SRC);
  useEffect(() => {
    const probe = new Image();
    probe.onload = () => {
      if (probe.naturalWidth > 0) setUrl("/photo.jpg");
    };
    probe.src = "/photo.jpg";
  }, []);
  return url;
}

export function useNow(intervalMs = 15000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

function pick(date: Date, locale: string, options: Intl.DateTimeFormatOptions) {
  const out: Record<string, string> = {};
  for (const part of new Intl.DateTimeFormat(locale, { ...options, timeZone: PROFILE.timeZone }).formatToParts(date)) {
    out[part.type] = part.value;
  }
  return out;
}

/** Shubham's local time (Pune, Asia/Kolkata), whatever the visitor's timezone is. */
export function useLocalTime() {
  const now = useNow();
  try {
    const t = pick(now, "en-US", { hour: "numeric", minute: "2-digit", hour12: true });
    const d = pick(now, "en-GB", { day: "numeric", month: "long", year: "numeric" });
    const s = pick(now, "en-GB", { day: "numeric", month: "short" });
    return {
      time: `${t.hour}:${t.minute}${(t.dayPeriod || "").toLowerCase()}`,
      date: `${d.day} ${d.month}, ${d.year}`,
      short: `${s.day} ${s.month}`,
    };
  } catch {
    const h = now.getHours();
    return {
      time: `${h % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}${h < 12 ? "am" : "pm"}`,
      date: now.toDateString(),
      short: now.toDateString(),
    };
  }
}

let locks = 0;
/** Reference-counted scroll lock so stacked overlays never unlock each other. */
export function lockBody(locked: boolean) {
  if (typeof document === "undefined") return;
  locks = Math.max(0, locks + (locked ? 1 : -1));
  const on = locks > 0;
  document.documentElement.style.overflow = on ? "hidden" : "";
  document.body.style.overflow = on ? "hidden" : "";
}

/** Locks scrolling and wires Escape-to-close while an overlay is open. */
export function useOverlay(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    lockBody(true);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      lockBody(false);
    };
  }, [open, onClose]);
}

export function scrollToSection(id: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
  if (id === "home") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}
