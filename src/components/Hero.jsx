import { useEffect, useState } from "react";
import Icon from "./Icons.jsx";
import { SERVICES, AUDIENCES } from "../data/content.js";
import { SITE } from "../config.js";

export default function Hero({ onDiscuss }) {
  const [i, setI] = useState(0);
  const [pinned, setPinned] = useState(false);
  const s = SERVICES[i];

  useEffect(() => {
    if (pinned || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => !document.hidden && setI((n) => (n + 1) % SERVICES.length), 5000);
    return () => clearInterval(t);
  }, [pinned]);

  const pick = (n) => { setI(n); setPinned(true); };
  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick((i + 1) % SERVICES.length); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick((i + SERVICES.length - 1) % SERVICES.length); }
  };

  return (
    <section id="home" className="hero">
      <svg className="waves" viewBox="0 0 600 900" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <path className="w1" d="M600 0H260c-90 170 60 300 40 470-18 150-160 260-150 430h450z" />
        <path className="w2" d="M600 0H430c-70 160 80 280 70 450-8 170-160 290-120 450h220z" />
      </svg>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Smarter Technology. Stronger Business.</h1>
          <p className="lede">{SITE.company} builds custom software, automates repetitive work, and develops private AI tools that help teams find and use information in their own documents.</p>
          <div className="lead-by">
            <img src="/img/edmund-amarh.webp" alt="" width="48" height="48" />
            <p>Led by <a href="#about">{SITE.founder}</a>, {SITE.founderTitle}.</p>
          </div>
          <div className="acts">
            <button type="button" className="btn pri" onClick={() => onDiscuss()}>Discuss Your Project</button>
            <a className="btn" href="#work">Explore Selected Work</a>
          </div>
        </div>

        <div className="svc-card" aria-label="What we do">
          <div className="svc-tabs" role="tablist" aria-label="Services" onKeyDown={onKey}>
            {SERVICES.map((x, n) => (
              <button key={x.id} type="button" role="tab" id={`ht-${x.id}`} aria-selected={n === i} aria-controls="ht-panel" tabIndex={n === i ? 0 : -1} onClick={() => pick(n)}>
                <Icon name={x.icon} size={26} />
                <span>{x.title.replace(" and document intelligence", "")}</span>
              </button>
            ))}
          </div>
          <div className="svc-panel" id="ht-panel" role="tabpanel" aria-labelledby={`ht-${s.id}`} key={s.id}>
            <p className="svc-prob">{s.problem}</p>
            <h2>{s.title}</h2>
            <ul className="ticks">
              {s.examples.map((e) => <li key={e}><Icon name="check" size={18} />{e}</li>)}
            </ul>
            <button type="button" className="link-btn" onClick={() => onDiscuss(s.interest)}>
              Discuss {s.title.toLowerCase().replace(" and document intelligence", "")} <Icon name="arrow" size={18} />
            </button>
            {!pinned && <div className="svc-timer" aria-hidden="true" />}
          </div>
        </div>
      </div>
      <div className="wrap aud">
        <span>We work with</span>
        <ul>{AUDIENCES.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </section>
  );
}
