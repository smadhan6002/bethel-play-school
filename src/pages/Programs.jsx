import { Link } from "react-router-dom";
import { SCHOOL } from "../data/school";
import { useSEO } from "../hooks/useSEO";
import SectionHeader from "../components/SectionHeader";
import "./About.css";
import "./Programs.css";

export default function Programs() {
  useSEO({
    title: "Programs — Blossom Bud Play School | Kindergarten & Play School in Chennai",
    description:
      "Explore the kindergarten and play school programs at Blossom Bud Play School in Mudichur and Tambaram, Chennai. Joyful early learning for young children.",
    canonicalPath: "/programs",
  });

  return (
    <>
      {/* BreadcrumbList structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://blossombudplay.vercel.app/" },
          { "@type": "ListItem", "position": 2, "name": "Programs", "item": "https://blossombudplay.vercel.app/programs" }
        ]
      })}} />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="page-hero__blob" aria-hidden="true" />
        <div className="container page-hero__inner">
          <div className="page-hero__breadcrumb">
            <Link to="/">Home</Link> <span>›</span> <span>Programs</span>
          </div>
          <h1>Our <span className="text-coral">Programs</span></h1>
          <p>Explore the learning opportunities available at Blossom Bud Play School.</p>
        </div>
      </section>

      {/* Main program card */}
      <section className="programs-main">
        <div className="container">
          <SectionHeader
            tag="Learning"
            tagColor="green"
            title="Learning & Growing Together"
            subtitle="Blossom Bud Play School is a registered kindergarten and play school in Mudichur, Chennai."
          />

          <div className="programs-main__card reveal">
            <div className="programs-main__card-img">
              <img
                src="/images/Tambaram branch/IMG_20260819_181645.jpg"
                alt="Children engaged in a creative learning activity"
                loading="lazy"
              />
              <div className="programs-main__card-badge">
                <span>🌸</span> Our Primary Program
              </div>
            </div>
            <div className="programs-main__card-content">
              <h2>Kindergarten / Play School</h2>
              <p>
                A welcoming early-learning environment designed to help young
                children begin their educational journey through age-appropriate
                experiences and joyful discovery.
              </p>
              <p>
                At Blossom Bud, we understand that every child is unique. Our
                play school environment is designed to nurture each child's
                natural curiosity and love of learning in a safe, supportive
                and cheerful setting.
              </p>
              <div className="programs-main__features">
                {[
                  { icon: "🌈", text: "Age-appropriate learning experiences" },
                  { icon: "💛", text: "Warm and nurturing environment" },
                  { icon: "🎨", text: "Creative and play-based activities" },
                  { icon: "🤝", text: "Supportive learning community" },
                ].map((f) => (
                  <div key={f.text} className="programs-main__feature">
                    <span aria-hidden="true">{f.icon}</span>
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>
              <Link to="/admissions" className="btn btn-primary btn-lg">
                Enquire About Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Learning approach */}
      <section className="programs-approach">
        <div className="container">
          <SectionHeader
            tag="Our Approach"
            tagColor="sky"
            title="Little Steps. Big Discoveries."
            subtitle="Every day at Blossom Bud is a new adventure in learning, creating and growing."
          />
          <div className="programs-approach__grid">
            {[
              { icon: "🔍", label: "Explore", desc: "Encouraging children to notice, question and engage with the world around them.", bg: "coral" },
              { icon: "💡", label: "Discover", desc: "Creating moments of wonder and understanding through hands-on experiences.", bg: "yellow" },
              { icon: "🎨", label: "Create", desc: "Expressing ideas through art, play and imagination in a supportive space.", bg: "green" },
              { icon: "🌱", label: "Grow", desc: "Building confidence, friendships and a love of learning that lasts.", bg: "sky" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`programs-approach__card programs-approach__card--${item.bg} reveal`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="programs-approach__icon" aria-hidden="true">{item.icon}</div>
                <h3>{item.label}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs note */}
      <section className="programs-note">
        <div className="container">
          <div className="programs-note__card reveal">
            <span className="programs-note__icon" aria-hidden="true">💬</span>
            <div>
              <h3>Want to Know More?</h3>
              <p>
                For information about available programs, timings, age eligibility and
                admissions, please get in touch directly with Blossom Bud Play School.
                Our team will be happy to answer all your questions.
              </p>
              <div className="programs-note__actions">
                <Link to="/admissions" className="btn btn-primary">Enquire Now</Link>
                <a href={SCHOOL.phoneLink} className="btn btn-secondary">Call Us</a>
                <a
                  href={SCHOOL.whatsappLink}
                  className="btn btn-green"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
