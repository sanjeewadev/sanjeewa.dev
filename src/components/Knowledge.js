import { capabilities } from "@/data/capabilities";

export default function Knowledge() {
  return (
    <section id="knowledge" aria-labelledby="knowledge-title">
      <div className="container">
        <div className="knowledge-layout">
          <h2 id="knowledge-title">Knowledge &amp; capabilities.</h2>
          <ul className="knowledge-grid">
            {capabilities.map(({ id, title, description }) => (
              <li key={id} className="knowledge-area">
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
