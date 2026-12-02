import Image from "next/image";

export function BrowserBar({ url }) {
  return (
    <div className="template-browser-bar" aria-hidden="true">
      <span className="template-browser-dots">
        <i />
        <i />
        <i />
      </span>
      <span className="template-browser-address">
        {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
      </span>
      <span className="template-browser-open">↗</span>
    </div>
  );
}

function TerrainPreview({ loading = "lazy" } = {}) {
  return (
    <div className="template-site template-site-terrain" role="img" aria-label="Terrain Outdoor Co. homepage preview">
      <img
        className="template-terrain-photo"
        src="https://images.unsplash.com/photo-1783125127199-860da9744dcc?auto=format&fit=crop&w=1000&q=85"
        alt=""
        loading={loading}
        decoding="async"
      />
      <div className="template-terrain-shade" aria-hidden="true" />

      <header className="template-mini-header">
        <div className="template-terrain-brand">
          <strong>Terrain</strong>
          <span>Outdoor Co.</span>
        </div>
        <nav aria-hidden="true">
          <span>Services</span>
          <span>Projects</span>
          <span>About</span>
          <span>Contact</span>
        </nav>
        <span className="template-terrain-cta">Free estimate ↗</span>
      </header>

      <div className="template-terrain-copy">
        <p>Landscape · Hardscape · Pool Care</p>
        <div className="template-preview-headline">
          Outdoor spaces,
          <br />
          <em>thoughtfully built.</em>
        </div>
        <span>
          Design, build, and care brought together with one consistent standard.
        </span>
        <div>
          <b>Request a free estimate ↗</b>
          <small>Explore our work ↓</small>
        </div>
      </div>

      <footer className="template-terrain-rail" aria-hidden="true">
        <span>Design + build + care</span>
        <span>Austin, Texas</span>
        <span>Residential outdoor environments</span>
      </footer>
    </div>
  );
}

function ElaraPreview({ loading = "lazy" } = {}) {
  return (
    <div className="template-site template-site-elara" role="img" aria-label="Elara Vale makeup artist homepage preview">
      <header className="template-elara-header">
        <div className="template-elara-brand">
          <strong>Elara Vale</strong>
          <span>MAKEUP ARTISTRY</span>
        </div>
        <nav aria-hidden="true">
          <span>Portfolio</span>
          <span>Services</span>
          <span>About</span>
          <span>Journal</span>
          <span>Contact</span>
        </nav>
        <span className="template-elara-cta">Check availability ↗</span>
      </header>

      <div className="template-elara-meta" aria-hidden="true">
        <span>Independent makeup artistry</span>
        <span>Colombo & destination bookings</span>
      </div>

      <div className="template-elara-layout">
        <div className="template-elara-copy">
          <p>Bridal / Editorial / Occasion</p>
          <div className="template-preview-headline">Beauty,<br />shaped with<br />intention.</div>
          <span>
            Refined makeup for weddings, portraits, campaigns, and modern occasions—created
            to feel considered, personal, and recognisably you.
          </span>
          <div>
            <b>View selected work ↗</b>
            <small>Read the approach →</small>
          </div>
        </div>

        <figure className="template-elara-visual">
          <img
            src="https://images.pexels.com/photos/39974656/pexels-photo-39974656.jpeg?auto=compress&cs=tinysrgb&w=1000"
            alt=""
            loading={loading}
            decoding="async"
          />
          <figcaption>
            <span>Elara Vale</span>
            <small>Bridal & Editorial Makeup</small>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export function WebsitePreview({ project, loading = "lazy" }) {
  if (project.previewImage) {
    return (
      <Image
        src={project.previewImage}
        alt={project.previewAlt || `${project.name} website preview`}
        fill
        sizes="(max-width: 760px) 85vw, 42vw"
        className="template-screenshot"
        loading={loading}
      />
    );
  }

  if (project.preview === "terrain") return <TerrainPreview loading={loading} />;
  if (project.preview === "elara") return <ElaraPreview loading={loading} />;

  return (
    <div className="template-preview-placeholder">
      <span>Website concept</span>
      <strong>{project.name}</strong>
      <span>Explore the live demo</span>
    </div>
  );
}
