import { Link } from "react-router-dom";
import { BRANCHES, NAV_LINKS } from "../data/school";
import { useBranch } from "../context/BranchContext";
import "./Footer.css";

export default function Footer() {
  const { branch } = useBranch();
  const branchList = Object.values(BRANCHES);

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        {/* Brand Column */}
        <div className="footer__brand">
          <div className="footer__logo">
            <img src="/images/BLOSSOM%20LOGO.png" alt="Blossom Bud Play School logo" className="footer__logo-img" />
            <div className="footer__logo-text">
              <div className="footer__logo-main">BLOSSOM BUD</div>
              <div className="footer__logo-sub">PLAY SCHOOL</div>
            </div>
          </div>
          <p className="footer__desc">{branch.shortDescription}</p>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4 className="footer__col-title">Quick Links</h4>
          <nav aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <Link key={link.path} to={link.path} className="footer__link">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>


        {/* Branches Column */}
        <div className="footer__col footer__col--branches">
          <h4 className="footer__col-title">Our Branches</h4>
          <div className="footer__branches">
            <div className="footer__branch">
              <div className="footer__branch-name">TAMBARAM</div>
              <div className="footer__address">
                <p>3rd Street, CTO Colony, West Tambaram, Tambaram, Chennai, Tamil Nadu – 600045, India</p>
              </div>
              <a href="tel:+919344722396" className="footer__contact-item">📞 +91 93447 22396</a>
              <a href="https://maps.app.goo.gl/ACuk8DhbJsHtw9vU7" target="_blank" rel="noopener noreferrer" className="footer__contact-item">📍 View Location</a>
            </div>
            <div className="footer__branch">
              <div className="footer__branch-name">MUDICHUR</div>
              <div className="footer__address">
                <p>Co-Operative Colony, 1/276, Lakshmi Nagar, Mudichur, Chennai, Tamil Nadu – 600048</p>
              </div>
              <a href="tel:+919344322396" className="footer__contact-item">📞 +91 93443 22396</a>
              <a href="https://maps.app.goo.gl/hXsnua8VvxEZCk336" target="_blank" rel="noopener noreferrer" className="footer__contact-item">📍 View Location</a>
            </div>
          </div>
        </div>

        {/* Hours Column */}
        <div className="footer__col footer__col--hours">
          <h4 className="footer__col-title">School Hours</h4>
          <div className="footer__hours">
            <span className="footer__hours-day">Monday – Saturday</span>
            <span className="footer__hours-time">8:30 AM – 6:00 PM</span>
          </div>
          <div className="footer__hours">
            <span className="footer__hours-day">Sunday</span>
            <span className="footer__hours-time footer__hours-closed">Closed</span>
          </div>
          <a href="https://wa.me/919344722396" target="_blank" rel="noopener noreferrer" className="footer__contact-item" style={{ marginTop: '1rem' }}>💬 WhatsApp Us</a>
          <a href="https://www.instagram.com/blossombudplayschool/" target="_blank" rel="noopener noreferrer" className="footer__contact-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Instagram
          </a>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container">
          <p>© 2026 Blossom Bud Play School. All Rights Reserved.</p>
          <p className="footer__bottom-addr">
            Tambaram &amp; Mudichur, Chennai, Tamil Nadu, India
          </p>
        </div>
      </div>

      {/* Developer credit — DOMINOVA */}
      <div className="footer__credit">
        <span className="footer__credit-text">Website Created By&nbsp;&bull;&nbsp;</span>
        <a
          href="https://www.instagram.com/dominova.tech?igsi=MTNqNG83Z2RxMmkzbg=="
          target="_blank"
          rel="noopener noreferrer"
          className="footer__credit-link"
          aria-label="DOMINOVA on Instagram"
        >
          <span className="footer__credit-name">DOMINOVA</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className="footer__credit-ig-icon"
          >
            <defs>
              <radialGradient id="ig-grad-credit" cx="30%" cy="107%" r="130%">
                <stop offset="0%"  stopColor="#fdf497" />
                <stop offset="5%"  stopColor="#fdf497" />
                <stop offset="45%" stopColor="#fd5949" />
                <stop offset="60%" stopColor="#d6249f" />
                <stop offset="90%" stopColor="#285aeb" />
              </radialGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="url(#ig-grad-credit)" />
            <circle cx="12" cy="12" r="4.5" fill="none" stroke="#fff" strokeWidth="1.8" />
            <circle cx="17.3" cy="6.7" r="1.2" fill="#fff" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
