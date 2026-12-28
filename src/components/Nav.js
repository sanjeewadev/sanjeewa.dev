const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#knowledge", label: "Knowledge" },
];

// Add Journey when its section is available.
export default function Nav() {
  return (
    <header className="main-nav">
      <div className="container nav-container">
        <a href="/" className="nav-brand" aria-label="Sanjeewa.dev — home">
          sanjeewa.dev
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
