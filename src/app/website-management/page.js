import Link from "next/link";
import "@/styles/industries.css";

export const metadata = {
  title: "Website Content Management | Sanjeewa.dev",
  description: "Manage your website content, images and services through a tailored content management dashboard.",
  alternates: { canonical: "/website-management" },
};

export default function WebsiteManagementPage() {
  return (
    <main className="industry-page">
      <header className="container industry-intro">
        <p className="industry-kicker">WEBSITE CONTENT MANAGEMENT</p>
        <h1>Update your website <span className="editorial-accent">with confidence.</span></h1>
        <p>For projects that need it, I can build a content management dashboard around your website so you can update content without editing code.</p>
        <Link className="btn-brand" href="/contact">Discuss Your Website</Link>
      </header>
      <section className="container industry-other">
        <h2>Designed around what you need to manage</h2>
        <ul className="industry-capabilities">
          {["Website pages", "Services and portfolios", "Images and media", "Articles and SEO information"].map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p>Available functionality depends on the agreed project scope. Content management is different from technical maintenance, which covers the ongoing care of your website.</p>
        <Link className="industry-link" href="/#maintenance">Explore Website Maintenance →</Link>
      </section>
    </main>
  );
}
