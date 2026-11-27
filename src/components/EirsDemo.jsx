import { useEffect, useRef, useState } from "react";
import Icon from "./Icons.jsx";
import { EIRS_DEMO } from "../data/content.js";

const STAGES = ["Searching keywords and meaning", "Reranking evidence", "Generating answer on the private server"];
const docById = (id) => EIRS_DEMO.library.find((d) => d.id === id);

export default function EirsDemo() {
  const [qi, setQi] = useState(0);
  const [stage, setStage] = useState(3); // 0-2 running, 3 done
  const [cite, setCite] = useState(0);
  const timers = useRef([]);
  const item = EIRS_DEMO.questions[qi];
  const c = item.cites[cite];

  const ask = (n) => {
    timers.current.forEach(clearTimeout);
    setQi(n); setCite(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStage(3); return; }
    setStage(0);
    timers.current = [1, 2, 3].map((s) => setTimeout(() => setStage(s), s * 650));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const scopeLabel = item.scope === "all" ? "All documents" : docById(item.scope).name;

  return (
    <div className="demo" aria-label="EIRS Evidence AI illustrative demo">
      <div className="demo-bar">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <b>EIRS Evidence AI</b>
        <span className="role">Signed in as Analyst</span>
      </div>
      <div className="demo-body">
        <aside className="demo-lib">
          <p className="mini">Document library</p>
          <ul>
            {EIRS_DEMO.library.map((d) => (
              <li key={d.id} className={item.scope === d.id || item.scope === "all" ? "in" : undefined}>
                <Icon name="doc" size={16} /> <span>{d.name}</span> <em>{d.kind}</em>
              </li>
            ))}
          </ul>
          <p className="mini">Try a question</p>
          <div className="q-list">
            {EIRS_DEMO.questions.map((q, n) => (
              <button key={n} type="button" className={n === qi ? "on" : undefined} aria-pressed={n === qi} onClick={() => ask(n)}>{q.q}</button>
            ))}
          </div>
        </aside>
        <div className="demo-main">
          <div className="ask">
            <span className="scope">Scope: {scopeLabel}</span>
            <p className="you">{item.q}</p>
          </div>
          <div aria-live="polite">
            {stage < 3 ? (
              <ol className="stages">
                {STAGES.map((s, n) => <li key={s} className={n < stage ? "done" : n === stage ? "now" : undefined}>{s}</li>)}
              </ol>
            ) : (
              <div className="answer">
                <p>{item.answer}</p>
                <p className="conf">Confidence: <b>{item.confidence}</b> <span>(retrieval estimate, not a guarantee)</span></p>
                <div className="cites" role="tablist" aria-label="Sources">
                  {item.cites.map((x, n) => (
                    <button key={n} type="button" role="tab" aria-selected={n === cite} onClick={() => setCite(n)}>
                      [{n + 1}] {docById(x.doc).name.replace("Sample_", "")}, p. {x.page}
                    </button>
                  ))}
                </div>
                <div className="evidence">
                  <div className="ev-head">
                    <Icon name="doc" size={16} /> {docById(c.doc).name} <span>Page {c.page} of {docById(c.doc).pages}</span>
                  </div>
                  <div className="ev-page">
                    <i /><i /><mark>{c.snippet}</mark><i /><i className="short" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="demo-note">Illustrative demo with fictional sample documents. The real application is a Windows desktop client connected to a private server.</p>
    </div>
  );
}
