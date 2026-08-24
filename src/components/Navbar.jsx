import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV_LINKS } from "../data/school";
import { useTheme } from "../context/ThemeContext";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on Esc key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`} role="banner">
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)} aria-label="Blossom Bud Play School Home">
          <img src="/images/BLOSSOM%20LOGO.png" alt="Blossom Bud Play School logo" className="navbar__logo-img" />
          <span className="navbar__logo-text">
            <span className="navbar__logo-main">BLOSSOM BUD</span>
            <span className="navbar__logo-sub">PLAY SCHOOL</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `navbar__link${isActive ? " navbar__link--active" : ""}`
              }
              end={link.path === "/"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Controls */}
        <div className="navbar__controls">
          {/* Theme Toggle */}
          <button
            className="navbar__theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            id="theme-toggle-btn"
          >
            {theme === "dark" ? (
              <span aria-hidden="true">☀️</span>
            ) : (
              <span aria-hidden="true">🌙</span>
            )}
          </button>

          {/* CTA */}
          <Link to="/admissions" className="btn btn-primary btn-sm navbar__cta">
            Enquire Now
          </Link>
        </div>

        {/* Mobile Inline Controls: Theme Toggle + Enquire + Hamburger */}
        <div className="navbar__mobile-top-controls">
          <button
            className="navbar__mobile-btn-theme"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            id="theme-toggle-mobile-btn"
          >
            {theme === "dark" ? (
              <span aria-hidden="true">☀️</span>
            ) : (
              <span aria-hidden="true">🌙</span>
            )}
          </button>
          <Link
            to="/admissions"
            className="btn btn-primary btn-sm navbar__mobile-btn-cta"
            onClick={() => setMenuOpen(false)}
          >
            Enquire Now
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="navbar__overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`navbar__mobile${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `navbar__mobile-link${isActive ? " navbar__mobile-link--active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
              end={link.path === "/"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/admissions"
          className="btn btn-primary navbar__mobile-cta"
          onClick={() => setMenuOpen(false)}
        >
          Enquire Now
        </Link>
      </div>
    </header>
  );
}
