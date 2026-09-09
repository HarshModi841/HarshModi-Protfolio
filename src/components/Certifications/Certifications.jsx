import {
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

import "./Certifications.css";

function Certifications() {
  const certifications = [
    {
      title: "HTML Training Certification",
      issuer: "IIT Bombay",
      year: "2026",
      description:
        "Certification demonstrating practical knowledge of HTML, frontend technologies and responsive website development.",
      link:
        "https://drive.google.com/file/d/1PsvFe0O-LzzYKIkOS7ZAz9U3mR78EnrM/view?usp=drive_link",
    },

    {
      title: "Java Programming Training Certification",
      issuer: "IIT Bombay",
      year: "2024",
      description:
        "Certification covering Java programming fundamentals, object-oriented programming and core programming concepts.",
      link:
        "https://drive.google.com/file/d/1XaqdEOxuEtBs-Sd0EFgVzeBvR-xWxNgQ/view?usp=drive_link",
    },

    {
      title: "Workshop on Full Stack Developer Certification",
      issuer: "SoftPro India",
      year: "2024",
      description:
        "Certification focused on the roadmap to becoming a full stack developer, including frontend, backend, APIs and databases.",
      link:
        "https://drive.google.com/file/d/1Xpxr3oTbreJGFgOA8Z1M_qYLPeTKgQyu/view?usp=drive_link",
    },

    {
      title: "OOPS in Java Certification",
      issuer: "Geekster",
      year: "2024",
      description:
        "Certification focused on object-oriented programming concepts in Java.",
      link:
        "https://drive.google.com/file/d/1i3O-jof8xPefUQriAPqTqVwDgmVUHyeq/view?usp=drive_link",
    },
  ];

  return (
    <section id="certifications" className="certifications-section">
      <div className="certifications-container">

        {/* HEADING */}

        <div className="certifications-heading">

          <p className="certifications-label">
            CERTIFICATIONS
          </p>

          <h2 className="certifications-title">
            Learning & <span>Achievements.</span>
          </h2>

          <p className="certifications-description">
            Certifications and learning achievements that reflect
            my continuous effort to improve my technical skills
            and stay updated with modern technologies.
          </p>

        </div>

        {/* CERTIFICATION CARDS */}

        <div className="certifications-grid">

          {certifications.map((certification, index) => (
            <article
              className="certification-card"
              key={index}
            >

              <div className="certification-top">

                <div className="certification-icon">
                  <FaCertificate />
                </div>

                <span className="certification-year">
                  {certification.year}
                </span>

              </div>

              <div className="certification-content">

                <p className="certification-issuer">
                  {certification.issuer}
                </p>

                <h3>
                  {certification.title}
                </h3>

                <p className="certification-description">
                  {certification.description}
                </p>

              </div>

              <a
                href={certification.link}
                className="certification-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;