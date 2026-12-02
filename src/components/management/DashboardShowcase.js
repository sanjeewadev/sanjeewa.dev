"use client";

import { useState } from "react";

const original = { title: "Outdoor spaces, thoughtfully built.", description: "Design, build and care for exceptional outdoor spaces." };
const panels = [
  ["pages", "Pages"],
  ["services", "Services"],
  ["projects", "Portfolio"],
  ["media", "Media"],
  ["seo", "SEO"],
];
const sampleContent = {
  services: [["Landscape design", "Published"], ["Pool care", "Published"], ["Outdoor lighting", "Draft"]],
  projects: [["Courtyard garden", "Published"], ["Modern outdoor living", "Published"], ["Garden renovation", "Draft"]],
  media: [["Garden project photograph", "Image"], ["Outdoor living photograph", "Image"], ["Company logo", "Brand asset"]],
  seo: [["Homepage title", "Editable"], ["Search description", "Editable"], ["Social sharing image", "Editable"]],
};

export default function DashboardShowcase() {
  const [panel, setPanel] = useState("pages");
  const [draft, setDraft] = useState(original);
  const [preview, setPreview] = useState(original);
  const [notice, setNotice] = useState("");
  const changed = draft.title !== preview.title || draft.description !== preview.description;

  function reset() {
    setDraft(original);
    setPreview(original);
    setPanel("pages");
    setNotice("Example reset.");
  }

  return (
    <div className="management-demo">
      <div className="management-demo-bar">
        <div><span className="management-demo-dot" aria-hidden="true" /> <strong>Website dashboard</strong><span className="management-demo-label">Interactive example</span></div>
        <button type="button" onClick={reset}>Reset example</button>
      </div>
      <div className="management-demo-grid">
        <nav className="management-demo-sidebar" aria-label="Example dashboard sections">
          <span>CONTENT</span>
          {panels.map(([id, name]) => <button key={id} type="button" aria-pressed={panel === id} onClick={() => { setPanel(id); setNotice(""); }}>{name}</button>)}
        </nav>
        <div className="management-demo-editor">
          {panel === "pages" ? (
            <>
              <p className="management-demo-eyebrow">PAGES / HOME</p>
              <h3>Edit your homepage</h3>
              <p>Try changing the sample text, then update the example preview.</p>
              <label htmlFor="sample-title">Homepage headline</label>
              <input id="sample-title" maxLength={90} value={draft.title} onChange={(event) => { setDraft({ ...draft, title: event.target.value }); setNotice(""); }} />
              <label htmlFor="sample-description">Short description</label>
              <textarea id="sample-description" rows={3} maxLength={180} value={draft.description} onChange={(event) => { setDraft({ ...draft, description: event.target.value }); setNotice(""); }} />
              <button className="management-demo-save" type="button" disabled={!changed || !draft.title.trim() || !draft.description.trim()} onClick={() => { setPreview({ ...draft }); setNotice("Example preview updated."); }}>Update preview</button>
            </>
          ) : (
            <>
              <p className="management-demo-eyebrow">EXAMPLE COLLECTION</p>
              <h3>{panels.find(([id]) => id === panel)?.[1]}</h3>
              <p>Illustrative content entries. Actual collections are tailored to your project.</p>
              <ul className="management-demo-entries">{sampleContent[panel].map(([name, status]) => <li key={name}><strong>{name}</strong><span>{status}</span></li>)}</ul>
            </>
          )}
          <p className="management-demo-notice" role="status">{notice}</p>
        </div>
        <div className="management-demo-preview">
          <p className="management-demo-eyebrow">SAMPLE WEBSITE PREVIEW</p>
          <div className="management-sample-site">
            <p>TERRAIN / OUTDOOR LIVING</p>
            <h3>{preview.title}</h3>
            <p>{preview.description}</p>
            <span>Request an estimate ↗</span>
          </div>
          <p>Changes affect this example only.</p>
        </div>
      </div>
      <p className="management-demo-footer">This is an illustrative, browser-only demo of a content editing workflow, not a live Payload admin panel. No accounts, data storage or public website changes are involved.</p>
    </div>
  );
}
