import { useState } from "react";

// A browser version of the contact tracker learners build in the PySide6 module.
const CODE = `def add_contact(self):
    name = self.name_input.text().strip()
    if not name:
        self.feedback.setText("Enter a contact name.")
        return
    if name.casefold() in (c.casefold() for c in self.contacts):
        self.feedback.setText("That contact is already listed.")
        return
    self.contacts.append(name)
    self.contact_list.addItem(name)
    self.name_input.clear()
    self.feedback.setText(f"Added {name}.")`;

export default function TrackerDemo() {
  const [name, setName] = useState("");
  const [list, setList] = useState(["Ama", "Kojo"]);
  const [msg, setMsg] = useState("Try adding \"ama\", a blank name, or a new one.");
  const [showCode, setShowCode] = useState(false);

  const add = (e) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) { setMsg("Enter a contact name."); return; }
    if (list.some((c) => c.toLowerCase() === n.toLowerCase())) { setMsg("That contact is already listed."); return; }
    setList((l) => [...l, n]); setName(""); setMsg(`Added ${n}.`);
  };
  const clear = () => { setList([]); setName(""); setMsg("All contacts cleared."); };

  return (
    <div className="tracker">
      <div className="win">
        <div className="win-bar"><span>Contact tracker</span><span aria-hidden="true">_ □ ×</span></div>
        <form className="win-body" onSubmit={add}>
          <label htmlFor="tk-name" className="sr">Contact name</label>
          <input id="tk-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Contact name" autoComplete="off" />
          <div className="row">
            <button type="submit" className="qt-btn">Add contact</button>
            <button type="button" className="qt-btn" onClick={clear}>Clear all</button>
          </div>
          <ul className="qt-list" aria-label="Contacts">{list.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="qt-count">Contacts: {list.length}</p>
          <p className="qt-msg" aria-live="polite">{msg}</p>
        </form>
      </div>
      <button type="button" className="btn ghost sm" aria-expanded={showCode} onClick={() => setShowCode((v) => !v)}>
        {showCode ? "Hide" : "Show"} the Python learners write
      </button>
      {showCode && <pre className="code"><code>{CODE}</code></pre>}
    </div>
  );
}
