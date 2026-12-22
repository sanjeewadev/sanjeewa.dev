"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home", number: "01" },
  { href: "/#about", label: "About", number: "02" },
  { href: "/#work", label: "Work", number: "03" },
  { href: "/contact", label: "Contact", number: "04" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState("");
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const sync = () => setLocation(window.location.pathname + window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const media = window.matchMedia("(min-width: 701px)");
    const resize = (event) => { if (event.matches) setMenuOpen(false); };
    const key = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event) => {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    };
    media.addEventListener("change", resize);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      media.removeEventListener("change", resize);
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  const renderLinks = () => links.map(({ href, label, number }) => {
    const active = location === href || (href === "/#work" && /-case-study\/?$/.test(location));
    return (
      <a href={href} key={href} onClick={close} aria-current={active ? (href.includes("#") ? "location" : "page") : undefined}>
        <span>{label}</span><sup aria-hidden="true">{number}</sup>
      </a>
    );
  });

  return (
    <header ref={header} className="main-nav" id="mainNav">
      <div className="container nav-container">
        <a href="/" className="nav-brand" aria-label="Sanjeewa — home" onClick={close}>sanjeewa.</a>
        <nav className="nav-links desktop-links" aria-label="Main navigation">{renderLinks()}</nav>
        <button ref={toggle} className="mobile-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobileNavigation" onClick={() => setMenuOpen(open => !open)}>
          <span>{menuOpen ? "Close" : "Index"}</span>
          <span className="nav-menu-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <nav id="mobileNavigation" className="mobile-menu" aria-label="Mobile navigation" hidden={!menuOpen}>{renderLinks()}</nav>
    </header>
  );
}
