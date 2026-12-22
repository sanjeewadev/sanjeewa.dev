import Link from "next/link";
import { industries, getIndustryTemplates } from "@/data/industries";
import { BrowserBar, WebsitePreview } from "@/components/templates/WebsitePreview";
import "@/styles/industries.css";
import "@/styles/templates.css";
import "@/styles/industry-directory.css";

const title = "Website Solutions by Industry | Sanjeewa.dev";
const description = "Explore professional website design and development for landscaping businesses, makeup artists and dental practices. View live website concepts and discover a solution tailored to your business.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/industries" },
  openGraph: {
    title,
    description,
    url: "/industries",
    type: "website",
    images: [{ url: "/assets/hero/premium-website-design-for-creative-studios.webp", alt: "Professional website design by Sanjeewa.dev" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/hero/premium-website-design-for-creative-studios.webp"],
  },
};

function DentalIllustration() {
  return (
    <div className="directory-dental-art">
      <svg viewBox="0 0 160 132" fill="none" aria-hidden="true">
        <rect x="9" y="9" width="142" height="114" rx="15" stroke="currentColor" strokeOpacity=".18" />
        <circle cx="80" cy="66" r="45" stroke="currentColor" strokeOpacity=".22" strokeDasharray="3 5" />
        <path d="M80 34C63 20 44 32 44 51c0 13 8 22 13 39 4 14 9 19 15 15 5-3 4-23 8-23s3 20 8 23c6 4 11-1 15-15 5-17 13-26 13-39 0-19-19-31-36-17Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M70 41c7 4 13 4 20 0M126 22v16m-8-8h16M28 89v12m-6-6h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <span>Patient-first website design</span>
    </div>
  );
}

function IndustryCard({ industry, index }) {
  const examples = getIndustryTemplates(industry.slug);
  const example = examples[0];
  const count = examples.length;
  return (
    <article className={`directory-card directory-card--${industry.tone || "neutral"}`}>
      <Link className="directory-card-link" href={`/industries/${industry.slug}`} aria-labelledby={`industry-name-${industry.slug}`}>
        <div className="directory-card-visual" aria-hidden="true">
          <div className="directory-visual-top">
            <span>INDUSTRY / {String(index + 1).padStart(2, "0")}</span>
            <span className="directory-visual-arrow">↗</span>
          </div>
          {example ? (
            <div className="directory-browser templates-hero-mockup">
              <BrowserBar url={example.liveUrl} />
              <div className="template-preview-window"><WebsitePreview project={example} /></div>
            </div>
          ) : industry.slug === "dental" ? <DentalIllustration /> : (
            <div className="directory-dental-art"><span>{industry.name}</span></div>
          )}
          <div className="directory-visual-bottom">
            <span>{example ? example.name : "Custom website design"}</span>
            <span>{example ? "Illustrative preview" : "Industry illustration"}</span>
          </div>
        </div>
        <div className="directory-card-body">
          <p className="directory-card-status">{count ? `${count} live website ${count === 1 ? "concept" : "concepts"}` : "Custom website development"}</p>
          <h3 id={`industry-name-${industry.slug}`}>{industry.name}</h3>
          <p className="directory-card-description">{industry.summary}</p>
          <p className="directory-audience">{industry.audience}</p>
          <ul className="directory-capabilities">
            {industry.capabilities.slice(0, 3).map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
          <span className="directory-card-action">Explore {industry.shortName} Solutions <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
    </article>
  );
}

export default function IndustriesPage() {
  return (
    <main className="industry-page directory-page">
      <header className="container directory-hero">
        <nav className="directory-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Industries</span>
        </nav>
        <div className="directory-hero-panel">
          <div className="directory-hero-copy">
            <p className="directory-kicker">WEBSITE SOLUTIONS BY INDUSTRY</p>
            <h1>Different businesses. <span className="editorial-accent">Different needs.</span></h1>
            <p>Professional websites built around the way your business works. Explore a relevant industry, see what your website could offer, and choose a direction that feels right for you.</p>
            <div className="directory-hero-actions">
              <a href="#industry-list" className="btn-brand">Explore Industries <span aria-hidden="true">↓</span></a>
              <Link href="/contact" className="directory-outline">Discuss Your Website <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="directory-hero-index">
            <p>FIND YOUR INDUSTRY</p>
            {industries.map((industry, index) => (
              <Link href={`/industries/${industry.slug}`} key={industry.slug}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <strong>{industry.name}</strong><span aria-hidden="true">↗</span>
              </Link>
            ))}
            <span className="directory-index-note">Other businesses are welcome, too.</span>
          </div>
        </div>
      </header>

      <section id="industry-list" className="container directory-section" aria-labelledby="industry-list-title">
        <div className="directory-heading">
          <div>
            <p className="industry-kicker">01 // FIND YOUR FIT</p>
            <h2 id="industry-list-title">Choose your <span className="editorial-accent">industry.</span></h2>
          </div>
          <p>Explore the features, design possibilities and available live concepts for your type of business. Each website is developed around your own brand and goals.</p>
        </div>
        <div className="directory-grid">
          {industries.map((industry, index) => <IndustryCard key={industry.slug} industry={industry} index={index} />)}
        </div>
        <p className="directory-disclaimer">Live concepts are independently developed examples, not client projects. Dentistry is available as a custom website service; a live concept will be added when it is ready.</p>
      </section>

      <section className="directory-approach" aria-labelledby="directory-approach-title">
        <div className="container directory-section">
          <div className="directory-heading">
            <div>
              <p className="industry-kicker">02 // YOUR WEBSITE, YOUR WAY</p>
              <h2 id="directory-approach-title">A direction, <span className="editorial-accent">not a limitation.</span></h2>
            </div>
            <p>You do not have to choose an existing design. The right approach depends on what your business needs, and we agree on the scope together.</p>
          </div>
          <div className="directory-approach-grid">
            <article>
              <span className="directory-approach-number" aria-hidden="true">01 /</span>
              <h3>Adapt a website concept</h3>
              <p>Start with a direction you like. Tailor the branding, pages, content and functionality to your business.</p>
              <a href="#industry-list" className="directory-text-link">Explore the industries <span aria-hidden="true">↑</span></a>
            </article>
            <article>
              <span className="directory-approach-number" aria-hidden="true">02 /</span>
              <h3>Build something completely custom</h3>
              <p>Start from your goals and requirements, with a design and functionality developed specifically for your business.</p>
              <Link href="/contact" className="directory-text-link">Discuss a custom website <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
          <div className="directory-support">
            <p>Need to manage your own content or keep your website healthy after launch?</p>
            <div><Link href="/website-management" className="directory-text-link">Website Management ↗</Link><Link href="/contact?service=maintenance#contactForm" className="directory-text-link">Ask About Website Maintenance ↗</Link></div>
          </div>
        </div>
      </section>

      <section className="container directory-final" aria-labelledby="directory-final-title">
        <div className="directory-final-panel">
          <div>
            <p className="industry-kicker">LET&apos;S TALK ABOUT YOUR BUSINESS</p>
            <h2 id="directory-final-title">Don&apos;t see your industry? <span className="editorial-accent">You&apos;re still welcome.</span></h2>
            <p>I also design and develop websites for other service businesses, creative professionals and growing brands. Tell me what you need and we can explore the right approach.</p>
          </div>
          <Link href="/contact" className="btn-brand">Discuss Your Website <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
