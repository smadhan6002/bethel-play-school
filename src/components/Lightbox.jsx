import { useEffect, useCallback } from "react";
import "./Lightbox.css";

export default function Lightbox({ images, currentIndex, onClose, onNext, onPrev }) {
  const img = images[currentIndex];

  const handleKey = useCallback((e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowRight") onNext();
    if (e.key === "ArrowLeft") onPrev();
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Image: ${img.alt}`}
    >
      {/* Backdrop */}
      <div className="lightbox__backdrop" onClick={onClose} aria-hidden="true" />

      {/* Content */}
      <div className="lightbox__content">
        {/* Close */}
        <button className="lightbox__close" onClick={onClose} aria-label="Close image viewer">
          ✕
        </button>

        {/* Prev */}
        <button
          className="lightbox__arrow lightbox__arrow--prev"
          onClick={onPrev}
          aria-label="Previous image"
        >
          ‹
        </button>

        {/* Image */}
        <div className="lightbox__img-wrap">
          <img
            key={currentIndex}
            src={img.src}
            alt={img.alt}
            className="lightbox__img"
          />
        </div>

        {/* Next */}
        <button
          className="lightbox__arrow lightbox__arrow--next"
          onClick={onNext}
          aria-label="Next image"
        >
          ›
        </button>

        {/* Caption & counter */}
        <div className="lightbox__footer">
          <span className="lightbox__caption">{img.caption}</span>
          <span className="lightbox__counter">
            {currentIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  );
}
