import { useEffect, useRef, useState } from "react";
import Icon from "./Icons.jsx";
import { SITE } from "../config.js";

const LINKS = [
  ["home", "Home"],
  ["services", "Services"],
  ["work", "Work"],
  ["agencies", "Agencies"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Header({ theme, onToggleTheme, active, onDiscuss }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const dark = theme === "dark";
  return (
    <header className="hdr">
      <div className="hdr-in">
        <a className="brand" href="#home" aria-label={`${SITE.company}, home`}>
          <img src="/img/logo-mark.png" alt="" width="36" height="36" />
          <span><b>Edd</b> Innovation Solutions</span>
        </a>
        <nav aria-label="Main" className="nav-desk">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : undefined} aria-current={active === id ? "true" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="hdr-act">
          <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Light theme" : "Dark theme"}>
            <Icon name={dark ? "sun" : "moon"} size={20} />
          </button>
          <button type="button" className="btn pri sm hide-sm" onClick={() => onDiscuss()}>Discuss Your Project</button>
          <button ref={btn} type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="mnav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>
      <nav id="mnav" ref={panel} className={`nav-mob${open ? " open" : ""}`} aria-label="Mobile" hidden={!open}>
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={active === id ? "on" : undefined}>{label}</a>
        ))}
        <button type="button" className="btn pri" onClick={() => { setOpen(false); onDiscuss(); }}>Discuss Your Project</button>
      </nav>
    </header>
  );
}
