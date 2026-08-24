import { useEffect, useRef } from "react";
import "./FeatureCard.css";

export default function FeatureCard({ icon, title, description, color = "coral", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`feature-card reveal feature-card--${color}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="feature-card__icon" aria-hidden="true">{icon}</div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__desc">{description}</p>
    </div>
  );
}
