import Link from "next/link";
import { industries, getIndustryTemplates } from "@/data/industries";
import "@/styles/industries.css";

export const metadata = {
  title: "Website Solutions by Industry | Sanjeewa.dev",
  description: "Explore professional website development for landscaping businesses, makeup artists and dental practices.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <main className="industry-page">
      <header className="container industry-intro">
        <p className="industry-kicker">INDUSTRIES I SERVE</p>
        <h1>Different businesses. <span className="editorial-accent">Different needs.</span></h1>
        <p>Explore website solutions designed around your industry. Every project is tailored to your business, whether you start with an existing concept or a completely new design.</p>
      </header>
      <section className="container industry-directory" aria-label="Industries">
        {industries.map((industry) => {
          const count = getIndustryTemplates(industry.slug).length;
          return (
            <article className="industry-directory-card" key={industry.slug}>
              <p className="industry-kicker">{count ? `${count} live website ${count === 1 ? "concept" : "concepts"}` : "Custom website development"}</p>
              <h2>{industry.name}</h2>
              <p>{industry.summary}</p>
              <Link className="industry-link" href={`/industries/${industry.slug}`}>Explore {industry.shortName} Websites <span aria-hidden="true">↗</span></Link>
            </article>
          );
        })}
      </section>
      <section className="container industry-other">
        <h2>Don&apos;t see your industry?</h2>
        <p>I also build fully custom websites for other businesses and creative professionals.</p>
        <Link className="btn-brand" href="/contact">Discuss Your Website</Link>
      </section>
    </main>
  );
}
