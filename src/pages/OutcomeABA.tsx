
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

import {
  BOOKING_WHATSAPP_URL,
  CENTRE_ADDRESS,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
} from "./outcome-aba/constants";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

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


const journeySteps = [
  {
    number: "01",
    icon: "🤝",
    tone: "mint",
    title: "Initial Consultation",
    description:
      "We start by listening to your questions and learning about your child's strengths, routines and priorities.",
  },
  {
    number: "02",
    icon: "🧸",
    tone: "blue",
    title: "Individual Assessment",
    description:
      "A warm, play-based evaluation helps us understand communication, social, sensory and everyday living skills.",
  },
  {
    number: "03",
    icon: "📝",
    tone: "peach",
    title: "Personalised Plan",
    description:
      "Together with parents, we create clear, achievable goals tailored to your child's pace and developmental needs.",
  },
  {
    number: "04",
    icon: "🌟",
    tone: "lavender",
    title: "Sessions & Progress",
    description:
      "Consistent therapy sessions paired with regular parent consultations and practical strategies to practise at home.",
  },
];


const focusHighlights = [
  {
    badge: "1:1",
    title: "Individualised Attention",
    description:
      "Every session is shaped around your child's unique learning style, comfort level and strengths.",
  },
  {
    badge: "3-in-1",
    title: "Integrated Care Team",
    description:
      "ABA, Speech & Language and Occupational Therapy coordinated under one roof for consistent growth.",
  },
  {
    badge: "Parents",
    title: "Collaborative Guidance",
    description:
      "Regular check-ins help families stay informed and feel confident supporting skills during daily routines.",
  },
  {
    badge: "Safe",
    title: "Welcoming Spaces",
    description:
      "Thoughtful, positive and encouraging environments where children feel understood and ready to explore.",
  },
];


const skillChips = [
  "💬 Communication & Expression",
  "🤗 Social & Play Skills",
  "⚖️ Sensory & Motor Balance",
  "🧼 Self-Care & Daily Routines",
  "🎯 Attention & Focus",
  "🎒 School Readiness",
];


const faqs = [
  {
    question: "How do I know which therapy my child needs?",
    answer:
      "You don't have to decide alone. An initial individual assessment helps our team understand your child's strengths and challenges, so we can recommend the most suitable combination of ABA, Speech & Language, or Occupational Therapy.",
  },
  {
    question: "What happens during the first assessment?",
    answer:
      "We spend time speaking with parents about daily routines and goals, while gently engaging your child in age-appropriate play and communication activities to observe where support will help most.",
  },
  {
    question: "Are parents involved in the therapy process?",
    answer:
      "Yes — parents are vital partners in every child's progress. We hold regular consultations to share updates, celebrate milestones and offer simple strategies you can use comfortably at home.",
  },
  {
    question: "Can my child receive more than one therapy at the centre?",
    answer:
      "Yes. Because ABA, Speech & Language and Occupational Therapy are available under one roof, our professionals can align goals across sessions for a smoother, integrated experience.",
  },
  {
    question: "How are therapy goals decided and reviewed?",
    answer:
      "Goals are set collaboratively based on your child's assessment and family priorities, focusing on meaningful everyday skills. Plans are reviewed regularly so they grow alongside your child.",
  },
  {
    question: "How do I book an assessment?",
    answer:
      "Simply click any \"Book an Assessment\" button on this page or reach out to our team via phone or email listed in the contact section below, and we will gladly guide you through available times.",
  },
];


const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "benefit", label: "Who Can Benefit" },
  { id: "why-us", label: "Why Choose Us" },
  { id: "faq", label: "FAQ" },
];


function Brand({
  onClick,
  reveal,
  revealDelay,
}: {
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  reveal?: string;
  revealDelay?: string;
}) {
  return (
    <a
      className="brand"
      href="#home"
      aria-label="JOIS Outcome ABA home"
      onClick={onClick}
      data-reveal={reveal}
      style={
        revealDelay ? ({ "--reveal-delay": revealDelay } as CSSProperties) : undefined
      }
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

  const pageRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [activeSection, setActiveSection] = useState("home");

  const [openFaq, setOpenFaq] = useState<number | null>(0);


  useEffect(() => {
    const previousTitle = document.title;

    document.title = "JOIS Outcome ABA | Child Development & Therapy Centre";

    return () => {
      document.title = previousTitle;
    };
  }, []);


  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 24);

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


  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const revealEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    root.classList.add("reveal-ready");

    const showIfVisible = (el: HTMLElement) => {
      if (
        !el.classList.contains("is-visible") &&
        el.getBoundingClientRect().top < window.innerHeight + 60
      ) {
        el.classList.add("is-visible");
        observer.unobserve(el);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 40) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    const onScrollReveal = () => revealEls.forEach(showIfVisible);
    window.addEventListener("scroll", onScrollReveal, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollReveal);
      root.classList.remove("reveal-ready");
    };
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

    <div
      ref={pageRef}
      className={`outcome-aba-page${menuOpen ? " menu-open" : ""}`}
    >

      {/* HEADER */}

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>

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

          <div className="photo-frame">

            <img
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85"
              alt="Child enjoying a playful learning activity"
            />

          </div>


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

      <div className="section-kicker" data-reveal="zoom">
        CHILD DEVELOPMENT &amp; THERAPY CENTRE
      </div>


      {/* INTRO SECTION */}

      <section className="intro section-wrap">

        <div className="intro-photo photo-shape" data-reveal="left">

          <img
            src="https://images.unsplash.com/photo-1566004100631-35d015d6a491?auto=format&fit=crop&w=900&q=85"
            alt="A child taking part in a positive learning activity"
          />

        </div>


        <div
          className="intro-copy"
          data-reveal="right"
          style={{ "--reveal-delay": "100ms" } as CSSProperties}
        >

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

        <div className="section-heading" data-reveal="up">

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



        <div className="service-grid">

          {services.map((service, index) => (

            <article
              className={`service-card ${service.tone}`}
              key={service.number}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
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

      {/* HOW OUR THERAPY JOURNEY WORKS */}

      <section className="journey section-wrap" id="journey">

        <div className="section-heading" data-reveal="up">

          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <h2>
            How Our Therapy Journey Works
          </h2>


          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <p>
            A calm, step-by-step process designed around your child&apos;s comfort
            and your family&apos;s goals.
          </p>

        </div>


        <div className="journey-grid">

          {journeySteps.map((step, index) => (

            <article
              className={`journey-step ${step.tone}`}
              key={step.number}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
            >

              <div className="journey-icon-wrap" aria-hidden="true">
                {step.icon}
                <span className="journey-num">{step.number}</span>
              </div>


              <h3>
                {step.title}
              </h3>


              <p>
                {step.description}
              </p>

            </article>

          ))}

        </div>

      </section>

      {/* BENEFITS SECTION */}

      <section className="benefits section-wrap" id="benefit">

        <div className="section-heading" data-reveal="up">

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

  

        <div className="benefit-grid">

          {benefits.map(([icon, label, tone], index) => (

            <div
              className={`benefit-item ${tone}`}
              key={label}
              data-reveal="zoom"
              style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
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


        <p
          className="note"
          data-reveal="up"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >

          <span>ⓘ</span>

          Every child is different. An individual assessment helps
          determine the most appropriate support.

        </p>

      </section>


      {/* WHY CHOOSE US SECTION */}

      <section className="why section-wrap" id="why-us">

        <div className="why-copy">

          <div className="section-heading left" data-reveal="up">

            <span className="heading-spark" aria-hidden="true">
              ✳
            </span>
            

            <h2>
              Why Choose Us?
            </h2>

          </div>


          <div className="reason-grid">

            {reasons.map((reason, index) => (

              <div
                className="reason"
                key={reason}
                data-reveal="left"
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >

                <span>✓</span>


                <p>
                  {reason}
                </p>

              </div>

            ))}

          </div>

        </div>


        <div
          className="why-photo photo-shape"
          data-reveal="right"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >

          <img
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1100&q=85"
            alt="Family spending a happy moment together"
          />

        </div>

      </section>


      {/* EVERYDAY SKILLS & PARENT HIGHLIGHTS */}

      <section className="focus-section section-wrap" id="focus">

        <div className="section-heading" data-reveal="up">

          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <h2>
            Everyday Skills We Help Build
          </h2>


          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <p>
            Meaningful support that carries beyond the therapy room into home,
            play and school life.
          </p>

        </div>


        <div className="focus-grid">

          {focusHighlights.map((item, index) => (

            <article
              className="focus-card"
              key={item.title}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            >

              <span className="focus-badge">
                {item.badge}
              </span>


              <h3>
                {item.title}
              </h3>


              <p>
                {item.description}
              </p>

            </article>

          ))}

        </div>


        <div
          className="skill-chips"
          data-reveal="zoom"
          style={{ "--reveal-delay": "140ms" } as CSSProperties}
        >

          {skillChips.map((chip) => (
            <span className="skill-chip" key={chip}>
              {chip}
            </span>
          ))}

        </div>

      </section>


      {/* FAQ SECTION */}

      <section className="faq-section section-wrap" id="faq">

        <div className="section-heading" data-reveal="up">

          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <h2>
            Frequently Asked Questions
          </h2>


          <span className="heading-spark" aria-hidden="true">
            ✳
          </span>


          <p>
            Helpful answers for parents exploring therapy support for the first
            time.
          </p>

        </div>


        <div className="faq-list">

          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                className={`faq-item${isOpen ? " open" : ""}`}
                key={faq.question}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
              >

                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    +
                  </span>
                </button>


                <div className="faq-answer-wrap">
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>

              </div>
            );
          })}

        </div>


        <p
          className="faq-cta-note"
          data-reveal="up"
          style={{ "--reveal-delay": "140ms" } as CSSProperties}
        >
          Still have a question?{" "}
          <a href="#contact" onClick={handleNavClick("contact")}>
            Talk to our team
          </a>{" "}
          — we&apos;re happy to help.
        </p>

      </section>


      {/* FINAL CTA SECTION */}

      <section className="final-cta section-wrap" data-reveal="zoom">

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

        <Brand onClick={handleNavClick("home")} reveal="up" revealDelay="0ms" />


        <div
          className="footer-detail"
          data-reveal="up"
          style={{ "--reveal-delay": "90ms" } as CSSProperties}
        >

          <span aria-hidden="true">
            📍
          </span>


          <p>

            <b>Our Centre Address</b>

            <br />

            {CENTRE_ADDRESS}

          </p>

        </div>


        <div
          className="footer-detail"
          data-reveal="up"
          style={{ "--reveal-delay": "180ms" } as CSSProperties}
        >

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


        <div
          className="footer-detail"
          data-reveal="up"
          style={{ "--reveal-delay": "270ms" } as CSSProperties}
        >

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
