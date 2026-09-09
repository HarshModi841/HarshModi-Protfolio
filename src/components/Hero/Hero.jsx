import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-container">

        {/* =========================
            LEFT CONTENT
        ========================= */}

        <div className="hero-content">

          <p className="hero-intro">
            Hello, I'm
          </p>

          <h1 className="hero-title">
            Harsh <span>Modi</span>
          </h1>

          <h2 className="hero-role">
            Frontend Developer
          </h2>

          <p className="hero-description">
            Computer Science graduate passionate about building
            modern, responsive and user-focused web applications
            using React, JavaScript, Node.js and modern web
            technologies.
          </p>

          {/* =========================
              BUTTONS
          ========================= */}

          <div className="hero-buttons">

            <a
              href="#projects"
              className="hero-primary-button"
            >
              View My Work
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              className="hero-secondary-button"
            >
              Contact Me
            </a>

            <a
              href="/Harsh_Modi_Resume.pdf"
              download="Harsh_Modi_Resume.pdf"
              className="hero-resume-button"
            >
              Download Resume
              <span aria-hidden="true">↓</span>
            </a>

          </div>

          {/* =========================
              SOCIAL LINKS
          ========================= */}

          <div className="hero-socials">

            <a
              href="https://github.com/HarshModi841"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Harsh Modi's GitHub profile"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/harsh-modi-8595a1254"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Harsh Modi's LinkedIn profile"
            >
              LinkedIn
            </a>

          </div>

        </div>


        {/* =========================
            RIGHT VISUAL
        ========================= */}

        <div className="hero-visual">

          <div className="hero-orbit orbit-one"></div>

          <div className="hero-orbit orbit-two"></div>

          <div className="hero-card">

            {/* Browser-style top bar */}

            <div className="hero-card-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            {/* Code */}

            <div className="hero-code">

              <p>
                <span className="code-purple">
                  const
                </span>{" "}

                <span className="code-blue">
                  developer
                </span>{" "}

                = {"{"}
              </p>

              <p className="code-indent">
                name:{" "}
                <span className="code-orange">
                  "Harsh Modi"
                </span>
                ,
              </p>

              <p className="code-indent">
                role:{" "}
                <span className="code-orange">
                  "Frontend Developer"
                </span>
                ,
              </p>

              <p className="code-indent">
                skills: [
              </p>

              <p className="code-indent-more">
                <span className="code-orange">
                  "React"
                </span>
                ,
              </p>

              <p className="code-indent-more">
                <span className="code-orange">
                  "Node.js"
                </span>
                ,
              </p>

              <p className="code-indent-more">
                <span className="code-orange">
                  "JavaScript"
                </span>
              </p>

              <p className="code-indent">
                ],
              </p>

              <p>
                {"};"}
              </p>

            </div>

          </div>

          <div className="hero-glow"></div>

        </div>

      </div>


      {/* =========================
          SCROLL INDICATOR
      ========================= */}

      <a
        href="#about"
        className="hero-scroll"
        aria-label="Scroll to About section"
      >
        <span>
          Scroll to explore
        </span>

        <span
          className="hero-scroll-arrow"
          aria-hidden="true"
        >
          ↓
        </span>
      </a>

    </section>
  );
}

export default Hero;