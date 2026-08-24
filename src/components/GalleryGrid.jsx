import React, { useState } from "react";

export default function GalleryGrid({ images = [], limit, reverse = false }) {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const displayImages = limit ? images.slice(0, limit) : images;

  if (!displayImages || displayImages.length === 0) {
    return null;
  }

  // Duplicate images for seamless infinite scroll
  const scrollImages = [...displayImages, ...displayImages];

  return (
    <>
      <div style={{ position: 'relative', margin: '2rem 0', width: '100%', overflow: 'hidden' }}>
        <div 
          className={`gallery-marquee ${reverse ? 'gallery-marquee-reverse' : ''}`}
          style={{ 
            display: 'flex', 
            gap: '1.5rem',
            width: 'max-content',
          }}
        >
          {scrollImages.map((img, index) => (
            <div 
              key={index} 
              className="gallery-grid__item" 
              style={{ 
                flex: '0 0 auto', 
                position: 'relative', 
                overflow: 'hidden', 
                borderRadius: '1.5rem', 
                cursor: 'pointer', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)' 
              }}
              onClick={() => setSelectedImage(img)}
            >
              <img 
                src={img.src} 
                alt={img.alt || img.caption} 
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                className="gallery-grid__img"
              />
              {img.caption && (
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: 'white', fontWeight: 600 }}>
                  {img.caption}
                </div>
              )}
            </div>
          ))}
        </div>

        <style>{`
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50% - 0.75rem)); }
          }
          @keyframes scroll-right {
            0% { transform: translateX(calc(-50% - 0.75rem)); }
            100% { transform: translateX(0); }
          }
          
          .gallery-grid__item {
            width: 300px;
            height: 250px;
          }
          
          @media (max-width: 768px) {
            .gallery-grid__item {
              width: 220px;
              height: 180px;
            }
          }
          
          .gallery-marquee {
            animation: scroll-left 120s linear infinite;
          }
          
          .gallery-marquee-reverse {
            animation: scroll-right 120s linear infinite;
          }
          
          .gallery-marquee:hover {
            animation-play-state: paused;
          }
          
          .gallery-grid__img:hover {
            transform: scale(1.05);
          }
        `}</style>
      </div>

      {/* Modal for full view */}
      {selectedImage && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }} onClick={() => setSelectedImage(null)}>
          <button style={{ position: 'absolute', top: '1rem', right: '2rem', background: 'none', border: 'none', color: 'white', fontSize: '3rem', cursor: 'pointer' }} onClick={() => setSelectedImage(null)}>
            &times;
          </button>
          <img src={selectedImage.src} alt={selectedImage.alt} style={{ maxHeight: '90vh', maxWidth: '100%', objectFit: 'contain', borderRadius: '0.5rem' }} />
          {selectedImage.caption && (
            <div style={{ position: 'absolute', bottom: '2rem', color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedImage.caption}</div>
          )}
        </div>
      )}
    </>
  );
}
