import Motion from "@/components/Motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Knowledge from "@/components/Knowledge";
import Journey from "@/components/Journey";
import Studio from "@/components/Studio";
import "@/styles/hero.css";
import "@/styles/motion.css";
import "@/styles/about.css";
import "@/styles/projects.css";
import "@/styles/knowledge.css";
import "@/styles/journey.css";
import "@/styles/studio.css";

const title = "Sanjeewa Vipula Kumara — Software Developer";
const description = "Personal portfolio of Sanjeewa Vipula Kumara, a software developer based in Sri Lanka. Selected projects, technical knowledge and independent development experience.";

const socialImage = { url: "/og-image.jpg", width: 1200, height: 630, alt: title };

export const metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", siteName: "sanjeewa.dev", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://sanjeewa.dev/#person",
  name: "Sanjeewa Vipula Kumara",
  image: "https://sanjeewa.dev/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp",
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
        <Projects />
        <Knowledge />
        <Journey />
        <Studio />
        <Motion />
      </main>
    </>
  );
}
