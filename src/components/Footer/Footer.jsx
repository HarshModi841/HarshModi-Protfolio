import {
  FaGithub,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Harsh<span>.</span>
            </a>

            <p>
              Frontend Developer passionate about building
              modern, responsive and user-focused web applications.
            </p>
          </div>

          <div className="footer-links">

            <div className="footer-column">
              <h3>Navigation</h3>

              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
            </div>

            <div className="footer-column">
              <h3>Explore</h3>

              <a href="#projects">Projects</a>
              <a href="#education">Education</a>
              <a href="#contact">Contact</a>
            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Harsh Modi. All rights reserved.
          </p>

          <div className="footer-socials">

            <a
              href="https://github.com/HarshModi841"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/harsh-modi-8595a1254"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
            >
              <FaArrowUp />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;