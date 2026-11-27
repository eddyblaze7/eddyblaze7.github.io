import { useEffect, useState } from "react";
import Icon from "./Icons.jsx";
import EirsShowcase from "./EirsShowcase.jsx";
import TrackerDemo from "./TrackerDemo.jsx";
import { EIRS, PROJECTS, TRAINING } from "../data/content.js";

function Stepper({ steps }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(steps.length - 1); return; }
    const t = setInterval(() => !document.hidden && setN((x) => (x + 1) % (steps.length + 2)), 900);
    return () => clearInterval(t);
  }, [steps.length]);
  return (
    <ol className="stepper" aria-label="Planned lecture workflow">
      {steps.map((s, i) => <li key={s} className={i < n ? "done" : i === n ? "now" : undefined}>{s}</li>)}
    </ol>
  );
}

export default function Work({ onDiscuss }) {
  const [tab, setTab] = useState("does");
  return (
    <section id="work" className="band alt">
      <div className="wrap">
        <div className="sec-head">
          <h2>Selected work</h2>
          <p>Software we have built and are building, described as it stands today. Screens below use sample data.</p>
        </div>

        <article className="feature">
          <div className="feature-copy">
            <span className="pill live">Lead project</span>
            <h3>{EIRS.name}</h3>
            <p>{EIRS.summary}</p>
            <div className="tabs" role="tablist" aria-label="EIRS scope">
              <button type="button" role="tab" aria-selected={tab === "does"} onClick={() => setTab("does")}>What it does</button>
              <button type="button" role="tab" aria-selected={tab === "not"} onClick={() => setTab("not")}>Not yet included</button>
            </div>
            <ul className={tab === "does" ? "ticks" : "ticks no"} role="tabpanel">
              {(tab === "does" ? EIRS.does : EIRS.notYet).map((x) => (
                <li key={x}><Icon name={tab === "does" ? "check" : "x"} size={18} />{x}</li>
              ))}
            </ul>
            <p className="caution">{EIRS.caution}</p>
            <button type="button" className="btn pri" onClick={() => onDiscuss("Private AI", "I'd like to discuss an EIRS pilot.")}>Discuss an EIRS Pilot</button>
          </div>
          <EirsShowcase />
        </article>

        <div className="proj-grid">
          {PROJECTS.map((p) => (
            <article key={p.id} className="card proj">
              <span className={`pill ${p.tone}`}>{p.status}</span>
              <h3>{p.name}</h3>
              <p>{p.body}</p>
              {p.workflow && <Stepper steps={p.workflow} />}
              <ul className="ticks sm">{p.points.map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul>
              <p className="tech"><b>Built with:</b> {p.tech}</p>
              <button type="button" className="link-btn" onClick={() => onDiscuss(p.interest)}>Discuss something similar <Icon name="arrow" size={18} /></button>
            </article>
          ))}
        </div>

        <article className="feature train" id="training">
          <div className="feature-copy">
            <span className="pill">Teaching</span>
            <h3>{TRAINING.title}</h3>
            <p>{TRAINING.body}</p>
            <p className="mini">Sample two-hour PySide6 module: a contact tracker</p>
            <ul className="module">
              {TRAINING.module.map(([t, m]) => <li key={t}><span>{t}</span><b>{m}</b></li>)}
            </ul>
            <button type="button" className="btn pri" onClick={() => onDiscuss("Consulting and training")}>Ask About Training</button>
          </div>
          <TrackerDemo />
        </article>
      </div>
    </section>
  );
}
