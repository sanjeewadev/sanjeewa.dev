"use client";

import { useState } from "react";
import Link from "next/link";
import { templates } from "@/data/templates";
import { BrowserBar, WebsitePreview } from "./WebsitePreview";

function TemplateCard({ project, number }) {
  return (
    <article className="template-card">
      <a
        className={`template-showcase template-showcase--${project.tone || "neutral"}`}
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name} live demo in a new tab`}
      >
        <div className="template-showcase-label" aria-hidden="true">
          <span>Website concept / {String(number).padStart(2, "0")}</span>
          <span>Live demo ↗</span>
        </div>
        <div className="template-preview">
          <BrowserBar url={project.liveUrl} />
          <div className="template-preview-window" aria-hidden="true">
            <WebsitePreview project={project} />
          </div>
        </div>
        <div className="template-showcase-caption" aria-hidden="true">
          <span>{project.name}</span>
          <span>Explore the website ↗</span>
        </div>
      </a>
      <div className="template-card-body">
        <div className="template-card-title">
          <div>
            <p>{project.category}</p>
            <h3>{project.name}</h3>
          </div>
          <span aria-hidden="true">{String(number).padStart(2, "0")}</span>
        </div>
        <p className="template-description">{project.description}</p>
        <p className="template-best-for"><strong>Best for:</strong> {project.bestFor}</p>
        <ul className="template-tags" aria-label={`${project.name} capabilities`}>
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="template-card-actions">
          <a className="template-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} live demo in a new tab`}>
            View Live Demo <span aria-hidden="true">↗</span>
          </a>
          <Link className="template-use-link" href={{ pathname: "/contact", query: { template: project.id }, hash: "contactForm" }} aria-label={`Use the ${project.name} style for your website`}>
            Use This Style <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function TemplateCollection() {
  const [industry, setIndustry] = useState(null);
  const industries = [...new Set(templates.map((project) => project.industry))];
  const visible = industry === null ? templates : templates.filter((project) => project.industry === industry);

  return (
    <>
      <div className="templates-collection-toolbar">
        <p aria-live="polite">
          <span className="templates-collection-dot" aria-hidden="true" />
          {visible.length} {visible.length === 1 ? "live concept" : "live concepts"}
        </p>
        {templates.length >= 4 && industries.length > 1 ? (
          <div className="templates-filters" role="group" aria-label="Filter website templates by industry">
            <button type="button" aria-pressed={industry === null} onClick={() => setIndustry(null)}>All</button>
            {industries.map((item) => (
              <button key={item} type="button" aria-pressed={industry === item} onClick={() => setIndustry(item)}>{item}</button>
            ))}
          </div>
        ) : (
          <span className="templates-collection-note">A growing collection</span>
        )}
      </div>
      <div className="templates-grid">
        {visible.map((project) => (
          <TemplateCard key={project.id} project={project} number={templates.indexOf(project) + 1} />
        ))}
      </div>
    </>
  );
}
