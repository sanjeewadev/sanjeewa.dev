"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  { href: "/#services", label: "Website Development" },
  { href: "/website-management", label: "Website Management" },
  { href: "/#maintenance", label: "Website Maintenance" },
];

const links = [
  { href: "/industries", label: "Industries" },
  { href: "/#work", label: "Work" },
  { href: "/#packages", label: "Pricing" },
  { href: "/#about", label: "About" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const servicesMenu = useRef(null);
  const mobileToggle = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1051px)");
    const onResize = (event) => {
      if (event.matches) setMenuOpen(false);
      else if (servicesMenu.current) servicesMenu.current.open = false;
    };
    const onPointerDown = (event) => {
      const menu = servicesMenu.current;
      if (menu?.open && !menu.contains(event.target)) menu.open = false;
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      const menu = servicesMenu.current;
      if (menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        mobileToggle.current?.focus();
      }
    };
    desktop.addEventListener("change", onResize);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    if (servicesMenu.current) servicesMenu.current.open = false;
  };

  return (
    <header className={`main-nav${scrolled ? " nav-scrolled" : ""}${menuOpen ? " menu-open" : ""}`} id="mainNav">
      <div className="container nav-container">
        <a href="/" className="nav-brand" aria-label="Sanjeewa.dev Homepage" onClick={closeMenu}>Sanjeewa<span className="text-brand">.dev</span></a>
        <nav className="nav-links desktop-links" aria-label="Main navigation">
          <details className="nav-services" ref={servicesMenu} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}>
            <summary>Services <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></summary>
            <div className="nav-services-panel">
              {services.map(({ href, label }) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
            </div>
          </details>
          {links.map(({ href, label }) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <div className="nav-cta desktop-cta"><a href="/contact" className="btn-brand-small" onClick={closeMenu}>Let&apos;s Talk ↗</a></div>
        <button ref={mobileToggle} className="mobile-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-controls="mobileNavigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} type="button">
          <span className="hamburger-line"></span><span className="hamburger-line"></span><span className="hamburger-line"></span>
        </button>
      </div>
      <div id="mobileNavigation" className={`mobile-menu${menuOpen ? " is-open" : ""}`} inert={!menuOpen} aria-hidden={!menuOpen}>
        <nav className="mobile-menu-inner" aria-label="Mobile navigation">
          <div className="mobile-services">
            <p>Services</p>
            {services.map(({ href, label }) => <a href={href} key={href} className="mobile-service-link" onClick={closeMenu}>{label}</a>)}
          </div>
          {links.map(({ href, label }) => <a href={href} key={href} className="mobile-link" onClick={closeMenu}>{label}</a>)}
          <a href="/contact" className="btn-brand mobile-contact" onClick={closeMenu}>Let&apos;s Talk ↗</a>
        </nav>
      </div>
    </header>
  );
}
