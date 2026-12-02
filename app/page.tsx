
"use client";

import { useState } from "react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "MySQL",
  "Graphic Design",
  "Video Editing",
];

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A responsive website showcasing my skills, projects, and professional background.",
    technologies: ["Next.js", "TypeScript", "CSS"],
    github: "https://github.com/yourusername/portfolio",
  },
  {
    title: "EthioAI Business Assistant",
    description:
      "An AI-powered business assistant concept designed to help small businesses.",
    technologies: ["Next.js", "MySQL", "AI"],
    github: "https://github.com/yourusername/ethioai",
  },
  {
    title: "Student Management System",
    description:
      "A web application concept for managing student information and academic records.",
    technologies: ["React", "MySQL"],
    github: "https://github.com/yourusername/student-system",
  },
];

const services = [
  {
    icon: "01",
    title: "Web Development",
    description:
      "Modern, responsive websites using React and Next.js.",
  },
  {
    icon: "02",
    title: "Database Development",
    description:
      "Database design and management using MySQL.",
  },
  {
    icon: "03",
    title: "Graphic Design",
    description:
      "Creative visual designs for websites and digital projects.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          MIKIR<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="hire-btn">
          Hire Me
        </a>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome">COMPUTER SCIENCE STUDENT</p>

          <h1>
            Hi, I&apos;m <span>Mikir Getasew</span>
          </h1>

          <h2>Web Developer &amp; Programmer</h2>

          <p className="hero-description">
            I am a Computer Science student passionate about
            programming, technology, and building useful digital
            solutions. I create modern websites and web applications
            that solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="/cv.pdf" download className="secondary-btn">
              Download CV ↓
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/yourusername"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://t.me/yourusername"
              target="_blank"
              rel="noreferrer"
            >
              Telegram ↗
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-border">
            <img
              src="/images/me.jpg"
              alt="Mikir Getasew"
            />
          </div>

          <div className="floating-card">
            <span>💻</span>
            <div>
              <strong>Computer Science</strong>
              <p>Student &amp; Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <p className="section-label">ABOUT ME</p>

        <h2 className="section-title">
          Passionate About Technology
        </h2>

        <div className="about-content">
          <p>
            I am a Computer Science student at Injibara University
            with a strong interest in web development and software
            engineering.
          </p>

          <p>
            I enjoy learning new technologies, solving programming
            problems, and developing digital solutions that can
            help people and businesses.
          </p>

          <p>
            My current interests include frontend development,
            database management, artificial intelligence, and
            building modern web applications.
          </p>
        </div>

        <div className="about-stats">
          <div>
            <h3>CS</h3>
            <p>Student</p>
          </div>

          <div>
            <h3>Web</h3>
            <p>Development</p>
          </div>

          <div>
            <h3>AI</h3>
            <p>Enthusiast</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <p className="section-label">MY SKILLS</p>

        <h2 className="section-title">
          Technologies I Work With
        </h2>

        <p className="section-description">
          Tools and technologies I use to build digital solutions
          and continue learning.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <p className="section-label">MY PROJECTS</p>

        <h2 className="section-title">
          Projects I Have Worked On
        </h2>

        <p className="section-description">
          A selection of my web development and software
          development projects.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-top">
                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="project-icon">↗</span>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-stack">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section">
        <p className="section-label">WHAT I DO</p>

        <h2 className="section-title">My Services</h2>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <span className="service-number">
                {service.icon}
              </span>

              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact-section">
        <p className="section-label">GET IN TOUCH</p>

        <h2 className="section-title">Let&apos;s Work Together</h2>

        <p className="section-description">
          Have a project idea or want to work together?
          Feel free to contact me.
        </p>

        <a
          href="mailto:mikir9475@gmail.com"
          className="primary-btn"
        >
          Contact Me →
        </a>

        <div className="contact-links">
          <a href="mailto:mikir9475@gmail.com">Email</a>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://t.me/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            Telegram
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          MIKIR<span>.</span>
        </a>

        <p>
          © 2026 Mikir Getasew.  
          All rights reserved.
        </p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
