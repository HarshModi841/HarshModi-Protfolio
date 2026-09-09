import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import Experience from "../components/Experience/Experience";
import Education from "../components/Education/Education";
import Certifications from "../components/Certifications/Certifications";
import Contact from "../components/Contact/Contact";

import CursorTracker from "../components/CursorTracker/CursorTracker";
import Chatbot from "../components/Chatbot/Chatbot";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <CursorTracker />
      <Chatbot />
    </>
  );
}

export default Home;