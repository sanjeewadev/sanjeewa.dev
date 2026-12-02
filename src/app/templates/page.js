import Link from "next/link";
import "@/styles/templates.css";
import ScrollReveal from "@/components/ScrollReveal";
import { templates } from "@/data/templates";
import { BrowserBar, WebsitePreview } from "@/components/templates/WebsitePreview";
import TemplateCollection from "@/components/templates/TemplateCollection";

export const metadata = {
  title: "Website Templates | Sanjeewa.dev",
  description:
    "Explore polished live website concepts for service businesses and creative professionals, ready to adapt around a real brand and project scope.",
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
            <p className="section-kicker text-dark-muted">HOW IT WORKS</p>
            <h2 id="adapt-title">
              Start with the direction.
              <br />
              Make the final site yours.
            </h2>
          </div>

          <div className="templates-adapt-list">
            {[
              ["01", "Choose the visual direction", "Pick the template whose tone, layout, and level of polish feels closest to the business you want to build."],
              ["02", "Replace the demo identity", "Brand colors, typography, imagery, copy, services, and calls to action are adapted around the real business."],
              ["03", "Shape the functionality", "Pages, CMS editing, forms, portfolios, booking flows, payments, and other features are adjusted to the actual scope."],
              ["04", "Launch on the real setup", "The finished website is configured for the client’s own domain, hosting, analytics, integrations, and production content."],
            ].map(([number, title, copy]) => (
              <article className="scroll-fade-up" key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container templates-cta scroll-fade-up">
          <div>
            <p className="section-kicker">LIKE ONE OF THESE DIRECTIONS?</p>
            <h2>
              Let&apos;s adapt it around{" "}
              <span className="editorial-accent">your business.</span>
            </h2>
          </div>
          <div>
            <p>
              Send me the template you like and a short note about what your website needs.
              The final build can be simplified, expanded, or restyled around your business.
            </p>
            <Link className="btn-brand" href="/contact">
              Tell Me About Your Website
            </Link>
          </div>
        </section>
      </main>
      <ScrollReveal />
    </>
  );
}
