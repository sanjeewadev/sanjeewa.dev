import Link from "next/link";
import "@/styles/templates.css";
import { templates } from "@/data/templates";
import { BrowserBar, WebsitePreview } from "@/components/templates/WebsitePreview";
import TemplateCollection from "@/components/templates/TemplateCollection";

export const metadata = {
  title: "Website Templates | Sanjeewa.dev",
  description:
    "Explore responsive website templates with live demos for service businesses and creative professionals, customised around your brand and project needs.",
  alternates: { canonical: "/templates" },
  openGraph: {
    title: "Website Templates | Sanjeewa.dev",
    description:
      "A growing collection of polished live website concepts designed and developed by Sanjeewa.",
    url: "/templates",
    type: "website",
    images: [
      {
        url: "/assets/hero/premium-website-design-for-creative-studios.webp",
        alt: "Website templates by Sanjeewa.dev",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Templates | Sanjeewa.dev",
    description:
      "A growing collection of polished live website concepts designed and developed by Sanjeewa.",
    images: ["/assets/hero/premium-website-design-for-creative-studios.webp"],
  },
};

function TemplatesHeroArt() {
  return (
    <div className="templates-hero-art" aria-hidden="true" inert>
      {templates.slice(0, 2).reverse().map((project) => (
        <div className="templates-hero-mockup" key={project.id}>
          <BrowserBar url={project.liveUrl} />
          <div className="template-preview-window">
            <WebsitePreview project={project} loading="eager" />
          </div>
        </div>
      ))}
      <span className="templates-hero-art-caption">Selected live website concepts</span>
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <>
      <main className="templates-page">
        <header className="templates-hero">
          <div className="container templates-hero-grid">
            <div className="templates-hero-copy">
              <p className="section-kicker">THE WEBSITE TEMPLATE COLLECTION</p>
              <h1>
                A head start on your next{" "}
                <span className="editorial-accent">great website.</span>
              </h1>
              <p className="templates-hero-description">
                Explore professionally designed, working website concepts. Choose a
                direction you love, then make it your own with a design, content,
                and functionality tailored to your business.
              </p>
              <div className="templates-hero-actions">
                <a className="btn-brand" href="#templates-collection">
                  Explore Templates <span aria-hidden="true">↓</span>
                </a>
                <Link className="templates-hero-secondary" href="/contact">
                  Discuss Your Website <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="templates-hero-note">
                <span>Live demos</span>
                <span>Responsive builds</span>
                <span>Customisable design</span>
              </div>
            </div>
            <TemplatesHeroArt />
          </div>
        </header>

        <section className="templates-gallery" id="templates-collection" aria-labelledby="templates-gallery-title">
          <div className="container">
            <div className="templates-gallery-heading">
              <div>
                <p className="section-kicker">01 // THE COLLECTION</p>
                <h2 id="templates-gallery-title">
                  See the website.
                  <br />
                  <span className="editorial-accent">Then imagine your version.</span>
                </h2>
              </div>
              <p>
                Explore these self-initiated, working website concepts by industry. Each is a starting point, not a finished client project, and can be tailored around your own brand, content, and requirements.
              </p>
            </div>

            <TemplateCollection />
          </div>
        </section>

        <section className="container templates-adapt" aria-labelledby="adapt-title">
          <div className="templates-adapt-heading">
            <p className="section-kicker text-dark-muted">02 // THE PROCESS</p>
            <h2 id="adapt-title">
              From a starting point to{" "}
              <span className="editorial-accent">a website of your own.</span>
            </h2>
            <p>Choose a direction you like. I take care of the design and development needed to make it work for your business.</p>
          </div>

          <ol className="templates-adapt-list">
            {[
              ["01", "Choose a direction", "Explore the live demos and choose a design that feels right for your business."],
              ["02", "Make it your brand", "Adapt the colours, typography, imagery, content and services to reflect your own identity."],
              ["03", "Build what you need", "Shape the pages, forms, CMS, bookings and integrations around the agreed project scope."],
              ["04", "Launch with confidence", "Test the finished site and configure your domain, hosting and production setup."],
            ].map(([number, title, copy]) => (
              <li key={number}>
                <span className="templates-step-number" aria-hidden="true">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="templates-benefits" aria-labelledby="templates-benefits-title">
          <div className="container">
            <div className="templates-benefits-heading">
              <div>
                <p className="section-kicker text-dark-muted">03 // WHY START HERE</p>
                <h2 id="templates-benefits-title">A clearer way to <span className="editorial-accent">build.</span></h2>
              </div>
              <p>Start with something you can actually explore, without giving up the flexibility of a website shaped around your business.</p>
            </div>
            <div className="templates-benefits-grid">
              {[
                ["01", "See before you start", "Explore a working design before committing to a visual direction."],
                ["02", "Less time starting over", "A clear foundation can reduce early design decisions and rework."],
                ["03", "Still made for you", "Your branding, pages and functionality are adapted to the agreed scope."],
              ].map(([number, title, copy]) => (
                <article key={number}>
                  <span className="templates-benefit-number" aria-hidden="true">{number} /</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container templates-cta" aria-labelledby="templates-cta-title">
          <div className="templates-cta-panel">
            <div>
              <p className="section-kicker">YOUR NEXT WEBSITE</p>
              <h2 id="templates-cta-title">
                Found a direction you like?{" "}
                <span className="editorial-accent">Let&apos;s make it yours.</span>
              </h2>
            </div>
            <div className="templates-cta-aside">
              <p>Share the template you like and a little about your business. We can discuss the right design, features and project scope together.</p>
              <Link className="btn-brand" href="/contact">
                Tell Me About Your Website <span aria-hidden="true">↗</span>
              </Link>
              <a className="templates-cta-back" href="#templates-collection">
                Explore the collection again <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
