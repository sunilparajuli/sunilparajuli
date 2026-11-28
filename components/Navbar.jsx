"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  ["/#expertise", "Expertise"],
  ["/#approach", "Approach"],
  ["/#work", "Work"],
  ["/about", "About"],
  ["/blog", "Writing"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Main navigation">
        <Link className="brand" href="/" onClick={close} aria-label="Sunil Parajuli home">
          Sunil Parajuli
          <small>NP</small>
        </Link>
        <div className="site-nav">
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <a className="nav-quiet" href="/Sunil_Parajuli_CV.pdf" download>
            CV
          </a>
          <a className="pill-button small" href="/#contact">
            Let’s talk
          </a>
        </div>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-nav ${open ? "is-open" : ""}`} hidden={!open}>
        <div className="mobile-links">
          {[["/", "Home"], ...links].map(([href, label], i) => (
            <Link key={href} href={href} onClick={close} style={{ transitionDelay: `${i * 50}ms` }}>
              {label}
            </Link>
          ))}
        </div>
        <div className="mobile-actions">
          <a className="pill-button outline" href="/Sunil_Parajuli_CV.pdf" download onClick={close}>
            Download CV
          </a>
          <a className="pill-button" href="/#contact" onClick={close}>
            Let’s talk
          </a>
        </div>
      </div>
    </header>
  );
}
