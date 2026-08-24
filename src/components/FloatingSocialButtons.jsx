import "./FloatingSocialButtons.css";

const WHATSAPP_URL = "https://wa.me/919344722396";
const INSTAGRAM_URL = "https://www.instagram.com/blossombudplayschool/";

/* ── Real brand SVG icons ──────────────────────────────────────── */

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="26"
      height="26"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#ffffff"
        d="M16 2C8.27 2 2 8.27 2 16c0 2.44.65 4.73 1.78 6.72L2 30l7.45-1.75A13.94 13.94 0 0016 30c7.73 0 14-6.27 14-14S23.73 2 16 2zm0 25.5a11.44 11.44 0 01-5.83-1.59l-.42-.25-4.42 1.04 1.06-4.3-.28-.44A11.5 11.5 0 1116 27.5zm6.3-8.6c-.34-.17-2.02-.99-2.33-1.1-.31-.12-.54-.17-.77.17-.22.34-.88 1.1-1.07 1.33-.2.23-.4.26-.74.09-.34-.18-1.44-.53-2.74-1.69a10.22 10.22 0 01-1.9-2.36c-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.12-.23.06-.43-.03-.6-.09-.17-.77-1.86-1.06-2.54-.28-.67-.56-.58-.77-.59H9.8c-.2 0-.52.07-.79.37-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.23 5.13 4.53.72.31 1.28.5 1.71.64.72.23 1.38.2 1.9.12.58-.09 2.02-.83 2.3-1.62.28-.8.28-1.48.2-1.62-.09-.14-.31-.23-.65-.4z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width="24"
      height="24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#ffffff"
        d="M16 3c-3.54 0-3.98.01-5.37.08C9.25 3.14 8.3 3.37 7.46 3.71A6.54 6.54 0 005.1 5.1 6.54 6.54 0 003.71 7.46C3.37 8.3 3.14 9.25 3.08 10.63 3.01 12.02 3 12.46 3 16s.01 3.98.08 5.37c.06 1.38.29 2.33.63 3.17A6.54 6.54 0 005.1 26.9a6.54 6.54 0 002.36 1.39c.84.34 1.79.57 3.17.63C12.02 28.99 12.46 29 16 29s3.98-.01 5.37-.08c1.38-.06 2.33-.29 3.17-.63A6.54 6.54 0 0026.9 26.9a6.54 6.54 0 001.39-2.36c.34-.84.57-1.79.63-3.17C28.99 19.98 29 19.54 29 16s-.01-3.98-.08-5.37c-.06-1.38-.29-2.33-.63-3.17A6.54 6.54 0 0026.9 5.1a6.54 6.54 0 00-2.36-1.39c-.84-.34-1.79-.57-3.17-.63C19.98 3.01 19.54 3 16 3zm0 2.34c3.48 0 3.89.01 5.27.08 1.27.06 1.96.27 2.42.45.61.24 1.04.52 1.5.98.46.46.74.89.98 1.5.18.46.39 1.15.45 2.42.07 1.38.08 1.79.08 5.27s-.01 3.89-.08 5.27c-.06 1.27-.27 1.96-.45 2.42a4.03 4.03 0 01-.98 1.5 4.03 4.03 0 01-1.5.98c-.46.18-1.15.39-2.42.45-1.38.07-1.79.08-5.27.08s-3.89-.01-5.27-.08c-1.27-.06-1.96-.27-2.42-.45a4.03 4.03 0 01-1.5-.98 4.03 4.03 0 01-.98-1.5c-.18-.46-.39-1.15-.45-2.42C5.35 19.89 5.34 19.48 5.34 16s.01-3.89.08-5.27c.06-1.27.27-1.96.45-2.42.24-.61.52-1.04.98-1.5a4.03 4.03 0 011.5-.98c.46-.18 1.15-.39 2.42-.45C12.11 5.35 12.52 5.34 16 5.34zM16 9.3a6.7 6.7 0 100 13.4A6.7 6.7 0 0016 9.3zm0 2.34a4.36 4.36 0 110 8.72 4.36 4.36 0 010-8.72zm6.96-4.18a1.57 1.57 0 100 3.14 1.57 1.57 0 000-3.14z"
      />
    </svg>
  );
}

/* ── Component ──────────────────────────────────────────────────── */

export default function FloatingSocialButtons() {
  return (
    <div className="fsb-stack" aria-label="Social media quick links">
      {/* Instagram */}
      <a
        id="floating-instagram-btn"
        href={INSTAGRAM_URL}
        className="fsb-btn fsb-btn--instagram"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Blossom Bud Play School on Instagram"
        title="Follow us on Instagram"
      >
        <InstagramIcon />
      </a>

      {/* WhatsApp */}
      <a
        id="floating-whatsapp-btn"
        href={WHATSAPP_URL}
        className="fsb-btn fsb-btn--whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Blossom Bud Play School on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
