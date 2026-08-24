import { Link } from "react-router-dom";
import { useBranch } from "../context/BranchContext";
import { useSEO } from "../hooks/useSEO";
import SectionHeader from "../components/SectionHeader";
import FeatureCard from "../components/FeatureCard";
import "./About.css";

export default function About() {
  const { branch, BRANCHES } = useBranch();

  useSEO({
    title: "About Blossom Bud Play School | Early Learning in Chennai",
    description:
      "Learn about Blossom Bud Play School — a warm and nurturing kindergarten and play school serving families in Mudichur and Tambaram, Chennai, Tamil Nadu.",
    canonicalPath: "/about",
  });

  return (
    <>
      {/* BreadcrumbList structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://blossombudplay.vercel.app/" },
          { "@type": "ListItem", "position": 2, "name": "About", "item": "https://blossombudplay.vercel.app/about" }
        ]
      })}} />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__blob" aria-hidden="true" />
        <div className="container page-hero__inner">
          <div className="page-hero__breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>About</span>
          </div>
          <h1>About <span className="text-coral">Blossom Bud</span></h1>
          <p>Learn about our warm and welcoming play school — proudly serving Chennai families.</p>
        </div>
      </section>

      {/* Main About */}
      <section className="about-main">
        <div className="container about-main__inner">
          <div className="about-main__img-col reveal">
            <img
              src="/images/Tambaram branch/IMG_20260819_181429.jpg"
              alt="Children learning at Blossom Bud Play School"
              className="about-main__img"
              loading="lazy"
            />
          </div>

          <div className="about-main__content">
            <div className="section-tag reveal">Welcome</div>
            <h2 className="reveal reveal-delay-1">Welcome to Blossom Bud Play School</h2>
            <p className="reveal reveal-delay-2">
              Blossom Bud Play School is a kindergarten and play school serving Chennai families.
              We are committed to creating a warm and welcoming environment where young children
              can begin their learning journey in a safe, nurturing and joyful space.
            </p>
            <p className="reveal reveal-delay-2">
              We believe that the early years of a child's education are among
              the most important. Our child-friendly approach is centered on
              encouraging curiosity, creativity and confidence — giving every
              young learner the best possible start.
            </p>
            <p className="reveal reveal-delay-3">
              Parents who choose Blossom Bud can feel confident that their
              child is in a caring environment designed specifically for young
              learners, where every day is a new opportunity to grow, discover
              and make happy memories.
            </p>

            <div className="about-main__contact reveal reveal-delay-4">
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
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="container">
          <SectionHeader
            tag="Our Values"
            title="What We Stand For"
            subtitle="At Blossom Bud, everything we do is guided by a commitment to the wellbeing and joy of every child."
          />
          <div className="about-values__grid">
            <FeatureCard icon="🌈" title="Joyful Learning" description="We create an environment where learning is fun, engaging and full of wonder — because happy children learn best." color="coral" delay={0} />
            <FeatureCard icon="🤝" title="Caring Environment" description="Every child at Blossom Bud is welcomed, valued and supported. We take our responsibility to young learners seriously." color="yellow" delay={100} />
            <FeatureCard icon="🌱" title="Early Development" description="The early years are foundational. We support age-appropriate growth through thoughtful, child-centred experiences." color="green" delay={200} />
            <FeatureCard icon="⭐" title="Happy Beginnings" description="A child's first educational experience shapes their relationship with learning forever. We make it positive and memorable." color="sky" delay={300} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container text-center">
          <h2 className="reveal">Ready to Visit Us?</h2>
          <p className="reveal reveal-delay-1">
            We'd love to welcome you and your child to Blossom Bud Play School.
            Get in touch to learn more.
          </p>
          <div className="about-cta__actions reveal reveal-delay-2">
            <Link to="/admissions" className="btn btn-primary btn-lg">Enquire Now</Link>
            <a href={BRANCHES.tambaram.mapsUrl} className="btn btn-secondary btn-lg" target="_blank" rel="noopener noreferrer">Get Directions</a>
          </div>
        </div>
      </section>
    </>
  );
}
