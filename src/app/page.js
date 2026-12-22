import "@/styles/home.css";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { industries, getIndustryTemplates } from "@/data/industries";
import { websitePackages } from "@/data/websitePackages";
import { siteFaq } from "@/data/siteFaq";
import { BrowserBar, WebsitePreview } from "@/components/templates/WebsitePreview";
import "@/styles/templates.css";
import "@/styles/home-journey.css";
import "@/styles/prologue.css";
import "@/styles/personal-intro.css";
import "@/styles/personal-work.css";
import "@/styles/personal-studio.css";
import "@/styles/personal-beyond.css";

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
      "description": "Professional website development, content management and ongoing website care for businesses and creative professionals",
      "priceRange": "Website projects from $1,000 USD; optional maintenance from $19/month"
    },
    {
      "@type": "FAQPage",
      "mainEntity": siteFaq.map(([name, answer]) => ({
        "@type": "Question",
        name,
        "acceptedAnswer": { "@type": "Answer", "text": answer },
      }))
    }
  ]
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <main className="hybrid-site">
              
      
              <section className="personal-prologue" aria-labelledby="home-title">
          <div className="container prologue-inner">
            <div className="prologue-content">
              <p className="prologue-kicker">An unfinished story / 01</p>
              <h1 id="home-title" className="prologue-title">
                <span className="prologue-name">Sanjeewa.</span>
                <span>Always curious.</span>
                <em>Always becoming.</em>
              </h1>
              <p className="prologue-description">A personal collection of experiences, ideas and things I&apos;ve brought to life along the way.</p>
            </div>
            <div className="prologue-bottom">
              <p>A story still being written.</p>
              <a href="#about">Explore <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section id="about" className="personal-intro" aria-labelledby="personal-intro-title">
          <div className="container intro-inner">
            <p className="intro-kicker">02 / A little about me</p>
            <div className="intro-grid">
              <figure className="intro-portrait">
                <img src="/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp" alt="Portrait of Sanjeewa Vipula Kumara" loading="lazy" decoding="async" />
                <figcaption><span>Fig. 01 — Sanjeewa</span><span>Sri Lanka</span></figcaption>
              </figure>
              <div className="intro-copy">
                <h2 id="personal-intro-title">More than<br /><em>what I do.</em></h2>
                <p>I&apos;m Sanjeewa, an independent web developer based in Sri Lanka, with a curiosity for design, technology and the process of creating something meaningful.</p>
                <p>This is a little space for my journey, beyond the work itself.</p>
                <p className="intro-signature">Sanjeewa.</p>
                <details className="intro-more">
                  <summary>More about me <span aria-hidden="true">+</span></summary>
                  <p>My technical foundation includes Software Engineering studies at Cardiff Metropolitan University. I work remotely with clients worldwide, bringing ideas to life through design and development.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="personal-work" aria-labelledby="personal-work-title">
          <div className="container personal-work-inner">
            <p className="personal-work-kicker">03 / Selected work</p>
            <div className="personal-work-heading">
              <h2 id="personal-work-title">Things I&apos;ve<br /><em>brought to life.</em></h2>
              <p>A selection of projects, each with its own story.</p>
            </div>
            <div className="personal-work-grid">
              {[
                { number: "01", name: "ElinaPix", category: "Photography", location: "French Riviera", image: "/assets/Project/elinapix-photography-portfolio-website.webp", href: "/elinapix-case-study" },
                { number: "02", name: "DJ Christerna", category: "Music", location: "Dubai", image: "/assets/Project/dj-christerna-dj-booking-website.webp", href: "/dj-christerna-case-study" },
              ].map((project) => (
                <Link key={project.number} href={project.href} className="personal-project">
                  <div className="personal-project-top">
                    <div className="personal-project-image"><img src={project.image} alt="" loading="lazy" decoding="async" /></div>
                    <span className="personal-project-index">Project / {project.number}</span>
                  </div>
                  <div className="personal-project-bottom">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.category} · {project.location}</p>
                    </div>
                    <span className="personal-project-arrow" aria-hidden="true">↗</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" className="personal-studio" aria-labelledby="personal-studio-title">
          <div className="container studio-inner">
            <p className="studio-kicker">04 / Something of my own</p>
            <div className="studio-grid">
              <div className="studio-copy">
                <h2 id="personal-studio-title">An idea that<br /><em>became a studio.</em></h2>
                <p>With Clever Fennec Studio, I&apos;m beginning to build something beyond my individual work. Something with its own identity, purpose and future.</p>
                <p>A space to bring design, technology and thoughtful ideas together.</p>
                <a className="studio-link" href="https://cleverfennec.com">Discover the studio <span aria-hidden="true">↗</span></a>
              </div>
              <figure className="studio-visual">
                <div className="studio-brand-panel">
                  <img src="/assets/brand/clever-fennec-wordmark.svg" alt="Clever Fennec" loading="lazy" decoding="async" />
                  <span>Independent creative studio</span>
                </div>
                <figcaption><span>Fig. 02 — Clever Fennec Studio</span><span>A new chapter</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="beyond" className="personal-beyond" aria-labelledby="personal-beyond-title">
          <div className="container beyond-inner">
            <p className="beyond-kicker">05 / Beyond the screen</p>
            <div className="beyond-grid">
              <h2 id="personal-beyond-title">Life isn&apos;t all<br />about <em>technology.</em></h2>
              <div className="beyond-reflection">
                <p>There is inspiration in the ordinary, if we take the time to notice it.</p>
                <p>There is always something new to discover, another perspective to consider, and more to learn.</p>
                <p className="beyond-note">Stay curious.</p>
              </div>
            </div>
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

          <section id="packages" className="container section-pricing journey-pricing" aria-labelledby="website-pricing-title">
            <div className="journey-heading">
              <div><p className="section-kicker text-dark-muted">06 // WEBSITE INVESTMENT</p><h2 id="website-pricing-title">A clear investment. <span className="editorial-accent">A website of your own.</span></h2></div>
              <p>Choose the right starting point for your business. These are starting prices in USD, not fixed quotes. We agree on the exact pages, features, content and project cost before development.</p>
            </div>
            <div className="pricing-grid">
              {websitePackages.map((item) => (
                <article className={`pricing-card journey-price-card${item.featured ? " highlight-blue" : ""}`} key={item.id}>
                  {item.featured && <div className="popular-badge">WITH CONTENT MANAGEMENT</div>}
                  <h3 className="package-name">{item.name}</h3>
                  <div className="price-block"><span className="price-label">Starting at · USD</span><div className={`price-amount${item.featured ? " text-brand" : ""}`}>{item.price}</div></div>
                  <p className="package-desc">{item.summary}</p>
                  <ul className="package-features">{item.features.map((feature) => <li key={feature}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>{feature}</li>)}</ul>
                  <Link href={{ pathname: "/contact", query: { service: "development", package: item.id }, hash: "contactForm" }} className={`package-cta${item.featured ? " package-cta-primary" : ""}`}>Discuss This Project <span aria-hidden="true">↗</span></Link>
                </article>
              ))}
            </div>
            <div className="journey-price-notes">
              <p><strong>Included in your agreed project:</strong> design, development, launch and handover. A content management dashboard is included when specified in the agreed scope.</p>
              <p><strong>Separate costs:</strong> domain registration, hosting, databases, media storage, third-party services and optional ongoing maintenance. Free hosting may be suitable for some sites, but usage limits and production requirements vary.</p>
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
                              Optional ongoing technical care, separate from your website project and content management dashboard. Plans cover agreed checks, updates, small edits and technical support. I can also maintain existing websites after a technical review.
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
                              <a href="/contact?service=maintenance&care=essential#contactForm" className="package-cta">Ask About Essential Care →</a>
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
                              <a href="/contact?service=maintenance&care=business#contactForm" className="package-cta package-cta-primary">Ask About Business Care →</a>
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
                              <a href="/contact?service=maintenance&care=premium#contactForm" className="package-cta">Ask About Premium Care →</a>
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
                          <a href="/contact?service=maintenance#contactForm" className="btn-brand">Ask About Maintenance</a>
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
      
         
                  
      
                  
                  <section id="faq" className="container section-faq" aria-labelledby="home-faq-title">
            <div className="section-label-block centered mb-64">
              <p className="section-kicker text-dark-muted">10 // PROJECT DETAILS</p>
              <h2 id="home-faq-title">Common <span className="text-brand">Questions.</span></h2>
            </div>
            <div className="faq-container">
              {siteFaq.map(([question, answer]) => (
                <details className="faq-item journey-faq-item" key={question}>
                  <summary className="faq-question">
                    <span>{question}</span>
                    <span className="faq-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg></span>
                  </summary>
                  <div className="faq-answer"><p>{answer}</p></div>
                </details>
              ))}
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
    </>
  );
}
