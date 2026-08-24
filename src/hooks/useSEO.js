import { useEffect } from "react";

const SITE_URL = "https://blossombudplay.vercel.app";
const SITE_NAME = "Blossom Bud Play School";
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/BLOSSOM%20LOGO.png`;

/**
 * useSEO — lightweight per-page SEO hook.
 *
 * Sets document <title>, <meta name="description">, <link rel="canonical">,
 * Open Graph tags, and Twitter Card tags without any external dependency.
 *
 * @param {Object} config
 * @param {string} config.title           - Full page title
 * @param {string} config.description     - Meta description (155–160 chars ideal)
 * @param {string} [config.canonicalPath] - URL path e.g. "/about" (default "/")
 * @param {string} [config.ogImage]       - Absolute image URL for OG/Twitter preview
 * @param {string} [config.ogType]        - OG type (default "website")
 */
export function useSEO({
  title,
  description,
  canonicalPath = "/",
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
} = {}) {
  useEffect(() => {
    // ── <title> ──────────────────────────────────────────────────
    const prevTitle = document.title;
    if (title) document.title = title;

    // ── Helper: set / create a <meta> tag ────────────────────────
    function setMeta(selector, value) {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        // Parse attribute key+value from selector string
        const match = selector.match(/\[(\w+[:\w]*)="([^"]+)"\]/);
        if (match) el.setAttribute(match[1], match[2]);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    }

    // ── Helper: set / create a <link> tag ───────────────────────
    function setLink(rel, href) {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    }

    const fullCanonical =
      canonicalPath === "/"
        ? `${SITE_URL}/`
        : `${SITE_URL}${canonicalPath}`;

    // ── Description ──────────────────────────────────────────────
    if (description) {
      setMeta('meta[name="description"]', description);
    }

    // ── Canonical ────────────────────────────────────────────────
    setLink("canonical", fullCanonical);

    // ── Open Graph ───────────────────────────────────────────────
    setMeta('meta[property="og:title"]', title || SITE_NAME);
    setMeta('meta[property="og:description"]', description || "");
    setMeta('meta[property="og:url"]', fullCanonical);
    setMeta('meta[property="og:image"]', ogImage);
    setMeta('meta[property="og:type"]', ogType);
    setMeta('meta[property="og:site_name"]', SITE_NAME);

    // ── Twitter / X Card ─────────────────────────────────────────
    setMeta('meta[name="twitter:card"]', "summary_large_image");
    setMeta('meta[name="twitter:title"]', title || SITE_NAME);
    setMeta('meta[name="twitter:description"]', description || "");
    setMeta('meta[name="twitter:image"]', ogImage);

    // ── Cleanup: restore previous title on unmount ───────────────
    return () => {
      document.title = prevTitle;
    };
  }, [title, description, canonicalPath, ogImage, ogType]);
}
