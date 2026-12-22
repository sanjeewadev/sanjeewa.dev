import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, findIndustry, getIndustryTemplates } from "@/data/industries";
import { BrowserBar, WebsitePreview } from "@/components/templates/WebsitePreview";
import "@/styles/industries.css";
import "@/styles/templates.css";
import "@/styles/industry-detail.css";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = findIndustry(slug);
  if (!industry) notFound();
  const title = `${industry.name} Website Design & Development | Sanjeewa.dev`;
  const url = `/industries/${industry.slug}`;
  const image = "/assets/hero/premium-website-design-for-creative-studios.webp";
  return {
    title,
    description: industry.heroCopy,
    alternates: { canonical: url },
    openGraph: { title, description: industry.heroCopy, url, type: "website", images: [{ url: image, alt: "Professional website design by Sanjeewa.dev" }] },
    twitter: { card: "summary_large_image", title, description: industry.heroCopy, images: [image] },
  };
}

function inquiryLink(industry, example) {
  return { pathname: "/contact", query: { industry: industry.slug, ...(example ? { template: example.id } : {}) }, hash: "contactForm" };
}

function HeroVisual({ industry, example }) {
  return (
    <div className="detail-hero-art" aria-hidden="true">
      <div className="detail-art-top"><span>DESIGNED FOR YOUR INDUSTRY</span><span>↗</span></div>
      {example ? (
        <div className="detail-browser templates-hero-mockup">
          <BrowserBar url={example.liveUrl} />
          <div className="template-preview-window"><WebsitePreview project={example} loading="eager" /></div>
        </div>
      ) : (
        <div className="detail-clinical-art">
          <svg viewBox="0 0 160 132" fill="none">
            <rect x="9" y="9" width="142" height="114" rx="15" stroke="currentColor" strokeOpacity=".2" />
            <circle cx="80" cy="66" r="45" stroke="currentColor" strokeOpacity=".28" strokeDasharray="3 5" />
            <path d="M80 34C63 20 44 32 44 51c0 13 8 22 13 39 4 14 9 19 15 15 5-3 4-23 8-23s3 20 8 23c6 4 11-1 15-15 5-17 13-26 13-39 0-19-19-31-36-17Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M70 41c7 4 13 4 20 0M126 22v16m-8-8h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <p>Patient-first website design</p>
        </div>
      )}
      <div className="detail-art-caption"><strong>{example ? example.name : "Custom website development"}</strong><span>{example ? "Illustrative website preview" : "Industry illustration"}</span></div>
      <div className="detail-art-labels">{industry.visualLabels.map((label) => <span key={label}>{label}</span>)}</div>
    </div>
  );
}

function SectionHeading({ kicker, id, title, accent, copy }) {
  return (
    <div className="detail-heading">
      <div><p className="industry-kicker">{kicker}</p><h2 id={id}>{title} {accent && <span className="editorial-accent">{accent}</span>}</h2></div>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function ExampleCard({ industry, example, number }) {
  return (
    <article className="detail-example">
      <a className={`template-showcase template-showcase--${example.tone || "neutral"}`} href={example.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${example.name} live demo in a new tab`}>
        <div className="template-showcase-label" aria-hidden="true"><span>Website concept / {String(number).padStart(2, "0")}</span><span>Live demo ↗</span></div>
        <div className="template-preview">
          <BrowserBar url={example.liveUrl} />
          <div className="template-preview-window" aria-hidden="true"><WebsitePreview project={example} /></div>
        </div>
        <div className="template-showcase-caption" aria-hidden="true"><span>{example.name}</span><span>Illustrative preview</span></div>
      </a>
      <div className="detail-example-copy">
        <p className="industry-kicker">INDEPENDENT WEBSITE CONCEPT</p>
        <h3>{example.name}</h3>
        <p>{example.description}</p>
        <p className="detail-example-best"><strong>Best for:</strong> {example.bestFor}</p>
        <ul className="detail-tags" aria-label="Concept capabilities">{example.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <div className="detail-actions">
          <a className="btn-brand" href={example.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${example.name} live demo in a new tab`}>View Live Demo <span aria-hidden="true">↗</span></a>
          <Link href={inquiryLink(industry, example)} className="detail-outline">Use This Direction <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const industry = findIndustry(slug);
  if (!industry) notFound();
  const examples = getIndustryTemplates(slug);
  const otherIndustries = industries.filter((item) => item.slug !== slug);

  return (
    <main className={`industry-page detail-page detail-page--${industry.tone || "neutral"}`}>
      <header className="container detail-hero">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/industries">Industries</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{industry.shortName}</span>
        </nav>
        <div className="detail-hero-panel">
          <div className="detail-hero-copy">
            <p className="industry-kicker">WEBSITE SOLUTIONS / {industry.name}</p>
            <h1>{industry.heroLead} <span className="editorial-accent">{industry.heroAccent}</span></h1>
            <p>{industry.heroCopy}</p>
            <div className="detail-actions">
              <Link href={inquiryLink(industry)} className="btn-brand">Discuss Your Website <span aria-hidden="true">↗</span></Link>
              <a href={examples.length ? "#industry-examples" : "#industry-features"} className="detail-outline">{examples.length ? "Explore Website Concepts" : "Explore Website Features"} <span aria-hidden="true">↓</span></a>
            </div>
            <p className="detail-hero-note">Custom design · Responsive development · Ongoing care available</p>
          </div>
          <HeroVisual industry={industry} example={examples[0]} />
        </div>
      </header>

      <section className="container detail-section" aria-labelledby="industry-needs">
        <SectionHeading kicker="01 // YOUR BUSINESS GOALS" id="industry-needs" title="A website with" accent="a clear purpose." copy={industry.goal} />
        <div className="detail-needs-grid">
          {industry.needs.map((need, index) => (
            <article key={need.title}><span className="detail-number" aria-hidden="true">{String(index + 1).padStart(2, "0")} /</span><h3>{need.title}</h3><p>{need.copy}</p></article>
          ))}
        </div>
      </section>

      <section id="industry-features" className="detail-features" aria-labelledby="industry-features-title">
        <div className="container detail-section">
          <SectionHeading kicker="02 // WEBSITE CAPABILITIES" id="industry-features-title" title="Built around" accent="what you need." copy="These are possible capabilities, not a fixed package. We agree on the pages and functionality that make sense for your business." />
          <div className="detail-feature-grid">
            {industry.features.map(([title, copy]) => (
              <article key={title}><span aria-hidden="true" className="detail-feature-mark">✓</span><div><h3>{title}</h3><p>{copy}</p></div></article>
            ))}
          </div>
          {industry.privacyNote && <p className="detail-privacy-note">{industry.privacyNote}</p>}
        </div>
      </section>

      {examples.length > 0 && (
        <section id="industry-examples" className="detail-examples" aria-labelledby="industry-examples-title">
          <div className="container detail-section">
            <SectionHeading kicker="03 // EXPLORE THE POSSIBILITIES" id="industry-examples-title" title="See a website." accent="Imagine your version." copy="These independently developed concepts are working websites, not client projects. Explore the live site and use it as inspiration for your own." />
            <div className="detail-example-list">{examples.map((example, index) => <ExampleCard key={example.id} industry={industry} example={example} number={index + 1} />)}</div>
          </div>
        </section>
      )}

      <section className="container detail-section" aria-labelledby="industry-management-title">
        <div className="detail-management">
          <div>
            <p className="industry-kicker">CONTENT MANAGEMENT</p>
            <h2 id="industry-management-title">Keep your content <span className="editorial-accent">in your hands.</span></h2>
            <p>When your project needs a content management system, I can build a dashboard around the things you need to update. No coding required for the agreed editing features.</p>
            <Link href="/website-management" className="detail-outline">Explore Website Management <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="detail-management-list">
            <p>EXAMPLES OF WHAT YOU CAN MANAGE</p>
            {industry.manage.map((item) => <div key={item}><span aria-hidden="true">✓</span>{item}</div>)}
            <small>Actual dashboard features depend on your project scope.</small>
          </div>
        </div>
      </section>

      <section className="container detail-custom" aria-labelledby="industry-custom-title">
        <div><p className="industry-kicker">YOUR WEBSITE, YOUR WAY</p><h2 id="industry-custom-title">A website that <span className="editorial-accent">belongs to you.</span></h2></div>
        <div><p>{industry.customCopy}</p><p>{examples.length ? "Adapt an existing visual direction or start completely from scratch. " : "Start with your practice’s needs, rather than a fixed template. "}Your design, content and features are agreed before development.</p><Link href={inquiryLink(industry)} className="industry-link">Discuss a custom website ↗</Link></div>
      </section>

      <section className="detail-process" aria-labelledby="industry-process-title">
        <div className="container detail-section">
          <SectionHeading kicker="HOW WE WORK TOGETHER" id="industry-process-title" title="A straightforward" accent="path to launch." copy="You do not need a technical brief. We work through your requirements together." />
          <ol className="detail-process-grid">
            {[
              ["Discovery", "Discuss your business, audience and website goals."],
              ["Direction & scope", "Agree on the design approach, features and investment."],
              ["Design & development", "Build the site and refine it with your feedback."],
              ["Launch & care", "Test, launch and discuss ongoing technical support."],
            ].map(([title, copy], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="container detail-section detail-final" aria-labelledby="industry-contact-title">
        <div className="detail-final-panel">
          <div><p className="industry-kicker">LET&apos;S TALK ABOUT YOUR BUSINESS</p><h2 id="industry-contact-title">Ready for a website <span className="editorial-accent">built around you?</span></h2><p>Tell me what you need. We can explore the best direction, features and scope for your business.</p></div>
          <div className="detail-actions"><Link href={inquiryLink(industry)} className="btn-brand">Discuss Your Website <span aria-hidden="true">↗</span></Link><Link href="/contact?service=development#contactForm" className="detail-outline">Ask About Website Pricing <span aria-hidden="true">→</span></Link></div>
        </div>
        <nav className="detail-other-industries" aria-label="Explore other industries">
          <Link href="/industries" className="industry-link">← All industries</Link>
          <div>{otherIndustries.map((item) => <Link key={item.slug} href={`/industries/${item.slug}`} className="industry-link">{item.name} ↗</Link>)}</div>
        </nav>
      </section>
    </main>
  );
}
