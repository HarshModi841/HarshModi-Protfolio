import "./About.css";
import profilePhoto from "../../assets/harsh-profile.jpeg";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* HEADING */}

        <div className="about-heading">
          <p className="about-label">
            ABOUT ME
          </p>

          <h2 className="about-title">
            Turning ideas into{" "}
            <span>digital experiences.</span>
          </h2>
        </div>

        {/* CONTENT */}

        <div className="about-content">

          {/* IMAGE */}

          <div className="about-box">
            <div className="about-photo-wrapper">
              <img
                src={profilePhoto}
                alt="Harsh Modi"
                className="about-photo"
              />
            </div>

            <div className="about-photo-number">
              01
            </div>
          </div>

          {/* TEXT */}

          <div className="about-text">

            <p className="about-small-label">
              WHO I AM
            </p>

            <h3>
              Hi, I'm Harsh Modi.
            </h3>

            <p>
              I'm a Computer Science graduate and aspiring Frontend
              Developer passionate about creating modern, responsive
              and user-focused web applications.
            </p>

            <p>
              I work with technologies including React.js, JavaScript,
              Node.js, Express.js, REST APIs, Java and Git/GitHub.
            </p>

            <p>
              I enjoy learning new technologies, solving problems and
              turning ideas into practical digital experiences.
            </p>

            <a
              href="#contact"
              className="about-button"
            >
              Let's Connect
              <span aria-hidden="true">↗</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;