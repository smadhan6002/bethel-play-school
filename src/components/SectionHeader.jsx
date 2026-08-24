import { useEffect, useRef } from "react";
import "./SectionHeader.css";

export default function SectionHeader({ tag, tagColor = "", title, subtitle, centered = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`section-header reveal${centered ? " text-center" : ""}`} ref={ref}>
      {tag && <span className={`section-tag${tagColor ? ` ${tagColor}` : ""}`}>{tag}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
