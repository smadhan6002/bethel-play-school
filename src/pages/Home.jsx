import { Link } from "react-router-dom";

import { GALLERY_IMAGES } from "../data/school";
import { useBranch } from "../context/BranchContext";
import { useSEO } from "../hooks/useSEO";
import SectionHeader from "../components/SectionHeader";
import FeatureCard from "../components/FeatureCard";
import GalleryGrid from "../components/GalleryGrid";

import "./Home.css";
import "./Home-extra.css";

export default function Home() {
  const { branch, BRANCHES } = useBranch();

  useSEO({
    title: "Blossom Bud Play School | Preschool & Kindergarten in Mudichur & Tambaram, Chennai",
    description:
      "Blossom Bud Play School offers joyful early learning, preschool and kindergarten education for children in Mudichur and Tambaram, Chennai, Tamil Nadu.",
    canonicalPath: "/",
  });

  return (
    <>
      {/* ====== HERO ====== */}
      <section className="hero" aria-label="Welcome to Blossom Bud Play School">
        {/* Decorative blobs */}
        <div className="hero__blob hero__blob--1" aria-hidden="true" />
        <div className="hero__blob hero__blob--2" aria-hidden="true" />
        <div className="hero__dots hero__dots--tr" aria-hidden="true" />
        <div className="hero__dots hero__dots--bl" aria-hidden="true" />

        <div className="container hero__inner">
          {/* Text column */}
          <div className="hero__content">
            <h1 className="hero__headline animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Where Little Minds{" "}
              <span className="hero__headline-highlight">Bloom</span>
            </h1>

            <p className="hero__subtext animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Blossom Bud Play School provides a warm and welcoming environment
              where young children can begin their learning journey through care,
              curiosity and joyful discovery.
            </p>

            <div className="hero__actions animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link to="/admissions" className="btn btn-primary btn-lg">
                Enquire Now
              </Link>
              <a
                href={BRANCHES.tambaram.mapsUrl}
                className="btn btn-secondary btn-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Us
              </a>
            </div>

          </div>

          {/* Image column */}
          <div className="hero__visual animate-float">
            <div className="hero__img-frame">
              <img
                src="/images/hero.jpeg"
                alt="Children participating in activities at Blossom Bud Play School"
                className="hero__img hero__img--fixed"
                loading="eager"
              />
            </div>
            {/* Floating badges */}
            <div className="hero__float-badge hero__float-badge--1" aria-hidden="true">
              <span>🎨</span>
              <span>Creative Play</span>
            </div>
            <div className="hero__float-badge hero__float-badge--2" aria-hidden="true">
              <span>📚</span>
              <span>Early Learning</span>
            </div>
            {/* Decorative shapes */}
            <div className="hero__deco-star hero__deco-star--1" aria-hidden="true">✦</div>
            <div className="hero__deco-star hero__deco-star--2" aria-hidden="true">✦</div>
            <div className="hero__deco-ring" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ====== ABOUT SNIPPET ====== */}
      <section className="about-snippet">
        <div className="container about-snippet__inner">
          <div className="about-snippet__visual reveal">
            <img
              src="/images/Mudichur branch/Screenshot_20260819_182109.jpg"
              alt="Children learning at Blossom Bud Play School"
              className="about-snippet__img"
              loading="lazy"
            />
            <div className="about-snippet__img-badge" aria-hidden="true">
              <span>🌸</span>
              <span>Early Learning</span>
            </div>
          </div>
          <div className="about-snippet__content">
            <div className="section-tag reveal">About Us</div>
            <h2 className="reveal reveal-delay-1">
              Welcome to Blossom Bud Play School
            </h2>
            <p className="reveal reveal-delay-2">
              Blossom Bud Play School is a kindergarten and play school creating
              a warm and welcoming environment for young children and families
              across Chennai.
            </p>
            <p className="reveal reveal-delay-2">
              We believe every child's first steps into education should be filled
              with joy, curiosity, and discovery. Our child-friendly environment
              is designed to nurture young learners and give parents the
              confidence that their child is in caring hands.
            </p>
            <div className="about-snippet__values reveal reveal-delay-3">
              {[
                { icon: "🌱", text: "Early Development" },
                { icon: "💛", text: "Caring Environment" },
                { icon: "🔍", text: "Curious Minds" },
                { icon: "🌟", text: "Happy Beginnings" },
              ].map((v) => (
                <div key={v.text} className="about-snippet__value">
                  <span aria-hidden="true">{v.icon}</span>
                  <span>{v.text}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn btn-primary reveal reveal-delay-4">
              Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* ====== WHY BLOSSOM BUD ====== */}
      <section className="why-us">
        <div className="container">
          <SectionHeader
            tag="Why Choose Us"
            title="Why Parents Choose Blossom Bud"
            subtitle="We're committed to making your child's first educational experience joyful, caring and memorable."
          />
          <div className="why-us__grid">
            <FeatureCard
              icon="🌈"
              title="Joyful Learning"
              description="We encourage children to discover and learn through curiosity, play and age-appropriate activities that spark imagination."
              color="coral"
              delay={0}
            />
            <FeatureCard
              icon="🤝"
              title="Caring Environment"
              description="A warm and welcoming atmosphere where every child feels safe, valued and ready to explore their world."
              color="yellow"
              delay={100}
            />
            <FeatureCard
              icon="🌱"
              title="Early Development"
              description="Supporting children's early learning journey through experiences that are thoughtfully designed for their age and stage."
              color="green"
              delay={200}
            />
            <FeatureCard
              icon="⭐"
              title="Happy Beginnings"
              description="Making the very first steps into education positive and memorable — building confidence that lasts a lifetime."
              color="sky"
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* ====== PROGRAMS PREVIEW ====== */}
      <section className="programs-preview">
        <div className="container">
          <SectionHeader
            tag="Learning"
            tagColor="green"
            title="Learning &amp; Growing Together"
            subtitle="Explore the learning opportunities available at Blossom Bud Play School."
          />
          <div className="programs-preview__card reveal">
            <div className="programs-preview__img-wrap">
              <img
                src="/images/Tambaram branch/IMG_20260819_181645.jpg"
                alt="Children engaged in a creative learning activity"
                loading="lazy"
              />
            </div>
            <div className="programs-preview__content">
              <span className="programs-preview__tag">Our Program</span>
              <h3>Kindergarten / Play School</h3>
              <p>
                A welcoming early-learning environment designed to help young
                children begin their educational journey through age-appropriate
                experiences and joyful discovery.
              </p>
              <Link to="/admissions" className="btn btn-primary">
                Enquire About Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====== LEARNING EXPERIENCE (Activities - 4.jpeg) ====== */}
      <section className="learning-exp">
        <div className="container">
          <SectionHeader
            tag="Our Approach"
            tagColor="sky"
            title="Little Steps. Big Discoveries."
            subtitle="Every day at Blossom Bud is a new adventure in learning, creating and growing."
          />
          <div className="learning-exp__inner reveal">
            <div className="learning-exp__image">
              <img src="/images/Mudichur branch/Screenshot_20260819_182238.jpg" alt="Child participating in a learning activity" loading="lazy" />
            </div>
            <div className="learning-exp__content">
              <h3>Engaging Young Minds</h3>
              <p>Our activities are designed to foster:</p>
              <ul className="learning-exp__list">
                <li><span><strong>Creativity:</strong> Expressing ideas through art and play.</span></li>
                <li><span><strong>Exploration:</strong> Discovering the world around them.</span></li>
                <li><span><strong>Learning:</strong> Foundational skills in a joyful setting.</span></li>
                <li><span><strong>Child Engagement:</strong> Active participation in every activity.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====== PLAY / FACILITIES (Environment - 5.jpeg) ====== */}
      <section className="facilities">
        <div className="container">
          <div className="facilities__card reveal">
            <div className="facilities__image">
              <img src="/images/Tambaram branch/IMG_20260819_181444.jpg" alt="Child enjoying a play-based activity" loading="lazy" />
              <div className="facilities__badge">Joyful Learning Environment</div>
            </div>
            <div className="facilities__content">
              <h3>A Space Designed for Joy</h3>
              <p>
                Our play school environment is carefully crafted to be a safe,
                welcoming, and inspiring place for your child to learn and play.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====== GALLERY PREVIEW ====== */}
      <section className="gallery-preview">
        <div className="container">
          <SectionHeader
            tag="Gallery"
            tagColor="yellow"
            title="Moments of Joy &amp; Discovery"
            subtitle="A glimpse into the happy learning moments at Blossom Bud."
          />
          <GalleryGrid images={GALLERY_IMAGES} limit={6} />
          <div className="gallery-preview__cta">
            <Link to="/gallery" className="btn btn-secondary">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* ====== ADMISSIONS CTA ====== */}
      <section className="admissions-cta" aria-label="Start your child's journey">
        <div className="admissions-cta__blob" aria-hidden="true" />
        <div className="container admissions-cta__inner">
          <div className="admissions-cta__content reveal">
            <span className="admissions-cta__emoji" aria-hidden="true">🌸</span>
            <h2>Begin Your Child's Journey With Blossom Bud</h2>
            <p>
              Interested in learning more about Blossom Bud Play School? Get in
              touch with our team to know more about admissions and available
              learning opportunities.
            </p>
            <div className="admissions-cta__actions">
              <Link to="/admissions" className="btn btn-white btn-lg">
                Enquire Now
              </Link>
              <a href={branch.phoneLink} className="btn btn-secondary btn-lg admissions-cta__call-btn">
                Call Us
              </a>
              <a
                href={BRANCHES.tambaram.mapsUrl}
                className="btn btn-secondary btn-lg admissions-cta__call-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
