
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

import {
  BOOKING_WHATSAPP_URL,
  CENTRE_ADDRESS,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
} from "./outcome-aba/constants";

import WhatsAppIcon from "./outcome-aba/WhatsAppIcon";

import "./outcome-aba/OutcomeABA.css";


const services = [
  {
    number: "01",
    title: "ABA Therapy",
    subtitle: "Applied Behaviour Analysis",
    description:
      "Individualised programmes that help children develop communication, social interaction, learning, independence and everyday life skills through positive, meaningful learning experiences.",
    tone: "mint",
    art: "🧩",
  },

  {
    number: "02",
    title: "Speech & Language Therapy",
    subtitle: "Helping Children Find Their Voice",
    description:
      "Supporting children with speech clarity, language development, understanding, expression, social communication and alternative communication methods when appropriate.",
    tone: "peach",
    art: "💬",
  },

  {
    number: "03",
    title: "Occupational Therapy",
    subtitle: "Building Everyday Independence",
    description:
      "Helping children develop fine motor skills, sensory processing, coordination, self-care abilities, attention and participation in everyday activities.",
    tone: "lavender",
    art: "🪁",
  },
];


const benefits = [
  ["🧩", "Autism spectrum-related developmental differences.", "blue"],
  ["💬", "Speech and language delays.", "peach"],
  ["🔊", "Communication difficulties.", "mint"],
  ["🧠", "Attention and learning difficulties.", "peach"],
  ["✋", "Sensory processing challenges.", "pink"],
  ["🏃", "Delays in motor and everyday living skills.", "lavender"],
  ["👨‍👩‍👧", "Social interaction challenges.", "blue"],
  ["📊", "Developmental delays.", "yellow"],
];


const reasons = [
  "Child-centred and individualised therapy.",
  "Qualified and trained professionals.",
  "Integrated ABA, Speech and Occupational Therapy services.",
  "Goal-oriented intervention plans.",
  "Regular parent consultations.",
  "A safe, welcoming and supportive environment.",
];


const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "benefit", label: "Who Can Benefit" },
  { id: "why-us", label: "Why Choose Us" },
];


function Brand({
  onClick,
}: {
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      className="brand"
      href="#home"
      aria-label="JOIS Outcome ABA home"
      onClick={onClick}
    >
      <span className="brand-mark">

        <img
          src="/assets/jois-logo-BUnvOotz.png"
          alt="JOIS Brand Logo"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            objectFit: "contain",
          }}
        />

      </span>

      <span className="brand-divider" />

      <span className="brand-copy">
        <strong>Outcome ABA</strong>

        <small>Child Development and Therapy Centre</small>
      </span>

    </a>
  );
}


function WhatsAppButton({
  children = "Book an Assessment",
  light = false,
}: {
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <a
      className={`button button-whatsapp ${light ? "button-light" : ""}`}
      href={BOOKING_WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon className="wa-icon" />

      {children}
    </a>
  );
}


const OutcomeABA = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState("home");


  useEffect(() => {
    const previousTitle = document.title;

    document.title = "JOIS Outcome ABA | Child Development & Therapy Centre";

    return () => {
      document.title = previousTitle;
    };
  }, []);


  useEffect(() => {

    const handleScroll = () => {

      const scrollPosition = window.scrollY + 140;

      for (let i = navLinks.length - 1; i >= 0; i--) {

        const section = document.getElementById(navLinks[i].id);

        if (section && section.offsetTop <= scrollPosition) {

          setActiveSection(navLinks[i].id);

          break;
        }
      }
    };


    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);


  const handleNavClick = (id: string) => (
    e: MouseEvent<HTMLAnchorElement>
  ) => {

    e.preventDefault();

    setMenuOpen(false);

    if (navLinks.some((link) => link.id === id)) {
      setActiveSection(id);
    }

    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };


  return (

    <div className={`outcome-aba-page${menuOpen ? " menu-open" : ""}`}>

      {/* HEADER */}

      <header className="site-header">

        <div className="header-inner">

          <Brand onClick={handleNavClick("home")} />


          <nav className="main-nav" aria-label="Main navigation">

            {navLinks.map((link) => (

              <a
                key={link.id}
                className={
                  activeSection === link.id ? "active" : undefined
                }
                href={`#${link.id}`}
                onClick={handleNavClick(link.id)}
              >
                {link.label}
              </a>

            ))}

          </nav>


          <WhatsAppButton />


          <button
            type="button"
            className="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            ☰
          </button>

        </div>

      </header>


      {/* HERO SECTION */}

      <section className="hero section-wrap" id="home">

        <div className="hero-copy">

          <span className="eyebrow">
            A little support. A world of possibilities.
          </span>


          <h1>
            ABA Therapy for Children in{" "}
            <span className="highlight">Tamil Nadu</span>
          </h1>


          <p>
            An intervention based on applied behaviour analysis, with
            individual goals for communication, learning and independence.
          </p>


          <div className="hero-actions">

            <WhatsAppButton>
              Book for Assessment
            </WhatsAppButton>


            <a
              className="button button-outline"
              href="#contact"
              onClick={handleNavClick("contact")}
            >
              Talk to Our Team
            </a>

          </div>


          <span className="doodle doodle-rays" aria-hidden="true">
            ✳
          </span>

        </div>


        <div className="hero-photo photo-shape">

          <img
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85"
            alt="Child enjoying a playful learning activity"
          />


          <span className="photo-sticker">
            Every little
            <br />
            milestone matters <b>♡</b>
          </span>

        </div>


        <span className="hero-spark" aria-hidden="true">
          ✦
        </span>

      </section>


      {/* SECTION KICKER */}

      <div className="section-kicker">
        CHILD DEVELOPMENT &amp; THERAPY CENTRE
      </div>


      {/* INTRO SECTION */}

      <section className="intro section-wrap">

        <div className="intro-photo photo-shape">

          <img
            src="https://images.unsplash.com/photo-1566004100631-35d015d6a491?auto=format&fit=crop&w=900&q=85"
            alt="A child taking part in a positive learning activity"
          />

        </div>


        <div className="intro-copy">

          <span className="mini-label">
            Growing together, every day
          </span>


          <h2>
            Helping Every Child{" "}
            <span>Grow, Learn &amp; Thrive.</span>
          </h2>


          <p>
            Every child is unique, and every child&apos;s developmental
            journey is different. We provide personalised, evidence-informed
            therapy programmes that help children build communication,
            social, behavioural, sensory and everyday living skills.
          </p>


          <p>
            Our goal is to empower children, support families and make
            every little milestone count.
          </p>

        </div>


        <span className="intro-star" aria-hidden="true">
          ✧
        </span>

      </section>


      {/* SERVICES SECTION */}

      <section className="services section-wrap" id="services">

        <div className="section-heading">

          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <h2>
            Our Specialised Therapy Services
          </h2>


          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <p>
            We bring together specialised therapies under one roof,
            creating an integrated approach to child development.
          </p>

        </div>

      <div></div>


        <div className="service-grid">

          {services.map((service) => (

            <article
              className={`service-card ${service.tone}`}
              key={service.number}
            >

              <span className="service-number">
                {service.number}
              </span>


              <span className="service-art" aria-hidden="true">
                {service.art}
              </span>


              <h3>
                {service.title}
              </h3>


              <span className="service-subtitle">
                {service.subtitle}
              </span>


              <p>
                {service.description}
              </p>


              <a
                href="#contact"
                className="learn-link"
                onClick={handleNavClick("contact")}
              >
                Know more <span>→</span>
              </a>

            </article>

          ))}

        </div>

      </section>

      <div></div>
      {/* BENEFITS SECTION */}

      <section className="benefits section-wrap" id="benefit">

        <div className="section-heading">

          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <h2>
            Who Can Benefit From Our Services?
          </h2>


          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <p>
            Our therapy programmes support children who may experience:
          </p>

        </div>

        <div></div>


        <div className="benefit-grid">

          {benefits.map(([icon, label, tone]) => (

            <div
              className={`benefit-item ${tone}`}
              key={label}
            >

              <span className="benefit-icon" aria-hidden="true">
                {icon}
              </span>


              <strong>
                {label}
              </strong>

            </div>

          ))}

        </div>


        <p className="note">

          <span>ⓘ</span>

          Every child is different. An individual assessment helps
          determine the most appropriate support.

        </p>

      </section>


      {/* WHY CHOOSE US SECTION */}
      <div></div>

      <section className="why section-wrap" id="why-us">

        <div className="why-copy">

          <div className="section-heading left">

            <span className="heading-spark" aria-hidden="true">
              ✳
            </span>
            

            <h2>
              Why Choose Us?
            </h2>

          </div>


          <div className="reason-grid">

            {reasons.map((reason) => (

              <div className="reason" key={reason}>

                <span>✓</span>


                <p>
                  {reason}
                </p>

              </div>

            ))}

          </div>

        </div>


        <div className="why-photo photo-shape">

          <img
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1100&q=85"
            alt="Family spending a happy moment together"
          />

        </div>

      </section>


      {/* FINAL CTA SECTION */}

      <section className="final-cta section-wrap">

        <span className="cta-doodle" aria-hidden="true">
          ✳
        </span>


        <h2>
          Let&apos;s work together to unlock
          <br />
          your child&apos;s potential.
        </h2>


        <span className="cta-divider" />


        <WhatsAppButton light>
          Book an Assessment
        </WhatsAppButton>


        <span className="cta-star" aria-hidden="true">
          ✦
        </span>

      </section>


      {/* FOOTER */}

      <footer id="contact" className="footer section-wrap">

        <Brand onClick={handleNavClick("home")} />


        <div className="footer-detail">

          <span aria-hidden="true">
            📍
          </span>


          <p>

            <b>Our Centre Address</b>

            <br />

            {CENTRE_ADDRESS}

          </p>

        </div>


        <div className="footer-detail">

          <span aria-hidden="true">
            ☎
          </span>


          <p>

            <b>Phone</b>

            <br />

            <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}>
              {PHONE_DISPLAY}
            </a>

          </p>

        </div>


        <div className="footer-detail">

          <span aria-hidden="true">
            ✉
          </span>


          <p>

            <b>Email</b>

            <br />

            <a href={`mailto:${EMAIL_ADDRESS}`}>
              {EMAIL_ADDRESS}
            </a>

          </p>

        </div>

      </footer>


      {/* COPYRIGHT */}

      <div className="copyright">

        © {new Date().getFullYear()} JOIS Outcome ABA. All rights reserved.

      </div>

    </div>

  );

};


export default OutcomeABA;
