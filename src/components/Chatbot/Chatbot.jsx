import { useEffect, useRef, useState } from "react";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaPhone,
  FaCertificate,
} from "react-icons/fa";

import "./Chatbot.css";

/* =========================================================
   PORTFOLIO KNOWLEDGE
========================================================= */

const knowledge = {
  name: "Harsh Modi",

  about:
    "Harsh Modi is a Computer Science graduate and aspiring Frontend Developer. He is passionate about creating modern, responsive and user-focused web applications.",

  role:
    "Harsh is an aspiring Frontend Developer with a strong interest in frontend development, backend development and modern web technologies.",

  skills:
    "Harsh works with React.js, JavaScript, HTML, CSS, Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, Java, Git and GitHub.",

  frontend:
    "Harsh's frontend skills include HTML, CSS, JavaScript, React.js, Next.js and Tailwind CSS. He focuses on building responsive and user-friendly interfaces.",

  backend:
    "Harsh's backend skills include Node.js, Express.js, REST APIs and MongoDB.",

  languages:
    "Harsh has worked with JavaScript, Java and C. He also has experience with DSA and problem-solving concepts.",

  database:
    "Harsh has experience working with MongoDB and integrating databases with web applications.",

  tools:
    "Harsh uses Git and GitHub for version control. He also works with Firebase, Supabase, Postman, VS Code and npm.",

  projects:
    "Harsh has worked on several projects including ZenDrive, a Smart Traffic Visualization and AI Chatbot Platform, a Weather App, a To-Do List App, a Project Management Tool and this personal portfolio website.",

  zendrive:
    "ZenDrive is Harsh's Smart Traffic Visualization and AI Chatbot Platform. It uses interactive maps, traffic visualization, route planning and algorithms such as Dijkstra and A* for intelligent route analysis.",

  weather:
    "Harsh created a Weather App that provides weather information through a responsive web interface and demonstrates frontend development and API integration.",

  todo:
    "Harsh created a To-Do List App for managing tasks through a simple and responsive web interface.",

  projectManagement:
    "Harsh has also worked on a Project Management Tool designed to help users organize and manage project-related tasks.",

  portfolio:
    "This portfolio website showcases Harsh's skills, projects, experience, education, certifications and contact information. It also includes an interactive chatbot and animated UI elements.",

  experience:
    "Harsh has experience in web development and frontend development through internship work. His work involved building and improving web interfaces and working with modern web technologies.",

  internship:
    "Harsh completed web development and frontend development internship work where he gained practical experience building websites and applications.",

  education:
    "Harsh completed his B.Tech in Computer Science Engineering and graduated in 2026.",

  degree:
    "Harsh holds a B.Tech degree in Computer Science Engineering and graduated in 2026.",

  certifications:
    "Harsh has completed several certifications: HTML Training Certification from IIT Bombay in 2026, Java Programming Certification from IIT Bombay in 2024, Workshop on Full Stack Developer Certification from SoftPro India in 2024, and OOPS in Java Certification from Geekster in 2024.",

  htmlCertification:
    "Harsh completed an HTML Training Certification from IIT Bombay in 2026. The certification demonstrates practical knowledge of HTML, frontend technologies and responsive website development.",

  javaCertification:
    "Harsh completed a Java Programming Certification from IIT Bombay in 2024. It covered Java programming fundamentals, object-oriented programming and core programming concepts.",

  fullStackCertification:
    "Harsh completed a Workshop on Full Stack Developer Certification from SoftPro India in 2024. It focused on the roadmap to becoming a full stack developer, including frontend, backend, APIs and databases.",

  oopsCertification:
    "Harsh completed an OOPS in Java Certification from Geekster in 2024. It focused on object-oriented programming concepts in Java.",

  contact:
    "You can contact Harsh through email, phone, LinkedIn or the Contact section of this portfolio.",

  email:
    "Harsh's email address is harshmodi841@gmail.com.",

  phone:
    "Harsh's phone number is +91 9696794603.",

  github:
    "https://github.com/HarshModi841",

  linkedin:
    "https://www.linkedin.com/in/harsh-modi-8595a1254",

  availability:
    "Harsh is interested in opportunities related to Full Stack Development, MERN Stack Development, Frontend Development and Software Development.",

  interests:
    "Harsh is interested in web development, full stack development, problem solving, DSA, modern JavaScript technologies and building practical software projects.",

  strengths:
    "Harsh's strengths include problem solving, willingness to learn, adaptability, frontend development and building practical web applications.",

  algorithms:
    "Harsh has worked with algorithms and problem-solving concepts including Dijkstra's algorithm and A* search algorithm, particularly in his ZenDrive project.",

  api:
    "Harsh has experience working with REST APIs and API integration in frontend and full stack applications.",
};

/* =========================================================
   NAVIGATION
========================================================= */

function navigateTo(id) {
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  } else {
    console.warn(`Section #${id} not found.`);
  }
}

/* =========================================================
   RESPONSE ENGINE
========================================================= */

function getResponse(question) {
  const text = question
    .toLowerCase()
    .replace(/[?.,!]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  /* ---------------- GREETING ---------------- */

  if (
    /\b(hi|hello|hey|hii|hiii|good morning|good afternoon|good evening)\b/.test(
      text
    )
  ) {
    return {
      text:
        "Hi! 👋 I'm Harsh's portfolio assistant. You can ask me about Harsh's skills, projects, education, experience, certifications or contact information.",
    };
  }

  /* ---------------- BOT ---------------- */

  if (
    text.includes("your name") ||
    text.includes("who are you") ||
    text.includes("what are you")
  ) {
    return {
      text:
        "I'm Harsh's portfolio assistant 🤖. I can help you explore information about Harsh and this portfolio.",
    };
  }

  /* =====================================================
     CERTIFICATIONS
  ===================================================== */

  if (
    text.includes("html certification") ||
    text.includes("html certificate") ||
    text.includes("html training")
  ) {
    return {
      text: knowledge.htmlCertification,
      action: "certifications",
      actionText: "View Certifications",
    };
  }

  if (
    text.includes("java certification") ||
    text.includes("java certificate") ||
    text.includes("java programming certification")
  ) {
    return {
      text: knowledge.javaCertification,
      action: "certifications",
      actionText: "View Certifications",
    };
  }

  if (
    text.includes("full stack certification") ||
    text.includes("full stack certificate") ||
    text.includes("fullstack certification") ||
    text.includes("softpro")
  ) {
    return {
      text: knowledge.fullStackCertification,
      action: "certifications",
      actionText: "View Certifications",
    };
  }

  if (
    text.includes("oops certification") ||
    text.includes("oops certificate") ||
    text.includes("object oriented certification") ||
    text.includes("object oriented programming certificate") ||
    text.includes("geekster")
  ) {
    return {
      text: knowledge.oopsCertification,
      action: "certifications",
      actionText: "View Certifications",
    };
  }

  if (
    text.includes("certification") ||
    text.includes("certifications") ||
    text.includes("certificate") ||
    text.includes("certificates") ||
    text.includes("achievement") ||
    text.includes("achievements")
  ) {
    return {
      text: knowledge.certifications,
      action: "certifications",
      actionText: "View Certifications",
    };
  }

  /* =====================================================
     CONTACT
  ===================================================== */

  if (
    text.includes("phone") ||
    text.includes("phone number") ||
    text.includes("mobile") ||
    text.includes("mobile number") ||
    text.includes("telephone") ||
    text.includes("call him") ||
    text.includes("call harsh") ||
    text.includes("contact number")
  ) {
    return {
      text: knowledge.phone,
      action: "contact",
      actionText: "View Contact",
      icon: <FaPhone />,
    };
  }

  if (
    text.includes("email") ||
    text.includes("email address") ||
    text.includes("mail id") ||
    text.includes("gmail")
  ) {
    return {
      text: knowledge.email,
      action: "contact",
      actionText: "View Contact",
    };
  }

  if (
    text.includes("contact") ||
    text.includes("reach him") ||
    text.includes("reach harsh") ||
    text.includes("get in touch") ||
    text.includes("how can i contact") ||
    text.includes("how to contact")
  ) {
    return {
      text: knowledge.contact,
      action: "contact",
      actionText: "Go to Contact",
    };
  }

  /* =====================================================
     ABOUT
  ===================================================== */

  if (
    text.includes("who is harsh") ||
    text.includes("tell me about harsh") ||
    text.includes("about harsh") ||
    text.includes("who's harsh") ||
    text.includes("introduce harsh") ||
    text === "about"
  ) {
    return {
      text: knowledge.about,
      action: "about",
      actionText: "View About",
    };
  }

  /* =====================================================
     ROLE
  ===================================================== */

  if (
    text.includes("role") ||
    text.includes("job role") ||
    text.includes("developer role") ||
    text.includes("what does he do") ||
    text.includes("profession") ||
    text.includes("what is his role")
  ) {
    return {
      text: knowledge.role,
    };
  }

  /* =====================================================
     SKILLS
  ===================================================== */

  if (
    text.includes("skill") ||
    text.includes("skills") ||
    text.includes("technology") ||
    text.includes("technologies") ||
    text.includes("tech stack") ||
    text.includes("technical skill") ||
    text.includes("what can he code") ||
    text.includes("what does he know")
  ) {
    return {
      text: knowledge.skills,
      action: "skills",
      actionText: "View Skills",
    };
  }

  /* =====================================================
     FRONTEND
  ===================================================== */

  if (
    text.includes("frontend") ||
    text.includes("front end") ||
    text.includes("user interface") ||
    text.includes("ui development") ||
    text.includes("react") ||
    text.includes("tailwind")
  ) {
    return {
      text: knowledge.frontend,
      action: "skills",
      actionText: "View Frontend Skills",
    };
  }

  /* =====================================================
     BACKEND
  ===================================================== */

  if (
    text.includes("backend") ||
    text.includes("back end") ||
    text.includes("server side") ||
    text.includes("node") ||
    text.includes("express")
  ) {
    return {
      text: knowledge.backend,
      action: "skills",
      actionText: "View Backend Skills",
    };
  }

  /* =====================================================
     LANGUAGES
  ===================================================== */

  if (
    text.includes("programming language") ||
    text.includes("coding language") ||
    text.includes("languages") ||
    text.includes("java") ||
    text.includes("javascript")
  ) {
    return {
      text: knowledge.languages,
      action: "skills",
      actionText: "View Technologies",
    };
  }

  /* =====================================================
     DATABASE
  ===================================================== */

  if (
    text.includes("database") ||
    text.includes("mongodb") ||
    text.includes("mongo")
  ) {
    return {
      text: knowledge.database,
      action: "skills",
      actionText: "View Skills",
    };
  }

  /* =====================================================
     API
  ===================================================== */

  if (
    text.includes("api") ||
    text.includes("rest api") ||
    text.includes("restful") ||
    text.includes("api integration")
  ) {
    return {
      text: knowledge.api,
      action: "skills",
      actionText: "View Skills",
    };
  }

  /* =====================================================
     PROJECTS
  ===================================================== */

  if (
    text.includes("project") ||
    text.includes("projects") ||
    text.includes("what has he built") ||
    text.includes("what did he build") ||
    text.includes("his work") ||
    text.includes("applications")
  ) {
    return {
      text: knowledge.projects,
      action: "projects",
      actionText: "View Projects",
    };
  }

  /* =====================================================
     ZENDRIVE
  ===================================================== */

  if (
    text.includes("zendrive") ||
    text.includes("traffic project") ||
    text.includes("traffic app") ||
    text.includes("smart traffic") ||
    text.includes("route project")
  ) {
    return {
      text: knowledge.zendrive,
      action: "projects",
      actionText: "View ZenDrive",
    };
  }

  /* =====================================================
     WEATHER
  ===================================================== */

  if (text.includes("weather")) {
    return {
      text: knowledge.weather,
      action: "projects",
      actionText: "View Projects",
    };
  }

  /* =====================================================
     TODO
  ===================================================== */

  if (
    text.includes("todo") ||
    text.includes("to do") ||
    text.includes("task app")
  ) {
    return {
      text: knowledge.todo,
      action: "projects",
      actionText: "View Projects",
    };
  }

  /* =====================================================
     EXPERIENCE
  ===================================================== */

  if (
    text.includes("experience") ||
    text.includes("work experience") ||
    text.includes("professional experience") ||
    text.includes("internship") ||
    text.includes("intern")
  ) {
    return {
      text: knowledge.experience,
      action: "experience",
      actionText: "View Experience",
    };
  }

  /* =====================================================
     EDUCATION
  ===================================================== */

  if (
    text.includes("education") ||
    text.includes("degree") ||
    text.includes("college") ||
    text.includes("university") ||
    text.includes("graduation") ||
    text.includes("btech") ||
    text.includes("b tech")
  ) {
    return {
      text: knowledge.education,
      action: "education",
      actionText: "View Education",
    };
  }

  /* =====================================================
     ALGORITHMS
  ===================================================== */

  if (
    text.includes("algorithm") ||
    text.includes("dijkstra") ||
    text.includes("a star") ||
    text.includes("a*") ||
    text.includes("dsa") ||
    text.includes("data structure")
  ) {
    return {
      text: knowledge.algorithms,
      action: "projects",
      actionText: "View Projects",
    };
  }

  /* =====================================================
     INTERESTS
  ===================================================== */

  if (
    text.includes("interest") ||
    text.includes("hobbies") ||
    text.includes("passion")
  ) {
    return {
      text: knowledge.interests,
    };
  }

  /* =====================================================
     STRENGTHS
  ===================================================== */

  if (
    text.includes("strength") ||
    text.includes("good at") ||
    text.includes("best at")
  ) {
    return {
      text: knowledge.strengths,
    };
  }

  /* =====================================================
     HIRING
  ===================================================== */

  if (
    text.includes("hire") ||
    text.includes("hiring") ||
    text.includes("available") ||
    text.includes("job") ||
    text.includes("opportunity") ||
    text.includes("looking for work")
  ) {
    return {
      text: knowledge.availability,
      action: "contact",
      actionText: "Contact Harsh",
    };
  }

  /* =====================================================
     GITHUB
  ===================================================== */

  if (
    text.includes("github") ||
    text.includes("source code") ||
    text.includes("repository") ||
    text.includes("repo")
  ) {
    return {
      text:
        "You can explore Harsh's projects and source code on GitHub.",
      link: knowledge.github,
      linkText: "Open GitHub",
      icon: <FaGithub />,
    };
  }

  /* =====================================================
     LINKEDIN
  ===================================================== */

  if (
    text.includes("linkedin") ||
    text.includes("professional profile")
  ) {
    return {
      text:
        "You can connect with Harsh professionally through LinkedIn.",
      link: knowledge.linkedin,
      linkText: "Open LinkedIn",
      icon: <FaLinkedin />,
    };
  }

  /* =====================================================
     THANK YOU
  ===================================================== */

  if (
    text.includes("thank") ||
    text.includes("thanks")
  ) {
    return {
      text:
        "You're welcome! 😊 Feel free to ask me anything about Harsh's portfolio.",
    };
  }

  /* =====================================================
     GOODBYE
  ===================================================== */

  if (
    text === "bye" ||
    text.includes("goodbye")
  ) {
    return {
      text:
        "Goodbye! 👋 Thanks for visiting Harsh's portfolio.",
    };
  }

  /* =====================================================
     DEFAULT
  ===================================================== */

  return {
    text:
      "I'm not completely sure about that yet. 🤔 You can ask me about Harsh's About section, skills, frontend or backend technologies, projects, ZenDrive, Weather App, To-Do App, experience, internship, education, certifications, phone number, email, GitHub, LinkedIn, algorithms, hiring or contact information.",
  };
}

/* =========================================================
   CHATBOT COMPONENT
========================================================= */

function Chatbot() {
  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text:
        "Hi! 👋 I'm Harsh's portfolio assistant.\n\nAsk me anything about the portfolio.",
    },
  ]);

  const [input, setInput] = useState("");

  const [typing, setTyping] = useState(false);

  const messagesEndRef = useRef(null);

  /* =====================================================
     AUTO SCROLL
  ===================================================== */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typing]);

  /* =====================================================
     SEND MESSAGE
  ===================================================== */

  const sendMessage = (value = input) => {
    const question = value.trim();

    if (!question || typing) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: question,
    };

    setMessages((old) => [...old, userMessage]);

    setInput("");

    const response = getResponse(question);

    const botId = Date.now() + 1;

    setMessages((old) => [
      ...old,
      {
        id: botId,
        sender: "bot",
        text: "",
      },
    ]);

    setTyping(true);

    let index = 0;

    const type = () => {
      if (index >= response.text.length) {
        setTyping(false);

        setMessages((old) =>
          old.map((message) =>
            message.id === botId
              ? {
                  ...message,
                  action: response.action,
                  actionText: response.actionText,
                  link: response.link,
                  linkText: response.linkText,
                  icon: response.icon,
                }
              : message
          )
        );

        return;
      }

      index++;

      setMessages((old) =>
        old.map((message) =>
          message.id === botId
            ? {
                ...message,
                text: response.text.slice(0, index),
              }
            : message
        )
      );

      setTimeout(type, 20);
    };

    setTimeout(type, 350);
  };

  /* =====================================================
     QUICK QUESTIONS
  ===================================================== */

  const quickQuestions = [
    "Who is Harsh?",
    "What are his skills?",
    "Tell me about ZenDrive",
    "What are his certifications?",
    "What is his phone number?",
    "How can I contact him?",
  ];

  /* =====================================================
     UI
  ===================================================== */

  return (
    <>
      {open && (
        <div className="chatbot-window">

          {/* HEADER */}

          <div className="chatbot-header">

            <div className="chatbot-header-info">

              <div className="chatbot-avatar">
                <FaRobot />
              </div>

              <div>
                <h3>Harsh's AI Assistant</h3>

                <span className="chatbot-status">
                  <i className="online-dot"></i>
                  Online
                </span>
              </div>

            </div>

            <button
              className="chatbot-close"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
            >
              <FaTimes />
            </button>

          </div>

          {/* MESSAGES */}

          <div className="chatbot-messages">

            {messages.map((message) => (

              <div
                key={message.id}
                className={`chat-message ${
                  message.sender === "user"
                    ? "user-message"
                    : "bot-message"
                }`}
              >

                <div className="message-bubble">
                  {message.text}
                </div>

                {/* NAVIGATION BUTTON */}

                {message.action && (
                  <button
                    className="chatbot-navigation"
                    onClick={() => {
                      setOpen(false);

                      setTimeout(() => {
                        navigateTo(message.action);
                      }, 150);
                    }}
                  >
                    {message.actionText}
                    <FaArrowRight />
                  </button>
                )}

                {/* EXTERNAL LINK */}

                {message.link && (
                  <a
                    href={message.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chatbot-navigation"
                  >
                    {message.icon}
                    {message.linkText}
                    <FaArrowRight />
                  </a>
                )}

              </div>

            ))}

            {/* TYPING INDICATOR */}

            {typing && (
              <div className="chat-message bot-message">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* QUICK QUESTIONS */}

          <div className="chatbot-quick">

            {quickQuestions.map((question) => (
              <button
                key={question}
                disabled={typing}
                onClick={() => sendMessage(question)}
              >
                {question}
              </button>
            ))}

          </div>

          {/* INPUT */}

          <div className="chatbot-input-area">

            <input
              type="text"
              placeholder={
                typing
                  ? "Typing..."
                  : "Ask me something..."
              }
              value={input}
              disabled={typing}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
            />

            <button
              disabled={
                typing ||
                !input.trim()
              }
              onClick={() => sendMessage()}
              aria-label="Send message"
            >
              <FaPaperPlane />
            </button>

          </div>

        </div>
      )}

      {/* FLOATING CHATBOT BUTTON */}

      <button
        className="chatbot-button"
        onClick={() => setOpen(!open)}
        aria-label={
          open
            ? "Close chatbot"
            : "Open chatbot"
        }
      >
        {open ? <FaTimes /> : <FaRobot />}
      </button>
    </>
  );
}

export default Chatbot;