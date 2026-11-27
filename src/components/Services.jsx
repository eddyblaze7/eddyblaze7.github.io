import { useState } from "react";
import Icon from "./Icons.jsx";
import { SERVICES, EXTRA_OFFERINGS } from "../data/content.js";

export default function Services({ onDiscuss }) {
  const [showExtra, setShowExtra] = useState(false);
  return (
    <section id="services" className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>What we do</h2>
          <p>Each service starts from the problem you have today. We agree the result first, then build, test and hand over.</p>
        </div>
        <div className="svc-grid">
          {SERVICES.map((s) => (
            <article key={s.id} className="card svc">
              <div className="svc-ic"><Icon name={s.icon} size={28} /></div>
              <h3>{s.title}</h3>
              <p className="prob">{s.problem}</p>
              <p>{s.body}</p>
              <p className="tech"><b>How:</b> {s.tech}</p>
              <button type="button" className="link-btn" onClick={() => onDiscuss(s.interest)}>
                Discuss this <Icon name="arrow" size={18} />
              </button>
            </article>
          ))}
        </div>
        <div className="extra">
          <button type="button" className="btn ghost" aria-expanded={showExtra} aria-controls="extra-list" onClick={() => setShowExtra((v) => !v)}>
            {showExtra ? "Hide" : "Show"} other scoped services
          </button>
          <ul id="extra-list" className="chips" hidden={!showExtra}>
            {EXTRA_OFFERINGS.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
