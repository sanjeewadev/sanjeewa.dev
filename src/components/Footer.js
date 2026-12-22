import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-signature">
          <div>
            <Link href="/" className="footer-logo" aria-label="Sanjeewa — homepage">sanjeewa.</Link>
            <p className="footer-tagline">A story still being written.</p>
          </div>
          <a href="#page-beginning" className="footer-return">Return to the beginning <span aria-hidden="true">↑</span></a>
        </div>
        <div className="footer-index">
          <nav aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/#work">Work</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav aria-label="Social links">
            <a href="https://linkedin.com/in/sanjeewadev">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="https://github.com/sanjeewadev">GitHub <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Sanjeewa Vipula Kumara</p>
          <p>Based in Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
