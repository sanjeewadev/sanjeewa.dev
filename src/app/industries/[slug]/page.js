import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, findIndustry, getIndustryTemplates } from "@/data/industries";
import "@/styles/industries.css";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = findIndustry(slug);
  if (!industry) notFound();
  return {
    title: `${industry.name} Websites | Sanjeewa.dev`,
    description: industry.description,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const industry = findIndustry(slug);
  if (!industry) notFound();
  const examples = getIndustryTemplates(slug);

  return (
    <main className="industry-page">
      <header className="container industry-intro">
        <Link href="/industries" className="industry-link">← All industries</Link>
        <p className="industry-kicker">{industry.name}</p>
        <h1>{industry.headline}</h1>
        <p>{industry.description}</p>
        <Link href="/contact" className="btn-brand">Discuss Your Website</Link>
      </header>
      <section className="container industry-other" aria-labelledby="industry-needs">
        <h2 id="industry-needs">Built around your business</h2>
        <p>{industry.summary}</p>
        <ul className="industry-capabilities">
          {industry.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
        </ul>
      </section>
      {examples.length > 0 && (
        <section className="container industry-other" aria-labelledby="industry-examples">
          <h2 id="industry-examples">Explore a live website concept</h2>
          <p>Self-initiated design concepts, not client projects. Each can be adapted to your own brand.</p>
          <div className="industry-directory">
            {examples.map((example) => (
              <article className="industry-directory-card" key={example.id}>
                <h3>{example.name}</h3>
                <p>{example.description}</p>
                <a className="industry-link" href={example.liveUrl} target="_blank" rel="noopener noreferrer">View Live Demo ↗</a>
                <Link className="industry-link" href={{ pathname: "/contact", query: { template: example.id }, hash: "contactForm" }}>Use This Direction →</Link>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="container industry-other">
        <h2>A website made for you</h2>
        <p>Start with a visual direction or commission a fully custom website. Content management and ongoing support can be included based on your needs.</p>
        <Link href="/website-management" className="industry-link">Explore Website Management →</Link>
        <Link href="/contact" className="btn-brand">Tell Me About Your Website</Link>
      </section>
    </main>
  );
}
