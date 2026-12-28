import Link from "next/link";
import Hero from "@/components/Hero";
import About from "@/components/About";
import "@/styles/hero.css";
import "@/styles/about.css";
import "@/styles/personal-work.css";
import "@/styles/personal-studio.css";
import "@/styles/personal-beyond.css";
import "@/styles/personal-invitation.css";

const title = "Sanjeewa Vipula Kumara — Software Developer";
const description = "Personal portfolio of Sanjeewa Vipula Kumara, a software developer based in Sri Lanka. Selected projects, technical knowledge and independent development experience.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary", title, description },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://sanjeewa.dev/#person",
  name: "Sanjeewa Vipula Kumara",
  jobTitle: "Software Developer",
  url: "https://sanjeewa.dev",
  sameAs: ["https://www.linkedin.com/in/sanjeewadev", "https://github.com/sanjeewadev"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <main className="personal-home">
        <Hero />
        <About />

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

        <section id="invitation" className="personal-invitation" aria-labelledby="personal-invitation-title">
          <div className="container invitation-inner">
            <div className="invitation-content">
              <p className="invitation-kicker">06 / An open invitation</p>
              <h2 id="personal-invitation-title">Good things begin<br /><em>with a conversation.</em></h2>
              <div className="invitation-note">
                <p>An idea, a shared curiosity, or simply a hello. I&apos;m always open to a meaningful conversation.</p>
                <Link href="/contact" className="invitation-link">Say hello <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
