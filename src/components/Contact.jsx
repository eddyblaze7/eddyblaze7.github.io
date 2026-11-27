import { useEffect, useRef, useState } from "react";
import Icon from "./Icons.jsx";
import { INTERESTS } from "../data/content.js";
import { SITE } from "../config.js";

const EMPTY = { name: "", email: "", org: "", phone: "", interest: "", message: "", website: "" };
const KEY = "edd-enquiry-draft";
const load = () => { try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { ...EMPTY }; } };
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage unavailable */ } };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address, like name@company.com.";
  if (!v.interest) e.interest = "Please choose an area of interest.";
  if (v.message.trim().length < 20) e.message = "Please describe what you need in at least a sentence or two.";
  return e;
}

function compose(v) {
  return [
    `Enquiry for ${SITE.company}`,
    ``,
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    v.org.trim() ? `Organisation: ${v.org.trim()}` : null,
    v.phone.trim() ? `Phone: ${v.phone.trim()}` : null,
    `Interest: ${v.interest}`,
    ``,
    v.message.trim(),
  ].filter((x) => x !== null).join("\n");
}

export default function Contact({ request }) {
  const [v, setV] = useState(load);
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed | ready
  const refs = { name: useRef(null), email: useRef(null), interest: useRef(null), message: useRef(null) };
  const hasEndpoint = Boolean(SITE.formEndpoint);

  useEffect(() => { save(v); }, [v]);

  useEffect(() => {
    if (!request) return;
    setV((cur) => ({
      ...cur,
      interest: request.interest || cur.interest,
      message: cur.message.trim() ? cur.message : request.note || cur.message,
    }));
    setState("idle");
    const target = !v.name ? refs.name : !v.email ? refs.email : refs.message;
    setTimeout(() => target.current?.focus({ preventScroll: true }), 450);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };

  const submit = async (e) => {
    e.preventDefault();
    if (v.website) return; // honeypot: bots fill hidden fields
    const found = validate(v);
    setErr(found);
    const first = Object.keys(found)[0];
    if (first) { refs[first].current?.focus(); return; }
    if (!hasEndpoint) { setState("ready"); return; }
    setState("sending");
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name.trim(), email: v.email.trim(), organisation: v.org.trim(), phone: v.phone.trim(),
          interest: v.interest, message: v.message.trim(), _subject: `Website enquiry: ${v.interest}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      setV({ ...EMPTY });
    } catch {
      setState("failed"); // entered data is kept
    }
  };

  const body = compose(v);
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(body)}`;
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent(`Website enquiry: ${v.interest || "General"}`)}&body=${encodeURIComponent(body)}`;

  const field = (k, label, input, opt) => (
    <div className={`fld${err[k] ? " bad" : ""}`}>
      <label htmlFor={`f-${k}`}>{label}{opt ? <span className="opt"> (optional)</span> : <span aria-hidden="true"> *</span>}</label>
      {input}
      {err[k] && <p className="ferr" id={`e-${k}`}>{err[k]}</p>}
    </div>
  );
  const a = (k) => ({ id: `f-${k}`, name: k, value: v[k], onChange: set(k), "aria-invalid": err[k] ? true : undefined, "aria-describedby": err[k] ? `e-${k}` : undefined });

  return (
    <section id="contact" className="band contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Let's discuss your business needs.</h2>
          <p className="lede">Tell us what you are trying to improve, how your team handles it today, and what you would like the result to look like. For agency enquiries, tell us which tools or reporting workflows you want to connect.</p>
          <ul className="channels">
            <li><a href={`mailto:${SITE.email}`}><Icon name="mail" /> <span><b>Email</b>{SITE.email}</span></a></li>
            <li><a href={`tel:${SITE.phoneE164}`}><Icon name="phone" /> <span><b>Call</b>{SITE.phoneDisplay}</span></a></li>
            <li><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener"><Icon name="whatsapp" /> <span><b>WhatsApp</b>Message {SITE.company}</span></a></li>
            <li><a href={SITE.links.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" /> <span><b>LinkedIn</b>{SITE.founder}</span></a></li>
          </ul>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          <div className="two">
            {field("name", "Your name", <input ref={refs.name} autoComplete="name" required {...a("name")} />)}
            {field("email", "Email", <input ref={refs.email} type="email" autoComplete="email" required {...a("email")} />)}
          </div>
          <div className="two">
            {field("org", "Organisation", <input autoComplete="organization" {...a("org")} />, true)}
            {field("phone", "Phone or WhatsApp", <input type="tel" autoComplete="tel" {...a("phone")} />, true)}
          </div>
          {field("interest", "Area of interest", (
            <select ref={refs.interest} required {...a("interest")}>
              <option value="">Choose one</option>
              {INTERESTS.map((x) => <option key={x}>{x}</option>)}
            </select>
          ))}
          {field("message", "What do you need?", <textarea ref={refs.message} rows={5} required placeholder="The process today, what slows it down, and the result you want." {...a("message")} />)}
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-website">Website</label>
            <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
          </div>

          <div className="form-acts">
            <button type="submit" className="btn pri" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : hasEndpoint ? "Send enquiry" : "Prepare my enquiry"}
            </button>
            <p className="privacy">We only use these details to reply to your enquiry.</p>
          </div>

          <div aria-live="polite" className="status">
            {state === "sent" && <p className="ok"><Icon name="check" size={18} /> Thank you. Your enquiry has been sent and we will reply by email.</p>}
            {state === "failed" && (
              <div className="bad-box">
                <p>Your enquiry could not be sent. Your details are still here, so you can try again, or send them directly:</p>
                <p className="row"><a className="btn sm" href={wa} target="_blank" rel="noopener">Send on WhatsApp</a><a className="btn sm ghost" href={mail}>Send by email</a></p>
              </div>
            )}
            {state === "ready" && (
              <div className="ready">
                <p>Your enquiry is ready. Choose how to send it:</p>
                <p className="row">
                  <a className="btn pri sm" href={wa} target="_blank" rel="noopener"><Icon name="whatsapp" size={18} /> Send on WhatsApp</a>
                  <a className="btn sm" href={mail}><Icon name="mail" size={18} /> Send by email</a>
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
