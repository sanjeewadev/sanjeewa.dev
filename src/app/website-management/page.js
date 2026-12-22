import Link from "next/link";
import DashboardShowcase from "@/components/management/DashboardShowcase";
import "@/styles/industries.css";
import "@/styles/website-management.css";

const title = "Website Content Management & CMS | Sanjeewa.dev";
const description = "Discover how a tailored content management dashboard can help you update your website pages, services, portfolio and media without coding.";
const inquiry = { pathname: "/contact", query: { service: "management" }, hash: "contactForm" };

export const metadata = {
  title,
  description,
  alternates: { canonical: "/website-management" },
  openGraph: { title, description, url: "/website-management", type: "website", images: [{ url: "/og-image.png", alt: "Website development and content management by Sanjeewa.dev" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

const capabilities = [
  ["01", "Pages & business information", "Update text, opening hours, contact details and agreed page content."],
  ["02", "Services & packages", "Keep service descriptions, offerings and package information up to date."],
  ["03", "Portfolio & projects", "Publish new work and organise galleries around your business."],
  ["04", "Images & media", "Manage photographs, logos and other website media."],
  ["05", "Articles & search information", "Publish articles and edit supported SEO fields."],
  ["06", "Editing access", "Set up appropriate user accounts and permissions for your team."],
];

export default function WebsiteManagementPage() {
  return (
    <main className="industry-page management-page">
      <header className="container management-hero">
        <nav className="management-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Website Management</span></nav>
        <div className="management-hero-panel">
          <div>
            <p className="management-kicker">WEBSITE CONTENT MANAGEMENT</p>
            <h1>Your website. <span className="editorial-accent">Your content.</span></h1>
            <p>Make everyday website updates without touching code. I can build a content management dashboard tailored to the things your business needs to manage.</p>
            <div className="management-actions"><a href="#dashboard-example" className="btn-brand">Try the Dashboard Example <span aria-hidden="true">↓</span></a><Link href={inquiry} className="management-outline">Discuss Your Website <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className="management-hero-list">
            <p>BUILT FOR YOUR DAY-TO-DAY WORK</p>
            {["Edit website content", "Manage your images", "Keep services up to date", "Publish new projects"].map((item) => <div key={item}><span aria-hidden="true">✓</span>{item}</div>)}
            <small>Features depend on the agreed project scope.</small>
          </div>
        </div>
      </header>

      <section id="dashboard-example" className="container management-section" aria-labelledby="management-example-title">
        <div className="management-heading"><div><p className="industry-kicker">01 // TRY THE EXPERIENCE</p><h2 id="management-example-title">See how simple <span className="editorial-accent">editing can be.</span></h2></div><p>Explore the example sections or change the sample homepage headline and description. The preview updates when you click the button. Nothing is published to a real website.</p></div>
        <DashboardShowcase />
      </section>

      <section className="management-features" aria-labelledby="management-features-title">
        <div className="container management-section">
          <div className="management-heading"><div><p className="industry-kicker">02 // WHAT YOU CAN MANAGE</p><h2 id="management-features-title">The tools you need. <span className="editorial-accent">Nothing unnecessary.</span></h2></div><p>Each dashboard is configured around the project. These are examples of the content and access controls we can include.</p></div>
          <div className="management-feature-grid">{capabilities.map(([number,title,copy]) => <article key={number}><span aria-hidden="true">{number} /</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>

      <section className="container management-section" aria-labelledby="management-compare-title">
        <div className="management-heading"><div><p className="industry-kicker">03 // TWO DIFFERENT THINGS</p><h2 id="management-compare-title">You manage content. <span className="editorial-accent">I handle technical care.</span></h2></div><p>A dashboard gives you editing control. An optional maintenance plan provides ongoing technical support. You can choose what your business needs.</p></div>
        <div className="management-compare-grid">
          <article><p className="industry-kicker">CONTENT CONTROL</p><h3>Website Management</h3><p>A content management system (CMS) included in an agreed development project. Your team can update the configured content independently.</p><Link href="/contact?service=development#contactForm" className="industry-link">Ask about website development ↗</Link></article>
          <article><p className="industry-kicker">ONGOING SUPPORT</p><h3>Website Maintenance</h3><p>Optional technical care after launch, including agreed checks, updates, fixes and small edits. The scope and monthly cost are defined separately.</p><Link href="/contact?service=maintenance#contactForm" className="industry-link">Ask about maintenance plans ↗</Link></article>
        </div>
        <p className="management-note">Your production setup may use Payload CMS with a database and media storage, or another suitable content system. Hosting, domain, backups and third-party costs are agreed before launch. A CMS is not required for every website.</p>
      </section>

      <section className="container management-final" aria-labelledby="management-final-title">
        <div className="management-final-panel"><div><p className="management-kicker">A WEBSITE THAT WORKS FOR YOU</p><h2 id="management-final-title">Need a website you can <span className="editorial-accent">manage yourself?</span></h2><p>Tell me what you want to update and how your team works. We can choose a simple, suitable content setup together.</p></div><Link href={inquiry} className="btn-brand">Discuss Your Requirements <span aria-hidden="true">↗</span></Link></div>
      </section>
    </main>
  );
}
