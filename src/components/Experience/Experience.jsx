import "./Experience.css";

function Experience() {
  return (
    <section id="experience" className="experience-section">

      <div className="experience-heading">

        <p className="experience-label">
          EXPERIENCE
        </p>

        <h2 className="experience-title">
          My professional{" "}
          <span>journey.</span>
        </h2>

        <p className="experience-description">
          A look at my practical experience, development
          work and the skills I've gained while working on
          real-world projects.
        </p>

      </div>

      <div className="experience-timeline">

        {/* Internship 1 */}

        <div className="experience-item">

          <div className="experience-marker">
            <span></span>
          </div>

          <div className="experience-card">

            <div className="experience-top">

              <div>

                <p className="experience-date">
                  May 2026 - Aug 2026
                </p>

                <h3>
                  Frontend Developer Intern
                </h3>

                <h4>
                  Alfido Tech
                </h4>

              </div>

              <span className="experience-type">
                Internship
              </span>

            </div>

            <p className="experience-text">
              Worked on frontend development and responsive
              web interfaces using modern web technologies.
              Developed reusable components, improved UI
              layouts and worked with APIs to create
              interactive web experiences.
            </p>

            <div className="experience-tech">
              <span>React.js</span>
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>Git</span>
            </div>

          </div>

        </div>

        {/* Internship 2 */}

        <div className="experience-item">

          <div className="experience-marker">
            <span></span>
          </div>

          <div className="experience-card">

            <div className="experience-top">

              <div>

                <p className="experience-date">
                  May 2024 - June 2024
                </p>

                <h3>
                  Web Development Intern
                </h3>

                <h4>
                  Tech A Intern
                </h4>

              </div>

              <span className="experience-type">
                Internship
              </span>

            </div>

            <p className="experience-text">
              Built multiple frontend and full-stack
              applications to strengthen practical software
              development skills, including API integration,
              responsive interfaces, authentication and
              application architecture.
            </p>

            <div className="experience-tech">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST APIs</span>
              <span>MongoDB</span>
              <span>Firebase</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;