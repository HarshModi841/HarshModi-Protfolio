import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const sections = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);

        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="navbar-container">

        {/* Logo */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={handleNavClick}
        >
          Harsh<span>.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={
                activeSection === section.id
                  ? "active"
                  : ""
              }
              onClick={handleNavClick}
            >
              {section.label}
            </a>
          ))}
        </nav>

        {/* Desktop Resume Button */}
        <a
          href="/Harsh_Modi_Resume.pdf"
          download="Harsh_Modi_Resume.pdf"
          className="navbar-resume-button"
        >
          Download Resume
          <span>↓</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={
                activeSection === section.id
                  ? "active"
                  : ""
              }
              onClick={handleNavClick}
            >
              {section.label}
            </a>
          ))}

          {/* Mobile Resume Button */}
          <a
            href="/Harsh_Modi_Resume.pdf"
            download="Harsh_Modi_Resume.pdf"
            className="mobile-resume-button"
            onClick={handleNavClick}
          >
            Download Resume
            <span>↓</span>
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;