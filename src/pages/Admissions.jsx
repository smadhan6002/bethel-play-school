import { Link } from "react-router-dom";
import { useBranch } from "../context/BranchContext";
import { useSEO } from "../hooks/useSEO";
import EnquiryForm from "../components/EnquiryForm";
import "./About.css";
import "./Admissions.css";

export default function Admissions() {
  const { branch } = useBranch();

  useSEO({
    title: "Admissions — Blossom Bud Play School | Mudichur & Tambaram, Chennai",
    description:
      "Enquire about admissions at Blossom Bud Play School in Mudichur and Tambaram, Chennai. Contact our team to learn more about preschool and kindergarten enrollment.",
    canonicalPath: "/admissions",
  });

  return (
    <>
      {/* BreadcrumbList structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://blossombudplay.vercel.app/" },
          { "@type": "ListItem", "position": 2, "name": "Admissions", "item": "https://blossombudplay.vercel.app/admissions" }
        ]
      })}} />

      {/* Page Hero */}
      <section className="page-hero admissions-hero">
        <div className="page-hero__blob" aria-hidden="true" />
        <div className="container page-hero__inner">
          <div className="page-hero__breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>Admissions</span>
          </div>
          <h1>Begin Your Child's <span className="text-coral">Journey</span></h1>
          <p>
            Interested in learning more about Blossom Bud Play School? Get in touch
            with our team to know more about admissions and available learning opportunities.
          </p>
          <div className="admissions-hero__actions">
            <a href={branch.phoneLink} className="btn btn-primary">
              📞 Call Us
            </a>
            <a
              href={branch.whatsappLink}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="admissions-main">
        <div className="container admissions-main__inner">
          <div className="admissions-main__form-card reveal">
            <div className="admissions-main__form-header">
              <h2>Send an Enquiry</h2>
              <p>Fill in the form below and our team will get in touch with you.</p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
