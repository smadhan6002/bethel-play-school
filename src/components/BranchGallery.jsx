import React from "react";
import GalleryGrid from "./GalleryGrid";
import { MUDICHUR_GALLERY, TAMBARAM_GALLERY } from "../data/school";

export default function BranchGallery() {
  return (
    <div className="branch-gallery">
      {/* Tambaram Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-text)' }}>Tambaram Branch</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Glimpses of joy, learning, and growth at our Tambaram Branch campus.
        </p>
        <GalleryGrid images={TAMBARAM_GALLERY} />
      </div>

      <div style={{ height: '1px', background: 'var(--color-border)', margin: '4rem auto', maxWidth: '80%' }}></div>

      {/* Mudichur Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-text)' }}>Mudichur Branch</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Glimpses of joy, learning, and growth at our Mudichur Branch campus.
        </p>
        <GalleryGrid images={MUDICHUR_GALLERY} />
      </div>
    </div>
  );
}
