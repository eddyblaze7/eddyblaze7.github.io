import { useState } from "react";
import Icon from "./Icons.jsx";
import { PACKAGES, STEPS, AGENCY } from "../data/content.js";

export function Packages({ onDiscuss }) {
  const [step, setStep] = useState(0);
  return (
    <section id="engage" className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>How engagements work</h2>
          <p>Scope and costs are agreed in writing before any build starts. Quotes state deliverables, timelines, support terms and any hardware or third-party costs.</p>
        </div>
        <div className="steps">
          <ol className="step-rail" role="tablist" aria-label="Engagement steps">
            {STEPS.map((s, n) => (
              <li key={s.t}>
                <button type="button" role="tab" aria-selected={n === step} onClick={() => setStep(n)}>
                  <span className="num" aria-hidden="true">{n + 1}</span>{s.t}
                </button>
              </li>
            ))}
          </ol>
          <div className="step-panel" role="tabpanel">
            <h3>{STEPS[step].t}</h3>
            <p>{STEPS[step].d}</p>
            <div className="step-nav">
              <button type="button" className="btn ghost sm" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</button>
              <button type="button" className="btn ghost sm" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}>Next</button>
            </div>
          </div>
        </div>

        <h3 className="sub">Ways to work together</h3>
        <div className="pkg-grid">
          {PACKAGES.map((p) => (
            <article key={p.name} className="card pkg">
              <h4>{p.name}</h4>
              <p>{p.scope}</p>
              <p className="charge">{p.charge}</p>
              <button type="button" className="link-btn" onClick={() => onDiscuss(p.interest, `I'm interested in the ${p.name} package.`)}>Ask about this <Icon name="arrow" size={18} /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Agency({ onDiscuss }) {
  const [hot, setHot] = useState(-1);
  return (
    <section id="agencies" className="band navy">
      <div className="wrap agency">
        <div>
          <h2>Technology partnerships for digital marketing agencies</h2>
          <p className="lede">{AGENCY.body}</p>
          <ul className="ticks">{AGENCY.points.map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}</ul>
          <button type="button" className="btn pri inv" onClick={() => onDiscuss("Agency partnership")}>Discuss an Agency Partnership</button>
        </div>
        <ol className="flow" aria-label="Example lead workflow">
          {AGENCY.flow.map((f, n) => (
            <li key={f} className={hot >= n ? "lit" : undefined} onMouseEnter={() => setHot(n)} onFocus={() => setHot(n)} tabIndex={0}>
              <span className="node" aria-hidden="true" />{f}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
