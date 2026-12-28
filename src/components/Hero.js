export default function Hero() {
  return (
    <section className="personal-hero" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">Sanjeewa Vipula Kumara</h1>
          <p className="hero-role">Software Developer · Sri Lanka</p>
          <p className="hero-description">
            I build websites and business software, and I enjoy understanding
            how technology works beyond the code.
          </p>
          <div className="hero-links">
            <a className="hero-work-link" href="#work">View my work <span aria-hidden="true">↓</span></a>
            <a href="https://github.com/sanjeewadev">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/sanjeewadev">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <img
          className="hero-portrait"
          src="/assets/me/sanjeewa-vipula-kumara-freelance-web-developer.webp"
          alt="Portrait of Sanjeewa Vipula Kumara"
          width={2268}
          height={3024}
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  );
}
