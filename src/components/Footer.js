export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div>
            <p className="footer-name">Sanjeewa Vipula Kumara</p>
            <p className="footer-location">Sri Lanka</p>
          </div>
          <nav className="footer-links" aria-label="Contact and professional links">
            <a href="mailto:sanjeewa3049@gmail.com">sanjeewa3049@gmail.com</a>
            <a href="https://github.com/sanjeewadev">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/sanjeewadev">LinkedIn <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Sanjeewa Vipula Kumara</p>
          <a href="#page-beginning">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
