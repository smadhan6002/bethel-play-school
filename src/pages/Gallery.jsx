import React from "react";
import { useSEO } from "../hooks/useSEO";
import SectionHeader from "../components/SectionHeader";
import BranchGallery from "../components/BranchGallery";

export default function Gallery() {
  useSEO({
    title: "Gallery — Blossom Bud Play School | Mudichur & Tambaram, Chennai",
    description:
      "Photos and happy learning moments from Blossom Bud Play School's branches in Mudichur and Tambaram, Chennai. See our vibrant play school environment.",
    canonicalPath: "/gallery",
  });

  return (
    <div className="gallery-page" style={{ padding: 'var(--section-py) 0', background: 'var(--color-bg)' }}>
      {/* BreadcrumbList structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://blossombudplay.vercel.app/" },
          { "@type": "ListItem", "position": 2, "name": "Gallery", "item": "https://blossombudplay.vercel.app/gallery" }
        ]
      })}} />

      <div className="container">
        {/* Visually hidden h1 for correct heading hierarchy — does not change visual design */}
        <h1 className="sr-only">Gallery — Blossom Bud Play School, Mudichur &amp; Tambaram</h1>
        <SectionHeader
          tag="Our Gallery"
          tagColor="sky"
          title="Moments of Joy & Discovery"
          subtitle="Explore the vibrant and happy learning environment at Blossom Bud Play School across our branches."
        />
        <BranchGallery />
      </div>
    </div>
  );
}
