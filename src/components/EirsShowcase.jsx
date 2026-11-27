import { useRef } from "react";
import Icon from "./Icons.jsx";

const ALT =
  "EIRS Evidence AI desktop application: a document library on the left, an evidence chat answering a question with a confidence score and cited pages, and an evidence viewer showing the highlighted source passages on page 7 of a PDF.";

export default function EirsShowcase() {
  const dlg = useRef(null);
  const open = () => (dlg.current?.showModal ? dlg.current.showModal() : dlg.current?.setAttribute("open", ""));
  const close = () => dlg.current?.close();

  return (
    <figure className="showcase">
      <button type="button" className="shot" onClick={open} aria-label="Enlarge the EIRS Evidence AI screenshot">
        <picture>
          <source srcSet="/img/eirs-evidence-ai.webp" type="image/webp" />
          <img src="/img/eirs-evidence-ai.jpg" alt={ALT} width="1536" height="1024" loading="lazy" decoding="async" />
        </picture>
        <span className="zoom" aria-hidden="true">Click to enlarge</span>
      </button>
      <dialog ref={dlg} className="lightbox" aria-label="EIRS Evidence AI screenshot" onClick={(e) => e.target === dlg.current && close()}>
        <button type="button" className="icon-btn lb-close" onClick={close} aria-label="Close">
          <Icon name="close" size={22} />
        </button>
        <picture>
          <source srcSet="/img/eirs-evidence-ai.webp" type="image/webp" />
          <img src="/img/eirs-evidence-ai.jpg" alt={ALT} width="1536" height="1024" />
        </picture>
      </dialog>
    </figure>
  );
}
