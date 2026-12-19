import { useCallback, useEffect, useState } from "react";
import Header, { PullCord } from "./components/Header";
import Hero from "./components/Hero";
import DoorWall from "./components/Doors";
import ProjectsLab from "./components/ProjectsLab";
import About from "./components/About";
import Story from "./components/Story";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";
import { AbilityCard, ContactModal, Loader, NavMenu, RoomPage, ToTop, type Room } from "./components/Overlays";
import { lockBody, scrollToSection } from "./hooks";
import { DOMAINS, PROJECTS } from "./data";

type Mode = "light" | "dark";
const MODE_KEY = "shubham-mode-v2";

export default function App() {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      return localStorage.getItem(MODE_KEY) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [loading, setLoading] = useState(true);
  const [loaderOut, setLoaderOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [room, setRoom] = useState<Room | null>(null);

  /* light / dark, remembered between visits */
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    document.documentElement.style.colorScheme = mode;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
      /* private mode */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#1A1818" : "#E8E4E0");
  }, [mode]);

  /* intro loader, then the hero plays its entrance */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    lockBody(true);
    const ready = window.setTimeout(() => {
      setLoaderOut(true);
      document.body.classList.add("ready");
      lockBody(false);
    }, 2050);
    const gone = window.setTimeout(() => setLoading(false), 3000);
    return () => {
      window.clearTimeout(ready);
      window.clearTimeout(gone);
      lockBody(false);
    };
  }, []);

  /* rooms can step to their neighbours */
  useEffect(() => {
    const open = (event: Event) => setRoom((event as CustomEvent<Room>).detail);
    window.addEventListener("open-room", open);
    return () => window.removeEventListener("open-room", open);
  }, []);

  const go = useCallback((id: string) => scrollToSection(id), []);

  const openContact = useCallback(() => {
    setMenuOpen(false);
    setCardOpen(false);
    setRoom(null);
    setContactOpen(true);
  }, [])  ;

  const openDomain = useCallback((index: number) => {
    setMenuOpen(false);
    setContactOpen(false);
    setRoom({ kind: "domain", index });
  }, []);

  const openProject = useCallback((index: number) => {
    setMenuOpen(false);
    setContactOpen(false);
    setRoom({ kind: "project", index });
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeCard = useCallback(() => setCardOpen(false), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const closeRoom = useCallback(() => setRoom(null), []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      {loading && <Loader out={loaderOut} />}

      <Header onGo={go} onMenu={() => setMenuOpen(true)} onContact={openContact} />
      <PullCord dark={mode === "dark"} onToggle={() => setMode((m) => (m === "dark" ? "light" : "dark"))} />

      <main id="main">
        <Hero onWork={() => go("projects")} onOpenCard={() => setCardOpen(true)} />
        <DoorWall
          id="domains"
          srTitle="My domains, one door each"
          paint={["Magic happens", "behind the doors"]}
          hint="Swipe along the wall · tap a door to enter"
          items={DOMAINS}
          cta="Enter the room"
          openVerb="Enter the"
          onOpen={openDomain}
        />
        <ProjectsLab items={PROJECTS} onOpen={openProject} />
        <About />
        <Story />
        <Skills />
        <Certifications />
      </main>

      <Footer onDoor={openProject} onDomain={openDomain} onContact={openContact} onGo={go} />
      <ToTop onTop={() => go("home")} />

      <NavMenu open={menuOpen} onClose={closeMenu} onGo={go} onContact={openContact} />
      <AbilityCard open={cardOpen} onClose={closeCard} />
      <ContactModal open={contactOpen} onClose={closeContact} />
      <RoomPage room={room} onClose={closeRoom} onContact={openContact} onSeeProjects={() => go("projects")} />
    </>
  );
}
