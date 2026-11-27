import { useState } from "react";
import Icon from "./Icons.jsx";
import { EXPERTISE } from "../data/content.js";
import { SITE } from "../config.js";

export default function About() {
  const [open, setOpen] = useState(0);
  return (
    <section id="about" className="band alt">
      <div className="wrap about">
        <figure className="portrait">
          <picture>
            <source srcSet="/img/edmund-amarh.webp" type="image/webp" />
            <img src="/img/edmund-amarh.jpg" alt="Portrait of Edmund Amarh in a dark suit and tie" width="720" height="845" loading="lazy" />
          </picture>
          <figcaption>
            <b>{SITE.founder}</b>
            <span>{SITE.founderTitle}</span>
            <span>{SITE.company}</span>
            <a href={SITE.links.linkedin} rel="noopener" target="_blank"><Icon name="linkedin" size={18} /> LinkedIn</a>
          </figcaption>
        </figure>
        <div>
          <h2>Meet Edmund Amarh</h2>
          <p className="lede">I'm Edmund Amarh, the founder and technology consultant behind Edd Innovation Solutions. My work brings together Python software development, business process automation and AI engineering.</p>
          <p>I build desktop tools, connect systems and develop private AI applications that help teams find information in their own documents. I also teach programming through practical projects and help teams define, test and adopt the tools they need.</p>
          <h3 className="sub">Expertise</h3>
          <div className="acc">
            {EXPERTISE.map((e, n) => (
              <div key={e.cap} className={`acc-item${open === n ? " open" : ""}`}>
                <h4>
                  <button type="button" aria-expanded={open === n} aria-controls={`ex-${n}`} id={`exb-${n}`} onClick={() => setOpen(open === n ? -1 : n)}>
                    {e.cap}<span className="chev" aria-hidden="true" />
                  </button>
                </h4>
                <div id={`ex-${n}`} role="region" aria-labelledby={`exb-${n}`} hidden={open !== n}>
                  <p><b>Tools:</b> {e.tools}</p>
                  <p><b>Business use:</b> {e.use}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
