import { useEffect, useState } from "react";

function Home() {
  const quotes = [
    "The right preparation can change your placement journey.",
    "Know the company. Practice the questions. Crack the interview.",
    "Learn from real experiences. Prepare with confidence.",
    "Your next opportunity starts with better preparation.",
  ];

  const roles = [
    "Software Engineer",
    "Business Analyst",
    "HR Executive",
    "Marketing Executive",
    "Data Analyst",
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const quoteTimer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 3200);

    return () => clearInterval(quoteTimer);
  }, [quotes.length]);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);

    return () => clearInterval(roleTimer);
  }, [roles.length]);

  const faqs = [
    {
      question: "What is PlaceX?",
      answer:
        "PlaceX is a college placement intelligence platform that helps students explore companies, understand opportunities, practice interview questions and learn from previous placement experiences.",
    },
    {
      question:
        "Are the interview questions from previous placement drives?",
      answer:
        "Yes. PlaceX includes interview questions collected from previous placement preparation material and historical placement documents.",
    },
    {
      question: "Can I search interview questions for a specific company?",
      answer:
        "Yes. You can explore interview questions and experiences associated with specific companies available on PlaceX.",
    },
    {
      question:
        "Are the placement experiences guaranteed to be the same in future drives?",
      answer:
        "No. Placement information shown on PlaceX is based on previous placement material. Companies may change their eligibility criteria, selection process, interview rounds or requirements in future drives.",
    },
    {
      question: "Can I share my interview experience?",
      answer:
        "Yes. Student interview experiences can be shared with PlaceX and may be reviewed before being made publicly available.",
    },
    {
      question:
        "What if I cannot find the information I am looking for?",
      answer:
        "If you cannot find something related to placements, you can reach out to us directly on WhatsApp and we will try to help.",
    },
  ];

  return (
    <div className="home-page">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="hero-section">

        <div className="hero-container">

          {/* ================= LEFT CONTENT ================= */}

          <div className="hero-content">

            <div className="hero-badge">
              🎯 ZORVA — YOUR PLACEMENT COMPANION
            </div>

            <h1>
              Crack Your Next
              <br />
              <span>Dream Placement.</span>
            </h1>

            <p className="hero-description">
              Explore companies, understand roles, practice real interview
              questions, and learn from experiences shared by students.
            </p>

            <div className="hero-quote">
              <span className="quote-mark">“</span>

              <span key={quoteIndex} className="quote-text">
                {quotes[quoteIndex]}
              </span>

              <span className="quote-mark">”</span>
            </div>

            <div className="hero-buttons">

              <button
                className="primary-btn"
                onClick={() => {
                  window.location.href = "/companies";
                }}
              >
                Explore Companies
                <span>→</span>
              </button>

              <button
                className="secondary-btn"
                onClick={() => {
                  window.location.href = "/questions";
                }}
              >
                Practice Questions
              </button>

            </div>

            {/* STATS */}

            <div className="stats-container">

              <div className="stat-card">
                <strong>100+</strong>
                <span>Companies</span>
              </div>

              <div className="stat-card">
                <strong>1,900+</strong>
                <span>Interview Questions</span>
              </div>

              <div className="stat-card">
                <strong>100+</strong>
                <span>Real Experiences</span>
              </div>

            </div>

          </div>


          {/* =================================================
              PLACEMENT JOURNEY VISUAL
          ================================================== */}

          <div className="placement-visual">

            <div className="visual-glow glow-main"></div>
            <div className="visual-glow glow-small"></div>


            {/* Small top label */}

            <div className="visual-label">
              <span className="label-dot"></span>
              PLACEMENT JOURNEY
            </div>


            {/* MAIN JOURNEY CARD */}

            <div className="journey-board">

              {/* Board Header */}

              <div className="journey-header">

                <div>
                  <span>YOUR PREPARATION</span>

                  <h3>
                    From Discovery to Placement
                  </h3>
                </div>

                <div className="journey-progress">
                  <span>04</span>
                  <small>/ 04</small>
                </div>

              </div>


              {/* JOURNEY STEPS */}

              <div className="journey-steps">

                {/* STEP 1 */}

                <div className="journey-step active">

                  <div className="step-icon company-step">
                    🏢
                  </div>

                  <div className="step-content">

                    <span className="step-number">
                      01
                    </span>

                    <strong>
                      Explore
                    </strong>

                    <p>
                      Companies
                    </p>

                  </div>

                  <div className="step-check">
                    ✓
                  </div>

                </div>


                {/* CONNECTOR */}

                <div className="step-connector">
                  <span></span>
                </div>


                {/* STEP 2 */}

                <div className="journey-step active">

                  <div className="step-icon role-step">
                    🎯
                  </div>

                  <div className="step-content">

                    <span className="step-number">
                      02
                    </span>

                    <strong>
                      Discover
                    </strong>

                    <p>
                      <span
                        key={roleIndex}
                        className="role-changing"
                      >
                        {roles[roleIndex]}
                      </span>
                    </p>

                  </div>

                  <div className="step-check">
                    ✓
                  </div>

                </div>


                {/* CONNECTOR */}

                <div className="step-connector">
                  <span></span>
                </div>


                {/* STEP 3 */}

                <div className="journey-step active">

                  <div className="step-icon prepare-step">
                    📚
                  </div>

                  <div className="step-content">

                    <span className="step-number">
                      03
                    </span>

                    <strong>
                      Prepare
                    </strong>

                    <p>
                      Questions & Experiences
                    </p>

                  </div>

                  <div className="step-check">
                    ✓
                  </div>

                </div>


                {/* CONNECTOR */}

                <div className="step-connector">
                  <span></span>
                </div>


                {/* STEP 4 */}

                <div className="journey-step final-step">

                  <div className="step-icon interview-step">
                    ✓
                  </div>

                  <div className="step-content">

                    <span className="step-number">
                      04
                    </span>

                    <strong>
                      Interview
                    </strong>

                    <p>
                      Ready to Perform
                    </p>

                  </div>

                  <div className="step-check final-check">
                    ✓
                  </div>

                </div>

              </div>


              {/* BOTTOM INSIGHT */}

              <div className="journey-insight">

                <div className="insight-icon">
                  ✦
                </div>

                <div className="insight-text">

                  <span>
                    PLACEMENT INSIGHT
                  </span>

                  <strong>
                    Prepare with real placement data.
                  </strong>

                </div>

                <div className="insight-arrow">
                  →
                </div>

              </div>

            </div>


            {/* FLOATING COMPANY CARD */}

            <div className="floating-info-card company-floating">

              <div className="floating-icon blue-icon">
                🏢
              </div>

              <div>
                <span>
                  COMPANY
                </span>

                <strong>
                  Explore Opportunities
                </strong>
              </div>

              <b>
                ↗
              </b>

            </div>


            {/* FLOATING EXPERIENCE CARD */}

            <div className="floating-info-card experience-floating">

              <div className="floating-icon purple-icon">
                💬
              </div>

              <div>
                <span>
                  REAL EXPERIENCES
                </span>

                <strong>
                  Learn from Students
                </strong>
              </div>

              <b>
                ✓
              </b>

            </div>


            {/* Decorative dots */}

            <div className="visual-dot visual-dot-one"></div>
            <div className="visual-dot visual-dot-two"></div>
            <div className="visual-dot visual-dot-three"></div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES
      ====================================================== */}

      <section className="features-section">

        <div className="section-heading">

          <span>
            EVERYTHING YOU NEED
          </span>

          <h2>
            Prepare. Practice. <b>Place.</b>
          </h2>

          <p>
            Everything you need to prepare confidently for your next
            placement opportunity.
          </p>

        </div>


        <div className="feature-grid">

          {/* Company */}

          <div className="feature-card">

            <div className="feature-icon">
              🏢
            </div>

            <h3>
              Explore Companies
            </h3>

            <p>
              Discover companies, roles, eligibility and placement
              information before applying.
            </p>

            <a href="/companies">
              Explore →
            </a>

          </div>


          {/* Questions */}

          <div className="feature-card">

            <div className="feature-icon">
              💡
            </div>

            <h3>
              Practice Questions
            </h3>

            <p>
              Prepare using interview questions collected from real
              placement preparation material.
            </p>

            <a href="/questions">
              Practice →
            </a>

          </div>


          {/* Experiences */}

          <div className="feature-card">

            <div className="feature-icon">
              💬
            </div>

            <h3>
              Real Experiences
            </h3>

            <p>
              Learn what students actually experienced during their
              placement interviews.
            </p>

            <a href="/experiences">
              Read Experiences →
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          FAQ
      ====================================================== */}

      <section className="faq-section" id="faq">

        <div className="faq-container">

          <div className="section-heading faq-heading">

            <span>
              GOT QUESTIONS?
            </span>

            <h2>
              Frequently Asked <b>Questions.</b>
            </h2>

            <p>
              Everything you should know about using PlaceX for your
              placement preparation.
            </p>

          </div>


          <div className="faq-list">

            {faqs.map((faq, index) => (

              <div
                className={`faq-item ${
                  openFaq === index ? "faq-open" : ""
                }`}
                key={index}
              >

                <button
                  className="faq-question"
                  onClick={() =>
                    setOpenFaq(
                      openFaq === index ? -1 : index
                    )
                  }
                  aria-expanded={openFaq === index}
                >

                  <span>
                    {faq.question}
                  </span>

                  <span className="faq-icon">
                    {openFaq === index ? "−" : "+"}
                  </span>

                </button>


                <div className="faq-answer">

                  <p>
                    {faq.answer}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          PLACEMENT SUPPORT
      ====================================================== */}

      <section className="support-section">

        <div className="support-card">

          <div className="support-glow"></div>

          <div className="support-content">

            <span className="support-label">
              NEED PLACEMENT HELP?
            </span>

            <h2>
              Have a question about your
              <strong> placement?</strong>
            </h2>

            <p>
              Can't find the information you're looking for?
              Reach out to us on WhatsApp for placement-related
              queries and we'll try our best to help.
            </p>

            <div className="support-actions">

              <a
                href="https://wa.me/916230098227"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-button"
              >

                <span className="whatsapp-icon">
                  ◉
                </span>

                Chat on WhatsApp

                <span className="whatsapp-arrow">
                  →
                </span>

              </a>

              <span className="support-number">
                +91 62300 98227
              </span>

            </div>

          </div>


          <div className="support-side">

            <div className="support-side-icon">
              ?
            </div>

            <span>
              PLACEMENT SUPPORT
            </span>

            <strong>
              We're here to help.
            </strong>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="cta-section">

        <div className="cta-glow"></div>

        <div className="cta-content">

          <span>
            YOUR NEXT OPPORTUNITY STARTS HERE
          </span>

          <h2>
            Prepare smarter.
            <br />
            <strong>Place better.</strong>
          </h2>

          <p>
            Explore opportunities, practice real questions and learn from
            students who have already been there.
          </p>

          <button
            className="primary-btn cta-button"
            onClick={() => {
              window.location.href = "/companies";
            }}
          >
            Start Exploring
            <span>→</span>
          </button>

        </div>

      </section>


      {/* =====================================================
          CSS
      ====================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }


        /* =====================================================
           PAGE
        ====================================================== */

        .home-page {
          margin: 0;
          padding: 0;
          background: #f5f8ff;
          color: #081a3a;
          overflow: hidden;
          font-family:
            Inter,
            Arial,
            Helvetica,
            sans-serif;
        }


        /* =====================================================
           HERO
        ====================================================== */

        .hero-section {
          min-height: 680px;
          position: relative;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 80% 40%,
              rgba(49, 151, 255, 0.27),
              transparent 32%
            ),
            linear-gradient(
              120deg,
              #06142f 0%,
              #102d69 48%,
              #1769dc 100%
            );

          color: white;
        }


        .hero-section::before {
          content: "";
          position: absolute;

          width: 650px;
          height: 650px;

          right: -280px;
          top: -300px;

          border-radius: 50%;

          background:
            radial-gradient(
              circle,
              rgba(93, 187, 255, 0.24),
              transparent 65%
            );

          filter: blur(30px);

          animation:
            heroBackground
            8s
            ease-in-out
            infinite
            alternate;
        }


        @keyframes heroBackground {

          from {
            transform: scale(0.9);
            opacity: 0.6;
          }

          to {
            transform: scale(1.15);
            opacity: 1;
          }

        }


        .hero-container {
          max-width: 1450px;
          min-height: 680px;
          margin: auto;
          padding: 55px;

          display: grid;

          grid-template-columns:
            0.95fr
            1.05fr;

          align-items: center;
          gap: 15px;

          position: relative;
          z-index: 2;
        }


        /* =====================================================
           HERO CONTENT
        ====================================================== */

        .hero-content {
          max-width: 650px;
          z-index: 5;
        }


        .hero-badge {
          display: inline-flex;

          padding: 10px 18px;

          border-radius: 30px;

          border:
            1px solid
            rgba(255,255,255,0.2);

          background:
            rgba(255,255,255,0.08);

          color: #d6ecff;

          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.1px;

          margin-bottom: 25px;

          backdrop-filter: blur(12px);

          animation:
            badgeFloat
            3s
            ease-in-out
            infinite;
        }


        @keyframes badgeFloat {

          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-4px);
          }

        }


        .hero-content h1 {
          font-size:
            clamp(
              48px,
              5vw,
              76px
            );

          line-height: 0.98;

          margin: 0;

          letter-spacing: -3px;

          font-weight: 850;
        }


        .hero-content h1 span {
          background:
            linear-gradient(
              90deg,
              #4bbaff,
              #a9dbff,
              #ffffff
            );

          -webkit-background-clip: text;
          background-clip: text;

          color: transparent;
        }


        .hero-description {
          max-width: 620px;

          color: #cbdcff;

          font-size: 18px;

          line-height: 1.7;

          margin:
            28px 0 12px;
        }


        /* =====================================================
           QUOTE
        ====================================================== */

        .hero-quote {
          min-height: 25px;

          display: flex;
          align-items: center;

          gap: 5px;

          color: #8fcaff;

          font-size: 13px;
          font-weight: 500;

          opacity: 0.95;
        }


        .quote-mark {
          color: #54baff;
          font-size: 18px;
          font-weight: 800;
        }


        .quote-text {
          animation:
            quoteChange
            0.6s
            ease;
        }


        @keyframes quoteChange {

          from {
            opacity: 0;
            transform: translateY(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }


        /* =====================================================
           BUTTONS
        ====================================================== */

        .hero-buttons {
          display: flex;
          gap: 14px;
          margin-top: 25px;
        }


        .primary-btn,
        .secondary-btn {
          border-radius: 11px;

          padding:
            15px 22px;

          font-size: 14px;
          font-weight: 700;

          cursor: pointer;

          font-family: inherit;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;
        }


        .primary-btn {
          border: none;

          color: white;

          background:
            linear-gradient(
              135deg,
              #087cff,
              #19a5ff
            );

          box-shadow:
            0 12px 30px
            rgba(0,130,255,0.28);
        }


        .primary-btn span {
          margin-left: 10px;
          font-size: 18px;
        }


        .primary-btn:hover {
          transform:
            translateY(-3px);

          box-shadow:
            0 17px 38px
            rgba(0,130,255,0.4);
        }


        .secondary-btn {
          border:
            1px solid
            rgba(255,255,255,0.28);

          color: white;

          background:
            rgba(255,255,255,0.07);

          backdrop-filter:
            blur(10px);
        }


        .secondary-btn:hover {
          transform:
            translateY(-3px);

          background:
            rgba(255,255,255,0.13);
        }


        /* =====================================================
           STATS
        ====================================================== */

        .stats-container {
          display: flex;
          gap: 12px;
          margin-top: 38px;
        }


        .stat-card {
          min-width: 115px;

          padding:
            15px 17px;

          border-radius: 13px;

          border:
            1px solid
            rgba(255,255,255,0.18);

          background:
            rgba(255,255,255,0.07);

          backdrop-filter:
            blur(10px);

          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }


        .stat-card:hover {
          transform:
            translateY(-5px);

          background:
            rgba(255,255,255,0.12);
        }


        .stat-card strong {
          display: block;

          font-size: 23px;

          margin-bottom: 4px;
        }


        .stat-card span {
          color: #c1d2ee;
          font-size: 11px;
        }


        /* =====================================================
           PLACEMENT VISUAL
        ====================================================== */

        .placement-visual {
          height: 570px;

          position: relative;

          display: flex;

          align-items: center;

          justify-content: center;
        }


        .visual-glow {
          position: absolute;

          border-radius: 50%;

          filter: blur(45px);

          pointer-events: none;
        }


        .glow-main {
          width: 430px;
          height: 430px;

          background:
            rgba(52,163,255,0.19);

          right: 80px;
          top: 80px;

          animation:
            mainVisualGlow
            7s
            ease-in-out
            infinite
            alternate;
        }


        .glow-small {
          width: 230px;
          height: 230px;

          background:
            rgba(137,86,255,0.13);

          left: 80px;
          bottom: 50px;

          animation:
            smallVisualGlow
            6s
            ease-in-out
            infinite
            alternate;
        }


        @keyframes mainVisualGlow {

          from {
            transform:
              translate(0,0)
              scale(0.9);
          }

          to {
            transform:
              translate(-30px,20px)
              scale(1.1);
          }

        }


        @keyframes smallVisualGlow {

          from {
            transform:
              translate(0,0);
          }

          to {
            transform:
              translate(30px,-25px);
          }

        }


        /* =====================================================
           VISUAL LABEL
        ====================================================== */

        .visual-label {
          position: absolute;

          top: 25px;
          left: 50%;

          transform:
            translateX(-50%);

          display: flex;

          align-items: center;

          gap: 7px;

          padding:
            7px 12px;

          border-radius: 20px;

          color: #9ccfff;

          font-size: 8px;
          font-weight: 800;

          letter-spacing: 1.2px;

          background:
            rgba(255,255,255,0.06);

          border:
            1px solid
            rgba(255,255,255,0.12);

          backdrop-filter:
            blur(10px);
        }


        .label-dot {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #52d6a1;

          box-shadow:
            0 0 10px
            #52d6a1;

          animation:
            labelPulse
            2s
            ease-in-out
            infinite;
        }


        @keyframes labelPulse {

          0%,
          100% {
            opacity: 1;
          }

          50% {
            opacity: 0.4;
          }

        }


        /* =====================================================
           JOURNEY BOARD
        ====================================================== */

        .journey-board {
          width: 500px;

          padding:
            24px;

          border-radius: 23px;

          position: relative;

          z-index: 4;

          background:
            linear-gradient(
              145deg,
              rgba(18,49,104,0.94),
              rgba(7,27,65,0.97)
            );

          border:
            1px solid
            rgba(255,255,255,0.17);

          box-shadow:
            0 35px 80px
            rgba(0,0,0,0.32),

            inset
            0 1px 0
            rgba(255,255,255,0.08);

          backdrop-filter:
            blur(22px);

          animation:
            boardFloat
            5s
            ease-in-out
            infinite;
        }


        @keyframes boardFloat {

          0%,
          100% {
            transform:
              translateY(0);
          }

          50% {
            transform:
              translateY(-8px);
          }

        }


        /* =====================================================
           BOARD HEADER
        ====================================================== */

        .journey-header {
          display: flex;

          align-items: center;

          justify-content: space-between;

          padding-bottom:
            20px;

          border-bottom:
            1px solid
            rgba(255,255,255,0.08);
        }


        .journey-header span {
          color: #69baff;

          font-size: 8px;

          font-weight: 800;

          letter-spacing: 1.2px;
        }


        .journey-header h3 {
          margin:
            5px 0 0;

          color: white;

          font-size: 16px;

          font-weight: 700;
        }


        .journey-progress {
          display: flex;

          align-items: baseline;

          gap: 2px;
        }


        .journey-progress span {
          color: white;

          font-size: 22px;

          letter-spacing: 0;
        }


        .journey-progress small {
          color: #708bb5;

          font-size: 9px;
        }


        /* =====================================================
           JOURNEY STEPS
        ====================================================== */

        .journey-steps {
          padding:
            21px 0 17px;
        }


        .journey-step {
          min-height: 61px;

          display: flex;

          align-items: center;

          gap: 12px;

          padding:
            9px 12px;

          border-radius: 13px;

          background:
            rgba(255,255,255,0.035);

          border:
            1px solid
            rgba(255,255,255,0.065);

          transition:
            transform 0.25s ease,
            background 0.25s ease,
            border 0.25s ease;
        }


        .journey-step:hover {
          transform:
            translateX(5px);

          background:
            rgba(255,255,255,0.065);

          border-color:
            rgba(95,184,255,0.2);
        }


        .step-icon {
          width: 39px;
          height: 39px;

          flex-shrink: 0;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 11px;

          font-size: 16px;
        }


        .company-step {
          background:
            rgba(55,157,255,0.13);
        }


        .role-step {
          background:
            rgba(139,93,255,0.13);
        }


        .prepare-step {
          background:
            rgba(255,178,65,0.11);
        }


        .interview-step {
          background:
            rgba(45,218,143,0.12);
        }


        .step-content {
          flex: 1;
        }


        .step-number {
          display: block;

          color: #6e8bb8;

          font-size: 7px;

          font-weight: 700;

          letter-spacing: 0.8px;

          margin-bottom: 2px;
        }


        .step-content strong {
          display: block;

          color: white;

          font-size: 11px;
        }


        .step-content p {
          margin:
            2px 0 0;

          color: #819bc0;

          font-size: 8px;
        }


        .role-changing {
          display: inline-block;

          animation:
            roleChange
            2.6s
            ease-in-out;
        }


        @keyframes roleChange {

          0% {
            opacity: 0;
            transform:
              translateY(5px);
          }

          15% {
            opacity: 1;
            transform:
              translateY(0);
          }

          80% {
            opacity: 1;
            transform:
              translateY(0);
          }

          100% {
            opacity: 0;
            transform:
              translateY(-5px);
          }

        }


        .step-check {
          width: 21px;
          height: 21px;

          border-radius: 50%;

          display: flex;

          align-items: center;
          justify-content: center;

          color: #63e3aa;

          background:
            rgba(44,218,143,0.09);

          font-size: 9px;

          opacity: 0;

          transform:
            scale(0.7);

          animation:
            checkAppear
            0.6s
            ease
            forwards;
        }


        .journey-step:nth-child(1)
        .step-check {
          animation-delay:
            0.5s;
        }


        .journey-step:nth-child(3)
        .step-check {
          animation-delay:
            0.8s;
        }


        .journey-step:nth-child(5)
        .step-check {
          animation-delay:
            1.1s;
        }


        .journey-step:nth-child(7)
        .step-check {
          animation-delay:
            1.4s;
        }


        @keyframes checkAppear {

          to {
            opacity: 1;

            transform:
              scale(1);
          }

        }


        .final-check {
          color: white;

          background:
            #16b878;

          box-shadow:
            0 0 14px
            rgba(22,184,120,0.4);
        }


        /* =====================================================
           CONNECTORS
        ====================================================== */

        .step-connector {
          height: 19px;

          width: 2px;

          margin-left: 31px;

          position: relative;

          background:
            rgba(104,160,221,0.15);

          overflow: hidden;
        }


        .step-connector span {
          position: absolute;

          top: -100%;
          left: 0;

          width: 100%;
          height: 70%;

          background:
            linear-gradient(
              transparent,
              #55baff,
              transparent
            );

          animation:
            connectorMove
            2s
            linear
            infinite;
        }


        @keyframes connectorMove {

          from {
            top: -100%;
          }

          to {
            top: 100%;
          }

        }


        /* =====================================================
           INSIGHT
        ====================================================== */

        .journey-insight {
          display: flex;

          align-items: center;

          gap: 10px;

          padding:
            13px;

          border-radius: 13px;

          background:
            linear-gradient(
              90deg,
              rgba(39,145,255,0.09),
              rgba(119,85,255,0.07)
            );

          border:
            1px solid
            rgba(102,174,255,0.11);
        }


        .insight-icon {
          width: 31px;
          height: 31px;

          border-radius: 9px;

          display: flex;

          align-items: center;
          justify-content: center;

          color: #70c5ff;

          background:
            rgba(61,166,255,0.12);

          font-size: 13px;
        }


        .insight-text {
          flex: 1;
        }


        .insight-text span {
          display: block;

          color: #68baff;

          font-size: 7px;

          letter-spacing: 1px;

          font-weight: 800;

          margin-bottom: 3px;
        }


        .insight-text strong {
          color: #d8e9ff;

          font-size: 9px;
        }


        .insight-arrow {
          color: #5dbaff;

          font-size: 14px;
        }


        /* =====================================================
           FLOATING CARDS
        ====================================================== */

        .floating-info-card {
          position: absolute;

          z-index: 7;

          display: flex;

          align-items: center;

          gap: 9px;

          padding:
            12px;

          min-width: 205px;

          border-radius: 14px;

          background:
            rgba(9,30,69,0.91);

          border:
            1px solid
            rgba(255,255,255,0.14);

          box-shadow:
            0 20px 45px
            rgba(0,0,0,0.24);

          backdrop-filter:
            blur(18px);
        }


        .floating-icon {
          width: 34px;
          height: 34px;

          border-radius: 9px;

          display: flex;

          align-items: center;
          justify-content: center;

          font-size: 14px;
        }


        .blue-icon {
          background:
            rgba(43,149,255,0.13);
        }


        .purple-icon {
          background:
            rgba(139,90,255,0.13);
        }


        .floating-info-card span {
          display: block;

          color: #6fa8dd;

          font-size: 7px;

          font-weight: 800;

          letter-spacing: 0.7px;

          margin-bottom: 3px;
        }


        .floating-info-card strong {
          display: block;

          color: white;

          font-size: 9px;
        }


        .floating-info-card b {
          margin-left: auto;

          color: #5cbaff;

          font-size: 13px;
        }


        .company-floating {
          left: -3px;

          top: 105px;

          animation:
            companyFloat
            4.5s
            ease-in-out
            infinite;
        }


        .experience-floating {
          right: -5px;

          bottom: 85px;

          animation:
            experienceFloat
            5s
            ease-in-out
            infinite;
        }


        @keyframes companyFloat {

          0%,
          100% {
            transform:
              translateY(0);
          }

          50% {
            transform:
              translateY(-11px);
          }

        }


        @keyframes experienceFloat {

          0%,
          100% {
            transform:
              translateY(0);
          }

          50% {
            transform:
              translateY(9px);
          }

        }


        /* =====================================================
           DECORATIVE DOTS
        ====================================================== */

        .visual-dot {
          position: absolute;

          width: 5px;
          height: 5px;

          border-radius: 50%;

          background: #67bfff;

          box-shadow:
            0 0 12px
            rgba(103,191,255,0.7);

          animation:
            dotFloat
            4s
            ease-in-out
            infinite;
        }


        .visual-dot-one {
          top: 90px;
          right: 90px;
        }


        .visual-dot-two {
          bottom: 105px;
          left: 50px;

          animation-delay:
            1s;
        }


        .visual-dot-three {
          top: 180px;
          left: 65px;

          animation-delay:
            2s;
        }


        @keyframes dotFloat {

          0%,
          100% {
            transform:
              translateY(0);
            opacity: 0.5;
          }

          50% {
            transform:
              translateY(-12px);
            opacity: 1;
          }

        }


        /* =====================================================
           FEATURES
        ====================================================== */

        .features-section {
          padding:
            105px 30px;

          background:
            #f5f8ff;
        }


        .section-heading {
          max-width: 760px;

          margin:
            0 auto 55px;

          text-align: center;
        }


        .section-heading > span {
          display: block;

          color: #287dce;

          font-size: 10px;

          font-weight: 800;

          letter-spacing: 1.5px;

          margin-bottom: 12px;
        }


        .section-heading h2 {
          margin: 0;

          color: #081a3a;

          font-size:
            clamp(
              36px,
              4vw,
              50px
            );

          line-height: 1.1;

          letter-spacing: -2px;
        }


        .section-heading h2 b {
          color: #087cff;
        }


        .section-heading p {
          max-width: 620px;

          margin:
            17px auto 0;

          color: #667792;

          font-size: 15px;

          line-height: 1.7;
        }


        .feature-grid {
          max-width: 1150px;

          margin: auto;

          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 22px;
        }


        .feature-card {
          padding:
            30px;

          border-radius: 20px;

          background:
            white;

          border:
            1px solid
            #e0e8f4;

          box-shadow:
            0 12px 35px
            rgba(20,70,130,0.05);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }


        .feature-card:hover {
          transform:
            translateY(-7px);

          box-shadow:
            0 22px 50px
            rgba(20,70,130,0.1);

          border-color:
            #c2d9f4;
        }


        .feature-icon {
          width: 52px;
          height: 52px;

          display: flex;

          align-items: center;
          justify-content: center;

          border-radius: 15px;

          background:
            #eef6ff;

          font-size: 23px;

          margin-bottom: 22px;
        }


        .feature-card h3 {
          margin:
            0 0 10px;

          color: #0b244b;

          font-size: 19px;
        }


        .feature-card p {
          min-height: 72px;

          margin:
            0 0 20px;

          color: #6a7890;

          font-size: 13px;

          line-height: 1.7;
        }


        .feature-card a {
          color: #087cff;

          font-size: 13px;

          font-weight: 750;

          text-decoration: none;
        }


        .feature-card a:hover {
          text-decoration: underline;
        }


        /* =====================================================
           FAQ
        ====================================================== */

        .faq-section {
          padding:
            105px 30px;

          background:
            #f5f8ff;
        }


        .faq-container {
          max-width: 900px;

          margin:
            0 auto;
        }


        .faq-heading {
          margin-bottom:
            48px;
        }


        .faq-list {
          display: flex;

          flex-direction: column;

          gap: 13px;
        }


        .faq-item {
          background:
            white;

          border:
            1px solid
            #dfe7f3;

          border-radius: 16px;

          overflow: hidden;

          transition:
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }


        .faq-item:hover {
          border-color:
            #b9d4f5;

          box-shadow:
            0 12px 35px
            rgba(25, 90, 160, 0.08);
        }


        .faq-item.faq-open {
          border-color:
            #a9c9f2;

          box-shadow:
            0 14px 40px
            rgba(25, 90, 160, 0.1);
        }


        .faq-question {
          width: 100%;

          border: none;

          background:
            transparent;

          padding:
            22px 24px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 20px;

          text-align: left;

          cursor: pointer;

          color: #081a3a;

          font-family: inherit;

          font-size: 15px;

          font-weight: 700;
        }


        .faq-question span:first-child {
          line-height: 1.5;
        }


        .faq-icon {
          width: 30px;
          height: 30px;

          flex-shrink: 0;

          border-radius: 50%;

          display: flex;

          align-items: center;
          justify-content: center;

          background:
            #eef5ff;

          color:
            #087cff;

          font-size: 20px;

          font-weight: 500;

          transition:
            background 0.25s ease,
            color 0.25s ease;
        }


        .faq-open .faq-icon {
          background:
            #087cff;

          color:
            white;
        }


        .faq-answer {
          display: grid;

          grid-template-rows:
            0fr;

          transition:
            grid-template-rows
            0.3s ease;
        }


        .faq-answer p {
          overflow: hidden;

          margin: 0;

          padding:
            0 24px;

          color:
            #61728f;

          font-size: 14px;

          line-height: 1.75;

          opacity: 0;

          transition:
            padding 0.3s ease,
            opacity 0.3s ease;
        }


        .faq-open .faq-answer {
          grid-template-rows:
            1fr;
        }


        .faq-open .faq-answer p {
          padding:
            0 24px 23px;

          opacity: 1;
        }


        /* =====================================================
           PLACEMENT SUPPORT
        ====================================================== */

        .support-section {
          padding:
            20px 30px 105px;

          background:
            #f5f8ff;
        }


        .support-card {
          max-width: 1180px;

          min-height: 270px;

          margin:
            0 auto;

          padding:
            48px 52px;

          position: relative;

          overflow: hidden;

          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 50px;

          border-radius: 24px;

          background:
            linear-gradient(
              135deg,
              #06142f 0%,
              #102d69 55%,
              #1769dc 100%
            );

          box-shadow:
            0 25px 65px
            rgba(8,43,105,0.2);
        }


        .support-glow {
          position: absolute;

          width: 400px;
          height: 400px;

          right: -120px;
          top: -170px;

          border-radius: 50%;

          background:
            rgba(78,187,255,0.2);

          filter:
            blur(40px);

          pointer-events:
            none;
        }


        .support-content {
          position: relative;

          z-index: 2;

          max-width: 700px;
        }


        .support-label {
          display: inline-block;

          margin-bottom:
            13px;

          color:
            #72c4ff;

          font-size:
            10px;

          font-weight:
            800;

          letter-spacing:
            1.4px;
        }


        .support-content h2 {
          margin: 0;

          color:
            white;

          font-size:
            34px;

          line-height:
            1.15;

          letter-spacing:
            -1px;
        }


        .support-content h2 strong {
          color:
            #61bdff;
        }


        .support-content p {
          max-width:
            650px;

          margin:
            16px 0 25px;

          color:
            #c5d7f1;

          font-size:
            15px;

          line-height:
            1.7;
        }


        .support-actions {
          display:
            flex;

          align-items:
            center;

          gap:
            15px;

          flex-wrap:
            wrap;
        }


        .whatsapp-button {
          display:
            inline-flex;

          align-items:
            center;

          gap:
            10px;

          padding:
            13px 18px;

          border-radius:
            11px;

          background:
            #20c56b;

          color:
            white;

          text-decoration:
            none;

          font-size:
            14px;

          font-weight:
            750;

          box-shadow:
            0 12px 28px
            rgba(32,197,107,0.25);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            background 0.25s ease;
        }


        .whatsapp-button:hover {
          transform:
            translateY(-3px);

          background:
            #19b960;

          box-shadow:
            0 17px 35px
            rgba(32,197,107,0.35);
        }


        .whatsapp-icon {
          width: 22px;
          height: 22px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          border:
            2px solid
            rgba(255,255,255,0.9);

          border-radius:
            50%;

          font-size:
            9px;
        }


        .whatsapp-arrow {
          margin-left:
            4px;

          font-size:
            17px;
        }


        .support-number {
          color:
            #bcd1ec;

          font-size:
            13px;

          font-weight:
            600;
        }


        .support-side {
          width:
            190px;

          flex-shrink:
            0;

          position:
            relative;

          z-index:
            2;

          padding:
            25px;

          border-radius:
            18px;

          background:
            rgba(255,255,255,0.08);

          border:
            1px solid
            rgba(255,255,255,0.12);

          backdrop-filter:
            blur(12px);
        }


        .support-side-icon {
          width:
            42px;

          height:
            42px;

          margin-bottom:
            15px;

          border-radius:
            12px;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          background:
            rgba(255,255,255,0.1);

          color:
            white;

          font-size:
            20px;

          font-weight:
            800;
        }


        .support-side span {
          display:
            block;

          margin-bottom:
            5px;

          color:
            #76c6ff;

          font-size:
            9px;

          font-weight:
            800;

          letter-spacing:
            0.8px;
        }


        .support-side strong {
          color:
            white;

          font-size:
            14px;
        }


        /* =====================================================
           CTA
        ====================================================== */

        .cta-section {
          position:
            relative;

          overflow:
            hidden;

          padding:
            100px 30px;

          text-align:
            center;

          background:
            linear-gradient(
              135deg,
              #06142f,
              #102d69,
              #1769dc
            );

          color:
            white;
        }


        .cta-glow {
          position:
            absolute;

          width:
            500px;

          height:
            500px;

          left:
            50%;

          top:
            50%;

          transform:
            translate(-50%, -50%);

          border-radius:
            50%;

          background:
            rgba(60,175,255,0.14);

          filter:
            blur(50px);

          pointer-events:
            none;
        }


        .cta-content {
          max-width:
            700px;

          margin:
            auto;

          position:
            relative;

          z-index:
            2;
        }


        .cta-content > span {
          display:
            block;

          color:
            #72c4ff;

          font-size:
            10px;

          font-weight:
            800;

          letter-spacing:
            1.5px;

          margin-bottom:
            14px;
        }


        .cta-content h2 {
          margin:
            0;

          font-size:
            clamp(
              40px,
              5vw,
              58px
            );

          line-height:
            1.05;

          letter-spacing:
            -2px;
        }


        .cta-content h2 strong {
          color:
            #62bfff;
        }


        .cta-content p {
          max-width:
            590px;

          margin:
            22px auto 30px;

          color:
            #c7d8f0;

          font-size:
            15px;

          line-height:
            1.7;
        }


        .cta-button {
          margin-top:
            5px;
        }


        /* =====================================================
           RESPONSIVE
        ====================================================== */

        @media (max-width: 1100px) {

          .hero-container {
            grid-template-columns:
              1fr;

            text-align:
              center;

            padding:
              60px 35px 20px;
          }


          .hero-content {
            max-width:
              760px;

            margin:
              0 auto;
          }


          .hero-description {
            margin-left:
              auto;

            margin-right:
              auto;
          }


          .hero-buttons {
            justify-content:
              center;
          }


          .stats-container {
            justify-content:
              center;
          }


          .placement-visual {
            margin:
              -20px auto 0;

            width:
              650px;

            max-width:
              100%;
          }


          .feature-grid {
            max-width:
              900px;
          }

        }


        @media (max-width: 768px) {

          .hero-section {
            min-height:
              auto;
          }


          .hero-container {
            min-height:
              auto;

            padding:
              55px 20px 0;
          }


          .hero-badge {
            font-size:
              9px;

            padding:
              9px 13px;

            letter-spacing:
              0.8px;
          }


          .hero-content h1 {
            font-size:
              48px;

            letter-spacing:
              -2px;
          }


          .hero-description {
            font-size:
              15px;
          }


          .hero-buttons {
            flex-direction:
              column;

            align-items:
              stretch;
          }


          .primary-btn,
          .secondary-btn {
            width:
              100%;
          }


          .stats-container {
            flex-wrap:
              wrap;

            margin-top:
              28px;
          }


          .stat-card {
            min-width:
              105px;

            flex:
              1;
          }


          .hero-quote {
            justify-content:
              center;

            font-size:
              11px;
          }


          .placement-visual {
            height:
              500px;

            transform:
              scale(0.72);

            transform-origin:
              center top;

            margin-top:
              -35px;

            margin-bottom:
              -120px;
          }


          .company-floating {
            left:
              -10px;
          }


          .experience-floating {
            right:
              -15px;
          }


          .features-section {
            padding:
              70px 20px;
          }


          .section-heading {
            margin-bottom:
              38px;
          }


          .section-heading h2 {
            font-size:
              34px;
          }


          .feature-grid {
            grid-template-columns:
              1fr;
          }


          .feature-card p {
            min-height:
              auto;
          }


          .faq-section {
            padding:
              75px 18px;
          }


          .faq-heading {
            margin-bottom:
              32px;
          }


          .faq-question {
            padding:
              19px 17px;

            font-size:
              14px;
          }


          .faq-answer p {
            padding-left:
              17px;

            padding-right:
              17px;

            font-size:
              13px;
          }


          .faq-open .faq-answer p {
            padding:
              0 17px 20px;
          }


          .support-section {
            padding:
              10px 18px 75px;
          }


          .support-card {
            padding:
              35px 25px;

            flex-direction:
              column;

            align-items:
              flex-start;

            gap:
              30px;
          }


          .support-content h2 {
            font-size:
              28px;
          }


          .support-content p {
            font-size:
              14px;
          }


          .support-actions {
            align-items:
              flex-start;

            flex-direction:
              column;
          }


          .support-side {
            width:
              100%;
          }


          .cta-section {
            padding:
              75px 20px;
          }


          .cta-content h2 {
            font-size:
              40px;
          }

        }


        @media (max-width: 550px) {

          .hero-content h1 {
            font-size:
              42px;
          }


          .hero-description {
            font-size:
              14px;

            line-height:
              1.65;
          }


          .stats-container {
            gap:
              8px;
          }


          .stat-card {
            padding:
              13px 10px;
          }


          .stat-card strong {
            font-size:
              19px;
          }


          .stat-card span {
            font-size:
              9px;
          }


          .placement-visual {
            transform:
              scale(0.62);

            margin-bottom:
              -160px;
          }


          .floating-info-card {
            min-width:
              180px;
          }


          .journey-board {
            width:
              500px;
          }


          .features-section {
            padding:
              60px 16px;
          }


          .section-heading h2 {
            font-size:
              31px;

            letter-spacing:
              -1.5px;
          }


          .feature-card {
            padding:
              25px;
          }


          .faq-section {
            padding:
              65px 16px;
          }


          .faq-question {
            padding:
              17px 15px;
          }


          .faq-icon {
            width:
              27px;

            height:
              27px;

            font-size:
              18px;
          }


          .support-section {
            padding:
              5px 16px 65px;
          }


          .support-card {
            padding:
              30px 21px;

            border-radius:
              20px;
          }


          .support-content h2 {
            font-size:
              26px;
          }


          .support-number {
            font-size:
              12px;
          }


          .cta-section {
            padding:
              65px 18px;
          }


          .cta-content h2 {
            font-size:
              36px;
          }

        }


        @media (max-width: 450px) {

          .hero-content h1 {
            font-size:
              39px;
          }


          .hero-badge {
            font-size:
              8px;
          }


          .placement-visual {
            transform:
              scale(0.55);

            margin-bottom:
              -190px;
          }


          .company-floating {
            left:
              -25px;
          }


          .experience-floating {
            right:
              -25px;
          }


          .cta-content h2 {
            font-size:
              33px;
          }

        }


        /* =====================================================
           REDUCE MOTION
        ====================================================== */

        @media (prefers-reduced-motion: reduce) {

          *,
          *::before,
          *::after {

            animation-duration:
              0.01ms !important;

            animation-iteration-count:
              1 !important;
          }

        }
          /* Mobile responsive overflow fix */
@media (max-width: 768px) {
  .hero-container {
    grid-template-columns: minmax(0, 1fr) !important;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    overflow: hidden;
  }

  .hero-content {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }

  .hero-content h1 {
    font-size: clamp(32px, 8vw, 46px);
    line-height: 1.12;
    letter-spacing: -1px;
    overflow-wrap: anywhere;
  }

  .hero-buttons {
    max-width: 100%;
    flex-wrap: wrap;
  }

  .hero-buttons button,
  .hero-buttons a {
    max-width: 100%;
    box-sizing: border-box;
  }

  .stats-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 100%;
  }

  .stats-container > * {
    min-width: 0;
  }
}

@media (max-width: 480px) {
  .hero-content {
    padding-left: 14px;
    padding-right: 14px;
  }

  .stats-container {
    grid-template-columns: minmax(0, 1fr);
  }
}
  @media (max-width: 768px) {
  .stats-container {
    position: relative;
    z-index: 2;
    margin-bottom: 28px;
  }

  .placement-visual {
    position: relative;
    z-index: 1;
    margin-top: 20px;
    max-width: 100%;
  }
}

@media (max-width: 480px) {
  .stats-container {
    gap: 12px;
    margin-bottom: 32px;
  }
}




      `}</style>

    </div>
  );
}

export default Home;