import "./Education.css";

function Education() {
  return (
    <section id="education" className="education-section"
    >
      <div className="education-heading">

        <p className="education-label">
          EDUCATION
        </p>

        <h2 className="education-title">
          My <span>Academic Journey.</span>
        </h2>

        <p className="education-description">
          My academic background in Computer Science has
          helped me develop a strong foundation in
          programming, problem solving and software
          development.
        </p>

      </div>

      <div className="education-timeline">

        <div className="education-item">

          <div className="education-dot"></div>

          <div className="education-card">

            <div className="education-card-top">

              <span className="education-year">
                2022 - 2026
              </span>

              <span className="education-status">
                B.Tech
              </span>

            </div>

            <h3>
              Bachelor of Technology (B.Tech)
            </h3>

            <h4>
              Computer Science Engineering (CSE)
            </h4>

            <p className="education-university">
              Teerthanker Mahaveer University, Moradabad
            </p>

            <p>
              Focused on software development, data
              structures, algorithms, databases, web
              development and core computer science
              concepts.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;