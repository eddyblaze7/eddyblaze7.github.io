import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Work from "./components/Work.jsx";
import { Packages, Agency } from "./components/Engage.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Icon from "./components/Icons.jsx";
import { SITE } from "./config.js";

const SECTIONS = ["home", "services", "work", "engage", "agencies", "about", "contact"];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#061a2e" : "#ffffff");
  }, [theme]);
  const toggle = () => setTheme((t) => {
    const next = t === "dark" ? "light" : "dark";
    try { localStorage.setItem("edd-theme", next); } catch { /* storage unavailable */ }
    return next;
  });
  return [theme, toggle];
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "engage" ? "work" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const active = useActiveSection();
  const [request, setRequest] = useState(null);

  const discuss = useCallback((interest, note) => {
    setRequest({ interest, note, at: Date.now() });
    document.getElementById("contact")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header theme={theme} onToggleTheme={toggleTheme} active={active} onDiscuss={discuss} />
      <main id="main">
        <Hero onDiscuss={discuss} />
        <Services onDiscuss={discuss} />
        <Work onDiscuss={discuss} />
        <Packages onDiscuss={discuss} />
        <Agency onDiscuss={discuss} />
        <About />
        <Contact request={request} />
      </main>
      <footer className="ftr">
        <div className="wrap ftr-in">
          <div className="ftr-brand">
            <img src="/img/logo-mark.png" alt="" width="40" height="40" loading="lazy" />
            <div><b>{SITE.company}</b><span>{SITE.category}, {SITE.location}</span></div>
          </div>
          <nav aria-label="Footer" className="ftr-links">
            <a href={`mailto:${SITE.email}`}><Icon name="mail" size={18} /> {SITE.email}</a>
            <a href={`tel:${SITE.phoneE164}`}><Icon name="phone" size={18} /> {SITE.phoneDisplay}</a>
            <a href={SITE.links.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" size={18} /> LinkedIn</a>
          </nav>
          <p className="copy">© {new Date().getFullYear()} {SITE.company}. Custom software, business automation, private AI, and practical technical training.</p>
        </div>
      </footer>
    </>
  );
}
