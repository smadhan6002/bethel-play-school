import { useEffect } from "react";

/**
 * Attaches an IntersectionObserver to all .reveal elements in the document.
 * Should be mounted once at the App level.
 */
export default function useReveal() {
  useEffect(() => {
    const activate = () => {
      const els = document.querySelectorAll(".reveal:not(.visible)");
      if (!els.length) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px 50px 0px" }
      );

      els.forEach((el) => observer.observe(el));
      return observer;
    };

    // Small delay to allow DOM to settle after route change
    const timer = setTimeout(() => {
      const obs = activate();
      return () => obs && obs.disconnect();
    }, 50);

    return () => clearTimeout(timer);
  });
}
