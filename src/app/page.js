import "@/styles/home.css";
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { industries, getIndustryTemplates } from "@/data/industries";
import { BrowserBar, WebsitePreview } from "@/components/templates/WebsitePreview";
import "@/styles/templates.css";
import "@/styles/home-journey.css";
import FaqInteractions from "@/components/FaqInteractions";

export const metadata = {
  title: "Website Development & Ongoing Care | Sanjeewa.dev",
  description: "Professional websites, easy content management and ongoing technical care for service businesses, creative professionals and growing brands.",
  alternates: { canonical: "/" },
  openGraph: { title: "Website Development & Ongoing Care | Sanjeewa.dev", description: "Professional websites, easy content management and ongoing technical care for service businesses, creative professionals and growing brands.", url: "/", type: "website", images: [{ url: "/og-image.png", alt: "Sanjeewa - Premium Web Development and Custom Website Design" }] },
  twitter: { card: "summary_large_image", title: "Website Development & Ongoing Care | Sanjeewa.dev", description: "Professional websites, easy content management and ongoing technical care for service businesses, creative professionals and growing brands.", images: ["/og-image.png"] },
};

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://sanjeewa.dev/#person",
      "name": "Sanjeewa Vipula Kumara",
      "jobTitle": "Freelance Web Developer",
      "url": "https://sanjeewa.dev",
      "alumniOf": {
         "@type": "CollegeOrUniversity",
         "name": "Cardiff Metropolitan University"
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://sanjeewa.dev/#service",
      "url": "https://sanjeewa.dev",
      "name": "Sanjeewa Dev",
      "description": "Professional custom website development and ongoing website care for service businesses, creative professionals, and growing brands",
      "priceRange": "$"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does a custom small business website cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Website projects start at $199 for a simple professional website, $299 for a business website with more flexibility, and $399 for a more custom build."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need SEO for my small business website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every website I build includes a strong technical SEO foundation, including fast performance and mobile optimization so search engines can understand the site properly. Ongoing SEO campaigns are separate from website maintenance."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need technical knowledge to work with a web developer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Clients can explain their business goals in normal language. I handle the technical decisions, explain important choices clearly, and keep the process straightforward without requiring a technical brief."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer monthly website maintenance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. I offer monthly website maintenance plans for websites I build and for existing websites after a quick technical review. Plans can include health checks, small content updates, bug fixes, performance checks, security and update checks, and ongoing technical support."
          }
        }
      ]
    }
  ]
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <main className="hybrid-site">
              
      
              <section className="hero-split-modern journey-hero" aria-labelledby="home-title">
          <div className="container hero-split-grid">
            <div className="hero-split-content">
              <p className="hero-kicker">INDEPENDENT WEB DEVELOPER · WORKING WORLDWIDE</p>
              <h1 id="home-title" className="hero-title-split">
                Professional websites built around <span className="editorial-accent">your business.</span>
              </h1>
              <p className="hero-description-split text-dark-muted">
                I design, develop and launch websites that help businesses earn trust and make it easier for customers to get in touch. With easy content management and ongoing technical care when you need it.
              </p>
              <div className="hero-actions-split">
                <Link href="/contact" className="btn-brand">Discuss Your Website <span aria-hidden="true">↗</span></Link>
                <Link href="/industries" className="journey-secondary">Explore Industries <span aria-hidden="true">→</span></Link>
              </div>
              <p className="hero-service-note text-dark-muted">Already have a website? <a href="/#maintenance">Explore ongoing care →</a></p>
            </div>
            <figure className="journey-hero-visual">
              <div className="journey-hero-image">
                <Image src="/assets/hero/premium-website-design-for-creative-studios.webp" alt="Editorial presentation of professional website design" fill sizes="(max-width: 900px) 90vw, 45vw" loading="eager" fetchPriority="high" />
              </div>
              <figcaption><span>DESIGN / DEVELOPMENT / CARE</span><span>Built with purpose.</span></figcaption>
            </figure>
          </div>
        </section>

        <div className="light-canvas">
          <section id="services" className="container section-expertise journey-section" aria-labelledby="services-title">
            <div className="journey-heading">
              <div>
                <p className="section-kicker text-dark-muted">01 // SERVICES</p>
                <h2 id="services-title">From your first website to <span className="editorial-accent">ongoing care.</span></h2>
              </div>
              <p>One independent developer, three ways to help. Choose what your business needs now.</p>
            </div>
            <div className="service-pillars journey-services">
              {[
                { number: "01", label: "Build your website", title: "Website Development", copy: "A custom, responsive website shaped around your brand, customers and business goals.", features: ["Professional design", "Mobile-friendly pages", "Technical SEO"], href: "/#packages", action: "Explore website development", kind: "development" },
                { number: "02", label: "Update your content", title: "Website Management", copy: "An easy-to-use content dashboard, tailored to your website when your project needs it.", features: ["Edit pages and services", "Manage images", "Publish content"], href: "/website-management", action: "Explore content management", kind: "management" },
                { number: "03", label: "Keep it running", title: "Website Maintenance", copy: "Ongoing technical support for your new or existing website so you can focus on your business.", features: ["Health checks", "Small updates", "Technical support"], href: "/#maintenance", action: "Explore maintenance plans", kind: "maintenance" },
              ].map((service) => (
                <article className={`service-pillar journey-service-card journey-service-${service.kind}`} key={service.number}>
                  <div className="journey-card-top"><span>{service.label}</span><span aria-hidden="true">{service.number}</span></div>
                  <h3>{service.title}</h3>
                  <p className="service-pillar-description">{service.copy}</p>
                  <ul className="journey-service-features">{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <Link href={service.href} className="journey-link">{service.action} <span aria-hidden="true">↗</span></Link>
                </article>
              ))}
            </div>
          </section>

          <section className="journey-industries" aria-labelledby="home-industries-title">
            <div className="container journey-section">
              <div className="journey-heading">
                <div>
                  <p className="section-kicker">02 // INDUSTRIES I SERVE</p>
                  <h2 id="home-industries-title">Your industry. <span className="editorial-accent">Your kind of website.</span></h2>
                </div>
                <p>Different businesses need different things from their website. Explore a direction built around yours.</p>
              </div>
              <div className="journey-industry-grid">
                {industries.map((industry) => {
                  const example = getIndustryTemplates(industry.slug)[0];
                  return (
                    <Link className={`journey-industry-card journey-industry-${industry.tone}`} href={`/industries/${industry.slug}`} key={industry.slug}>
                      <div className="journey-industry-visual" aria-hidden="true">
                        {example ? (
                          <div className="journey-industry-browser templates-hero-mockup">
                            <BrowserBar url={example.liveUrl} />
                            <div className="template-preview-window"><WebsitePreview project={example} /></div>
                          </div>
                        ) : (
                          <div className="journey-clinical-art">
                            <svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 19C37 9 19 17 19 34c0 11 8 19 12 33 4 13 7 18 13 15 4-2 3-21 6-21s2 19 6 21c6 3 9-2 13-15 4-14 12-22 12-33 0-17-18-25-31-15Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M42 25c6 4 10 4 16 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                            <span>Dental website development</span>
                          </div>
                        )}
                      </div>
                      <div className="journey-industry-copy">
                        <span className="journey-industry-note">{example ? "Live website concept available" : "Custom website development"}</span>
                        <h3>{industry.name}</h3>
                        <p>{industry.summary}</p>
                        <span className="journey-link">Explore solutions <span aria-hidden="true">↗</span></span>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="journey-industry-bottom">
                <p>Not in one of these industries? I also build fully custom websites for other businesses.</p>
                <Link href="/industries" className="journey-link">View all industries <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </section>

          <section id="work" className="container section-work">
                      <div className="section-label-block">
                          <p className="section-kicker text-dark-muted">03 // REAL CLIENT WORK</p>
                          <h2 className="scroll-fade-up">Selected Client <span className="text-brand">Work</span></h2>
                          <p className="section-intro text-dark-muted">Real projects for real clients. Explore the work and the business needs behind each website.</p>
                      </div>
      
                      <div className="work-grid">
                          
                          <a href="/elinapix-case-study" className="work-card-case scroll-fade-up delay-0">
                              <div className="work-visual">
                                  <img src="/assets/Project/elinapix-photography-portfolio-website.webp" alt="Custom event photography website design for French Riviera photographer" loading="lazy" />
                              </div>
                              <div className="work-meta">
                                  <h3>ElinaPix (French Riviera)</h3>
                                  <p className="work-subtitle">A polished booking experience for a visual brand</p>
                                  <p className="work-description">Her previous site did not reflect the quality of her photography or make booking feel easy. I rebuilt the experience around her work, faster performance, local visibility, and a clearer path from first impression to enquiry.</p>
                                  <div className="tech-stack-row work-tags">
                                      <span>Custom WordPress</span>
                                      <span>Local SEO</span>
                                      <span>Payment Gateway</span>
                                  </div>
                              </div>
                          </a>
      
                          <a href="/dj-christerna-case-study" className="work-card-case scroll-fade-up delay-150">
                              <div className="work-visual">
                                  <img src="/assets/Project/dj-christerna-dj-booking-website.webp" alt="Custom DJ website design for Dubai event professional" loading="lazy" />
                              </div>
                              <div className="work-meta">
                                  <h3>DJ Christerna (Dubai)</h3>
                                  <p className="work-subtitle">A clearer, fully owned platform for direct enquiries</p>
                                  <p className="work-description">Chris needed control of his own website and a more professional way for promoters to book him. I rebuilt the site on hosting he owns, clarified the enquiry journey, and strengthened local search visibility.</p>
                                  <div className="tech-stack-row work-tags">
                                      <span>Client Control</span>
                                      <span>Custom WordPress</span>
                                      <span>Dubai SEO</span>
                                  </div>
                              </div>
                          </a>
      
                      </div>
</section>
                  
                  
                  <section className="container journey-section journey-management" aria-labelledby="home-management-title">
            <div className="journey-management-panel">
              <div>
                <p className="section-kicker">04 // CONTENT MANAGEMENT</p>
                <h2 id="home-management-title">Your website. <span className="editorial-accent">Your content.</span></h2>
                <p>When your website needs regular updates, I can include a content management dashboard built around the pages, services and media you actually need to edit.</p>
                <Link href="/website-management" className="btn-brand">Explore Website Management <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="journey-management-capabilities">
                <p>WHAT YOU COULD MANAGE</p>
                {["Pages and business information", "Services and portfolios", "Images and media", "Articles and SEO content"].map((item) => (
                  <div key={item}><span aria-hidden="true">✓</span>{item}</div>
                ))}
                <small>Available features depend on your project scope.</small>
              </div>
            </div>
          </section>

          <section className="container journey-section journey-process" aria-labelledby="home-process-title">
            <div className="journey-heading">
              <div>
                <p className="section-kicker text-dark-muted">05 // HOW IT WORKS</p>
                <h2 id="home-process-title">A clear path <span className="editorial-accent">from idea to launch.</span></h2>
              </div>
              <p>No technical brief needed. I explain the important decisions and keep you involved throughout the project.</p>
            </div>
            <ol className="journey-process-grid">
              {[
                ["01", "Discuss your needs", "Tell me about your business, audience and what the website should do."],
                ["02", "Agree on a direction", "Choose a design direction or a custom approach, and agree on scope and pricing."],
                ["03", "Design and develop", "I build the website, share progress and refine it with your feedback."],
                ["04", "Launch and support", "Test the website, configure hosting and your domain, and discuss ongoing care."],
              ].map(([number, title, copy]) => (
                <li key={number}><span aria-hidden="true">{number}</span><h3>{title}</h3><p>{copy}</p></li>
              ))}
            </ol>
          </section>

          <section id="packages" className="container section-pricing">
                      <div className="section-label-block centered mb-64">
                          <p className="section-kicker text-dark-muted">06 // WEBSITE DEVELOPMENT</p>
                          <h2 className="scroll-fade-up">Choose the right website<br /><span className="text-brand">for your business.</span></h2>
                          <p className="section-intro text-dark-muted scroll-fade-up delay-100">
                              Clear starting points for different stages of business. We’ll choose the right level based on what you actually need—without unnecessary complexity or surprise development fees.
                          </p>
                      </div>

                      <div className="pricing-grid">
                          <div className="pricing-card scroll-fade-up delay-0">
                              <h3 className="package-name">Starter Website</h3>
                              <div className="price-block">
                                  <span className="price-label">Starting at</span>
                                  <div className="price-amount">$199</div>
                              </div>
                              <p className="package-desc">
                                  <strong>For a simple portfolio or service business website.</strong><br /><br />
                                  A fast, professional website for businesses that need a strong online presence without a content dashboard.
                              </p>
                              <hr className="card-divider" />
                              <ul className="package-features">
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Fast-loading experience</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Responsive mobile experience</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Technical SEO foundation</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Clean custom build</li>
                              </ul>
                              <a href="/contact" className="package-cta">Ask About Starter Website →</a>
                          </div>

                          <div className="pricing-card highlight-blue scroll-fade-up delay-150">
                              <div className="popular-badge">MOST POPULAR</div>
                              <h3 className="package-name">Business Website</h3>
                              <div className="price-block">
                                  <span className="price-label">Starting at</span>
                                  <div className="price-amount text-brand">$299</div>
                              </div>
                              <p className="package-desc">
                                  <strong>For growing businesses that need more flexibility.</strong><br /><br />
                                  Ideal for editable content, bookings, online payments, and a stronger foundation as your business grows.
                              </p>
                              <hr className="card-divider" />
                              <ul className="package-features">
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Easy content management</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Commerce / booking options</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Strong SEO foundation</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Secure payment gateways</li>
                              </ul>
                              <a href="/contact" className="package-cta package-cta-primary">Ask About Business Website →</a>
                          </div>

                          <div className="pricing-card scroll-fade-up delay-300">
                              <h3 className="package-name">Custom Website</h3>
                              <div className="price-block">
                                  <span className="price-label">Starting at</span>
                                  <div className="price-amount">$399</div>
                              </div>
                              <p className="package-desc">
                                  <strong>For businesses that need something more tailored.</strong><br /><br />
                                  A more custom build for larger websites, distinctive design, or functionality shaped around a specific business workflow.
                              </p>
                              <hr className="card-divider" />
                              <ul className="package-features">
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Tailored security setup</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Fully custom design</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Advanced performance optimization</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Custom admin experience</li>
                              </ul>
                              <a href="/contact" className="package-cta">Ask About Custom Website →</a>
                          </div>
                      </div>
                  </section>

                  <section id="maintenance" className="section-maintenance">
                      <div className="container maintenance-inner">
                      <div className="maintenance-heading">
                          <div>
                              <p className="section-kicker text-dark-muted">07 // WEBSITE MAINTENANCE</p>
                              <h2 className="scroll-fade-up">Keep your website<br /><span className="text-brand editorial-accent">healthy after launch.</span></h2>
                          </div>
                          <p className="maintenance-heading-copy text-dark-muted scroll-fade-up delay-100">
                              You run the business; I’ll handle the routine website care. Plans cover practical checks, updates, small edits, and technical support on your existing hosting. I can also maintain websites I did not originally build.
                          </p>
                      </div>

                      <div className="pricing-grid maintenance-pricing-grid">
                          <div className="pricing-card maintenance-card scroll-fade-up delay-0">
                              <span className="maintenance-plan-label">MONTHLY CARE</span>
                              <h3 className="package-name">Essential Care</h3>
                              <div className="price-block">
                                  <span className="price-label">Per month</span>
                                  <div className="price-amount">$19<span className="price-period">/mo</span></div>
                                  <span className="maintenance-annual-price">or $190/year</span>
                              </div>
                              <p className="package-desc">
                                  <strong>For static sites, simple portfolios, and lightweight websites.</strong>
                              </p>
                              <hr className="card-divider" />
                              <ul className="package-features">
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Uptime & SSL check</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Broken link & form test</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> 1 small edit / month (~15 mins)</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Email support</li>
                              </ul>
                              <a href="/contact" className="package-cta">Ask About Essential Care →</a>
                          </div>

                          <div className="pricing-card maintenance-card highlight-blue scroll-fade-up delay-150">
                              <div className="popular-badge">MOST POPULAR</div>
                              <span className="maintenance-plan-label text-brand">MONTHLY CARE</span>
                              <h3 className="package-name">Business Care</h3>
                              <div className="price-block">
                                  <span className="price-label">Per month</span>
                                  <div className="price-amount text-brand">$39<span className="price-period">/mo</span></div>
                                  <span className="maintenance-annual-price">or $390/year</span>
                              </div>
                              <p className="package-desc">
                                  <strong>For WordPress, CMS, booking, and regularly updated websites.</strong>
                              </p>
                              <hr className="card-divider" />
                              <ul className="package-features">
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Bi-weekly plugin & security updates</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Backup check</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Speed check</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Up to 3 small edits / month (~30–45 mins)</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Priority support</li>
                              </ul>
                              <a href="/contact" className="package-cta package-cta-primary">Ask About Business Care →</a>
                          </div>

                          <div className="pricing-card maintenance-card scroll-fade-up delay-300">
                              <span className="maintenance-plan-label">MONTHLY CARE</span>
                              <h3 className="package-name">Premium Care</h3>
                              <div className="price-block">
                                  <span className="price-label">Per month</span>
                                  <div className="price-amount">$69<span className="price-period">/mo</span></div>
                                  <span className="maintenance-annual-price">or $690/year</span>
                              </div>
                              <p className="package-desc">
                                  <strong>For active businesses that need regular updates and faster support.</strong>
                              </p>
                              <hr className="card-divider" />
                              <ul className="package-features">
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Weekly website checks</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Priority fixes</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Up to 5 small edits / month</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Up to 1 hour design/dev improvements</li>
                                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg> ~1.5 hrs total hands-on work / month</li>
                              </ul>
                              <a href="/contact" className="package-cta">Ask About Premium Care →</a>
                          </div>
                      </div>

                      <div className="maintenance-scope scroll-fade-up delay-300">
                          <div>
                              <p className="maintenance-scope-eyebrow">CLEAR SCOPE. NO CONFUSION.</p>
                              <h3>What counts as a maintenance update?</h3>
                              <p>
                                  Small updates include things like changing text or images, updating contact details, minor layout corrections, checking forms and links, small bug fixes, and routine software or security checks where applicable.
                              </p>
                              <p className="maintenance-scope-note">
                                  New pages, redesigns, new functionality, e-commerce features, major development work, or large content uploads are quoted separately.
                              </p>
                              <p className="maintenance-scope-note">
                                  <strong>Hosting & domains:</strong> You pay your hosting and domain providers directly, so you keep 100% ownership and control of those accounts. My care plans cover hands-on technical management, monitoring, updates, and content edits on your existing hosting.
                              </p>
                          </div>
                          <a href="/contact" className="btn-brand">Ask About Maintenance</a>
                      </div>
                      </div>
                  </section>

                  
                  <section className="container section-google-reviews">
                      <div className="section-label-block reviews-heading">
                          <p className="section-kicker text-dark-muted">08 // CLIENT TRUST</p>
                          <h2 className="scroll-fade-up">Verified <span className="text-brand">Google Reviews</span></h2>
                          <p className="section-intro text-dark-muted scroll-fade-up delay-100">
                              Feedback from clients who trusted me with their business online.
                          </p>
                      </div>
      
                      <div className="reviews-carousel-container scroll-fade-up delay-150">
                          
      
                          <div className="reviews-slider-wrapper">
                              <div className="reviews-track" id="reviewsTrack">
                                  
                                  <article className="google-review-card">
                                      <div className="review-header">
                                          <div className="reviewer-info">
                                              <div className="reviewer-avatar warm-avatar">E</div>
                                              <div className="reviewer-details">
                                                  <span className="reviewer-name">Elina Kabakova</span>
                                                  <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                                              </div>
                                          </div>
                                          <div className="google-logo">
                                              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" width="24" height="24" />
                                          </div>
                                      </div>
                                      <p className="review-text">I’m happy with the work done by Sanjeewa. The website looks aesthetically beautiful and elegant, exactly as I envisioned. The entire project was handled with a high level of professionalism, and I truly appreciate the attention to detail. Highly recommended!</p>
                                  </article>
      
                                  <article className="google-review-card">
                                      <div className="review-header">
                                          <div className="reviewer-info">
                                              <div className="reviewer-avatar brand-bg">C</div>
                                              <div className="reviewer-details">
                                                  <span className="reviewer-name">Chris Terna</span>
                                                  <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                                              </div>
                                          </div>
                                          <div className="google-logo">
                                              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" width="24" height="24" />
                                          </div>
                                      </div>
                                      <p className="review-text">Wow this is amazing knowing how this guy building website for me. He amazing he knows the work 🙌🏿👍🏼</p>
                                  </article>
      

                              </div>
                          </div>
      
                          
                      </div>
      
                      
      
                      <div className="review-trust-line scroll-fade-up delay-300">
                          <span className="review-trust-stars">★★★★★</span>
                          <span>Google client feedback</span>
                      </div>
                  </section>
      
         
                  <section id="about" className="container section-about">
                      <div className="about-grid">
                          <div className="about-visual scroll-fade-up">
                              <img src="/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp" alt="Sanjeewa Vipula Kumara - Freelance Web Developer for Small Businesses" className="profile-img" loading="lazy" />
                          </div>
                          
                          <div className="about-content">
                              <div className="about-header">
                                  <p className="section-kicker text-dark-muted">09 // YOUR DEVELOPER</p>
                                  <h2 className="scroll-fade-up delay-150 about-title">The partner <br /><span className="editorial-accent text-editorial-ink">behind your growth.</span></h2>
                              </div>
                              <div className="about-text scroll-fade-up delay-300">
                                  <p>Hi, I’m Sanjeewa—an independent web developer based in Sri Lanka, working remotely with clients worldwide. I build professional, reliable websites for people who care about how their business looks, feels, and works online.</p>
                                  
                                  <p>You do not need to speak tech to work with me. I keep the process clear, collaborative, and straightforward: I listen first, explain decisions in plain language, and make sure you always know what is happening next. My technical foundation includes Software Engineering studies at <strong className="text-dark-main">Cardiff Metropolitan University</strong>, but my job is to make the web side of your business feel easier.</p>

                                  <div className="best-fit-block">
                                      <span className="credential-label">Who I work best with</span>
                                      <p>Service businesses and creative professionals, including landscaping companies, makeup artists and dental practices. I also work with other businesses that need a professional, customer-focused website.</p>
                                  </div>

                                  <div className="about-credentials" aria-label="Developer highlights">
                                      <div><span className="credential-label">Focus</span><strong>Web Development</strong></div>
                                      <div><span className="credential-label">Also</span><strong>Monthly Maintenance</strong></div>
                                      <div><span className="credential-label">Based in</span><strong>Sri Lanka • Worldwide</strong></div>
                                  </div>

                              </div>
                          </div>
                      </div>
                  </section>
      
                  
                  <section id="faq" className="container section-faq">
                      <div className="section-label-block centered mb-64">
                          <p className="section-kicker text-dark-muted">10 // PROJECT DETAILS</p>
                          <h2 className="scroll-fade-up">Common <span className="text-brand">Questions.</span></h2>
                      </div>
      
                      <div className="faq-container">
                          
                          <div className="faq-item scroll-fade-up delay-0">
                              <button className="faq-question">
                                  <span>How much does a custom small business website cost?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Website projects start at $199 for a simple professional website, $299 for a business website with more flexibility, and $399 for a more custom build. I keep the pricing clear, and any extra work is discussed before it is added.</p>
                              </div>
                          </div>
      
                          <div className="faq-item scroll-fade-up delay-100">
                              <button className="faq-question">
                                  <span>Do I need SEO for my small business website?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Yes. Every website I build includes a strong technical SEO foundation, including performance and mobile optimization so search engines can understand the site properly. The monthly maintenance plans focus on ongoing website care rather than SEO campaigns.</p>
                              </div>
                          </div>
      
                          <div className="faq-item scroll-fade-up delay-200">
                              <button className="faq-question">
                                  <span>How long does it take to build a custom business website?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Most standard business websites are launched within 7 to 14 days. I work in focused stages, share progress clearly, and keep feedback simple so you always know what is happening and what comes next.</p>
                              </div>
                          </div>
      
                          <div className="faq-item scroll-fade-up delay-250">
                              <button className="faq-question">
                                  <span>I’m not technical. Is that a problem?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Not at all. You can explain your business in normal language—I’ll handle the technical decisions and explain anything important clearly. You do not need to arrive with a technical brief or know exactly what platform you need.</p>
                              </div>
                          </div>

                          <div className="faq-item scroll-fade-up delay-300">
                              <button className="faq-question">
                                  <span>How does the process work if we are in different countries?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>I regularly work remotely with clients in Australia, Europe, and elsewhere. We use clear email communication and simple milestone reviews, so distance does not make the project feel complicated or disconnected.</p>
                              </div>
                          </div>
      
                          <div className="faq-item scroll-fade-up delay-350">
                              <button className="faq-question">
                                  <span>Can you maintain a website that you did not build?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Yes. You do not need to have had your website built by me. I can take over ongoing maintenance for an existing website after a quick technical review to make sure I have the access and setup needed to support it properly.</p>
                              </div>
                          </div>

                          <div className="faq-item scroll-fade-up delay-400">
                              <button className="faq-question">
                                  <span>What is included in monthly website maintenance?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Maintenance covers the ongoing care defined by your plan, such as health checks, small content changes, minor bug fixes, form and link checks, performance reviews, and software or security checks where applicable. Major redesigns, new pages, or new features are separate development work.</p>
                              </div>
                          </div>

                          <div className="faq-item scroll-fade-up delay-400">
                              <button className="faq-question">
                                  <span>Do I own the website and the domain?</span>
                                  <div className="faq-icon">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  </div>
                              </button>
                              <div className="faq-answer">
                                  <p>Yes. Your domain and hosting accounts stay in your name, and you pay those providers directly so you keep control of them. Once the project is paid in full, you also own the website project files provided as part of the agreed scope.</p>
                              </div>
                          </div>
      
                      </div>
                  </section>
      
                  
                  <section className="container section-final-cta scroll-fade-up">
                      <div className="final-cta-content">
                          <h2 className="final-cta-title">Ready for a website that <span className="editorial-accent text-editorial-ink">works for your business?</span></h2>
                          <p className="final-cta-text">Tell me what your business needs. Whether it is a new website, an existing site that needs care, or a design direction you have seen here, we can work out the right next step.</p>
                          <div className="final-cta-actions">
                              <a href="/contact" className="btn-brand">Discuss Your Website</a>
                              <a href="/#maintenance" className="btn-text-link text-dark-main">View Maintenance Plans →</a>
                          </div>
                      </div>
                  </section>
      
              </div> 
      
          </main>
      <ScrollReveal />
      <FaqInteractions />
    </>
  );
}
