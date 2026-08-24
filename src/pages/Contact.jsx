import { Link } from "react-router-dom";
import { BRANCHES } from "../data/school";
import { useSEO } from "../hooks/useSEO";
import "./About.css";
import "./Contact.css";

const mudichur = BRANCHES.mudichur;
const tambaram = BRANCHES.tambaram;

export default function Contact() {
  useSEO({
    title: "Contact Blossom Bud Play School | Mudichur & Tambaram, Chennai",
    description:
      "Get in touch with Blossom Bud Play School. Find our branches in Mudichur and Tambaram, Chennai — with phone numbers, WhatsApp, and Google Maps directions.",
    canonicalPath: "/contact",
  });

  return (
    <>
      {/* BreadcrumbList structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://blossombudplay.vercel.app/" },
          { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://blossombudplay.vercel.app/contact" }
        ]
      })}} />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__blob" aria-hidden="true" />
        <div className="container page-hero__inner">
          <div className="page-hero__breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>Contact</span>
          </div>
          <h1>Get in <span className="text-coral">Touch</span></h1>
          <p>We'd love to welcome you to Blossom Bud Play School. Visit either of our branches in Chennai.</p>
        </div>
      </section>

      {/* Quick Contact Actions */}
      <section className="contact-quick-bar">
        <div className="container contact-quick-bar__inner">
          <a href={mudichur.phoneLink} className="btn btn-primary">📞 Call Now</a>
          <a href={mudichur.whatsappLink} className="btn btn-green" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
          <Link to="/admissions" className="btn btn-secondary">💌 Send Enquiry</Link>
        </div>
      </section>

      {/* Our Branches — Both Branch Cards */}
      <section className="contact-branches">
        <div className="container">
          <div className="contact-branches__header reveal">
            <span className="section-tag">📍 Our Locations</span>
            <h2>Visit Our <span className="text-coral">Branches</span></h2>
            <p>Two conveniently located branches serving families across Chennai.</p>
          </div>

          <div className="contact-branches-grid">

            {/* ── TAMBARAM BRANCH ── */}
            <div className="contact-branch-card reveal">
              <div className="contact-branch-card__badge">
                <span aria-hidden="true">📍</span>
                Tambaram Branch
              </div>

              <div className="contact-branch-card__info">
                <div className="contact-branch-card__info-row">
                  <span className="contact-branch-card__info-icon" aria-hidden="true">🏫</span>
                  <div>
                    <strong>Address</strong>
                    <address>
                      {tambaram.address.full}
                    </address>
                  </div>
                </div>

                <div className="contact-branch-card__info-row">
                  <span className="contact-branch-card__info-icon" aria-hidden="true">📞</span>
                  <div>
                    <strong>Phone</strong>
                    <a href={tambaram.phoneLink}>{tambaram.phone}</a>
                  </div>
                </div>

                <div className="contact-branch-card__info-row">
                  <span className="contact-branch-card__info-icon" aria-hidden="true">🕐</span>
                  <div>
                    <strong>Hours</strong>
                    <span>{tambaram.hours.weekdays} · {tambaram.hours.time}</span>
                    <span className="contact-branch-card__closed">Sunday: Closed</span>
                  </div>
                </div>
              </div>

              {/* Tambaram Map */}
              <div className="contact-branch-card__map">
                <iframe
                  src={tambaram.mapsEmbedUrl}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tambaram Branch — Google Maps"
                  aria-label="Map showing Blossom Bud Play School Tambaram branch"
                />
              </div>

              <div className="contact-branch-card__actions">
                <a
                  href="https://maps.app.goo.gl/ACuk8DhbJsHtw9vU7"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Tambaram branch in Google Maps"
                >
                  📍 Open in Google Maps
                </a>
                <a href={tambaram.phoneLink} className="btn btn-secondary" aria-label="Call Tambaram branch">
                  📞 Call Branch
                </a>
              </div>
            </div>

            {/* ── MUDICHUR BRANCH ── */}
            <div className="contact-branch-card reveal reveal-delay-1">
              <div className="contact-branch-card__badge">
                <span aria-hidden="true">📍</span>
                Mudichur Branch
              </div>

              <div className="contact-branch-card__info">
                <div className="contact-branch-card__info-row">
                  <span className="contact-branch-card__info-icon" aria-hidden="true">🏫</span>
                  <div>
                    <strong>Address</strong>
                    <address>
                      {mudichur.address.full}
                    </address>
                  </div>
                </div>

                <div className="contact-branch-card__info-row">
                  <span className="contact-branch-card__info-icon" aria-hidden="true">📞</span>
                  <div>
                    <strong>Phone</strong>
                    <a href={mudichur.phoneLink}>{mudichur.phone}</a>
                  </div>
                </div>

                <div className="contact-branch-card__info-row">
                  <span className="contact-branch-card__info-icon" aria-hidden="true">🕐</span>
                  <div>
                    <strong>Hours</strong>
                    <span>{mudichur.hours.weekdays} · {mudichur.hours.time}</span>
                    <span className="contact-branch-card__closed">Sunday: Closed</span>
                  </div>
                </div>
              </div>

              {/* Mudichur Map */}
              <div className="contact-branch-card__map">
                <iframe
                  src={mudichur.mapsEmbedUrl}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mudichur Branch — Google Maps"
                  aria-label="Map showing Blossom Bud Play School Mudichur branch"
                />
              </div>

              <div className="contact-branch-card__actions">
                <a
                  href={mudichur.mapsUrl}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Mudichur branch in Google Maps"
                >
                  📍 Open in Google Maps
                </a>
                <a href={mudichur.phoneLink} className="btn btn-secondary" aria-label="Call Mudichur branch">
                  📞 Call Branch
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Cards */}
      <section className="contact-cta-section">
        <div className="container contact-cta-section__grid reveal">
          <div className="contact-enquiry__card">
            <span className="contact-enquiry__icon" aria-hidden="true">💌</span>
            <h3>Have Questions?</h3>
            <p>Use our enquiry form and our team will get back to you quickly.</p>
            <Link to="/admissions" className="btn btn-primary">Send an Enquiry</Link>
          </div>
          <div className="contact-enquiry__card contact-enquiry__card--green">
            <span className="contact-enquiry__icon" aria-hidden="true">💬</span>
            <h3>Chat with Us</h3>
            <p>Prefer to message? Reach us instantly on WhatsApp.</p>
            <a
              href={mudichur.whatsappLink}
              className="btn btn-green"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
