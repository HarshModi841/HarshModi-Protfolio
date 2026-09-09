import "./Projects.css";
import ProjectCard from "./ProjectCard";

import zendriveImage from "../../assets/projects/zendrive.png";
import spotifyImage from "../../assets/projects/spotify.png";
import weatherImage from "../../assets/projects/weather.png";
import todoImage from "../../assets/projects/todo.png";
import linkedinImage from "../../assets/projects/linkedin.png";

function Projects() {
  const projects = [
    {
      title: "ZenDrive",

      image: zendriveImage,

      description:
        "Smart traffic visualization and AI chatbot platform that helps users analyze traffic conditions, build routes and compare navigation algorithms.",

      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "Leaflet",
        "Firebase",
        "REST API",
        "Chart.js",
        "Firebase Auth",
      ],

      github:
        "https://github.com/HarshModi841/ZenDrive-Smart-Traffic-Visualization-and-AI-Chatbot-Platform",

      demo: "#",
    },

    {
      title: "Spotify Clone",

      image: spotifyImage,

      description:
        "Responsive Spotify-inspired music streaming interface built using HTML5, CSS3 and JavaScript, featuring playlists, albums, artists, navigation and an interactive music player.",

      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
      ],

      github:
        "https://github.com/HarshModi841/Spotify-clone",

      demo: "#",
    },

    {
      title: "Weather App",

      image: weatherImage,

      description:
        "Responsive weather application that provides weather information through a clean and user-friendly interface with API integration.",

      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Weather API",
      ],

      github:
        "https://github.com/HarshModi841/TAI-IP-Weather-App",

      demo: "#",
    },

    {
      title: "To-Do List App",

      image: todoImage,

      description:
        "Simple and responsive task management application designed to create, manage and organize daily tasks efficiently.",

      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
      ],

      github:
        "https://github.com/HarshModi841/To-Do-List-App",

      demo: "#",
    },

    {
      title: "Social Media Website",

      image: linkedinImage,

      description:
        "A responsive social media website (LinkedIn Clone) built with HTML, CSS and JavaScript, featuring a home feed, profile section and social-media-style user interface.",

      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
      ],

      github:
        "https://github.com/HarshModi841/TAI-IP-Social-Media-website",

      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="projects-section"
    >
      <div className="projects-container">

        {/* =========================
            HEADING
        ========================= */}

        <div className="projects-heading">

          <p className="projects-label">
            MY WORK
          </p>

          <h2 className="projects-title">
            Featured{" "}
            <span>Projects.</span>
          </h2>

          <p className="projects-description">
            A selection of projects I've built while
            learning, experimenting and solving
            real-world problems with modern web
            technologies.
          </p>

        </div>

        {/* =========================
            PROJECT GRID
        ========================= */}

        <div className="projects-grid">

          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;