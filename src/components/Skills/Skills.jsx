import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "MongoDB",
      ],
    },
    {
      title: "Languages",
      skills: [
        "Java",
        "C",
        "JavaScript",
      ],
    },
    {
      title: "Tools & Technologies",
      skills: [
        "Git",
        "GitHub",
        "Firebase",
        "Supabase",
        "Postman",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="skills-section"
    >
      <div className="skills-container">

        {/* Heading */}

        <div className="skills-heading">

          <p className="skills-label">
            MY SKILLS
          </p>

          <h2 className="skills-title">
            Technologies I{" "}
            <span>work with.</span>
          </h2>

          <p className="skills-description">
            A collection of technologies and tools I use to
            build responsive, scalable and user-focused
            applications.
          </p>

        </div>

        {/* Skill Cards */}

        <div className="skills-grid">

          {skillGroups.map((group) => (
            <article
              className="skill-card"
              key={group.title}
            >

              <div className="skill-card-header">

                <div
                  className="skill-icon"
                  aria-hidden="true"
                >
                  {"</>"}
                </div>

                <h3>
                  {group.title}
                </h3>

              </div>

              <div className="skill-list">

                {group.skills.map((skill) => (
                  <span
                    className="skill-item"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;