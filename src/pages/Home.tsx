import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import { motion } from 'motion/react';
import { Link } from "react-router-dom";

import "../styles/Projects.css";
import "../styles/Toolkit.css";
import "../styles/Contact.css";

import { toolkitCategories } from "../data/toolkit";


import {
  Mail,
  ArrowDown,
  Sparkles,
  Star,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import cloud from "../assets/clouds/cloud-4.png";
import star from "../assets/stars/star-2.png";
import profile from "../assets/profile/profile-2.jpg";

function App() {

    const [activeCategory, setActiveCategory] = useState("All");

    const categories = [
    "All",
    "AI & Data",
    "Systems",
    "Web & Design",
    "Games & Creative",
    ];

    const filteredProjects =
    activeCategory === "All"
        ? projects
        : projects.filter(
            (project) => project.category === activeCategory
        );

  return (
    <main className="portfolio">

      {/* Hero */}
      <section className="hero" id="home">

        {/*Cloud and star*/}
        <motion.img
          src={cloud}
          alt=""
          className="floating-cloud cloud-one"
          animate={{ x: [0, 15, 0], y: [0, -12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.img
          src={cloud}
          alt=""
          className="floating-cloud cloud-two"
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.img
          src={star}
          alt=""
          className="floating-star star-one"
          animate={{ rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >

          <p className="handwritten">Welcome to my little corner of the internet</p>

          <h1>
            I'm Jessie<span className="yellow-dot">.</span>
            <br />
            I build things
            <br />
            <span className="gradient-text">
              with code & curiosity.
            </span>
          </h1>

          <p className="hero-description">
            Software developer, problem solver and enthusiastic
            builder of things. I love exploring technology,
            solving interesting problems and bringing ideas to life.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore my projects
              <ArrowDown size={17} />
            </a>

            <Link to="/about" className="secondary-button">
              A little about me
            </Link>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/pestopastaaaa"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://linkedin.com/in/jessie-jeyasingh"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} />
            </a>

            <a
              href="mailto:jessie.josephjeyasingh@gmail.com"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        {/*Camera frame */}
        <motion.div
          className="camera-frame"
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="camera-top">
            <span>JESSIE CAM</span>
            <span className="camera-rec">
              <span className="rec-dot" /> REC
            </span>
          </div>

          <div className="camera-screen">
            <img
              src={profile}
              alt="Portrait of Jessie"
              className="profile-photo"
            />

            <div className="viewfinder-corners">
              <span className="corner top-left" />
              <span className="corner top-right" />
              <span className="corner bottom-left" />
              <span className="corner bottom-right" />
            </div>

            <div className="focus-crosshair">+</div>

            <span className="camera-timestamp">12:28 PM</span>
            <span className="camera-label">HELLO WORLD!</span>
          </div>

          <div className="camera-bottom">
            <span>PHOTO MODE</span>
            <span>● ● ●</span>
          </div>
        </motion.div>

      </section>

        {/* PROJECTS SECTION */}
        <section className="projects-section" id="projects">

        <div className="projects-header">
            <span className="projects-eyebrow">
            ✦ A little collection of things I've built
            </span>

            <h2>
            My <span>Projects</span>
            </h2>

            <p className="projects-description">
            From AI experiments and software engineering to games and creative
            ideas, here's a collection of things I've worked on, explored and
            brought to life.
            </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="project-filters">
            {categories.map((category) => (
            <button
                key={category}
                className={`project-filter ${
                activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
            >
                {category}
            </button>
            ))}
        </div>

        {/* PROJECT CARDS */}
        <div className="projects-grid">
            {filteredProjects.map((project) => (
            <ProjectCard
                key={project.id}
                project={project}
            />
            ))}
        </div>

        </section>

        {/* TOOLKIT SECTION */}

        <section className="toolkit-section" id="toolkit">
        <div className="toolkit-header">
            <span className="toolkit-eyebrow">
            ✦ The things behind the code
            </span>

            <h2>
            My <span>Toolkit</span>
            </h2>

            <p>
            A collection of languages, technologies and tools
            I've picked up along the way.
            </p>
        </div>

        <div className="toolkit-grid">
            {toolkitCategories.map((category) => (
            <div
                className={`toolkit-card toolkit-${category.color}`}
                key={category.id}
            >
                <div className="toolkit-card-top">
                <div className="toolkit-icon">
                    {category.icon}
                </div>

                <span className="toolkit-card-number">
                    0{category.id}
                </span>
                </div>

                <h3>{category.title}</h3>

                <p className="toolkit-card-description">
                {category.subtitle}
                </p>


                <div className="toolkit-skills">
                {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                    <span className="toolkit-skill" key={skill.name}>
                        <SkillIcon className="toolkit-skill-icon" />
                        {skill.name}
                    </span>
                    );
                })}
                </div>

            </div>
            ))}
        </div>
        </section>


        {/*CONTACT SECTION */}
        <section className="contact-section" id="contact">
        <div className="contact-content">
            <span className="contact-eyebrow">
            ✦ Have a project in mind?
            </span>

            <h2>
            Let's make something <span>happen!</span>
            </h2>

            <p className="contact-description">
            Whether you have an opportunity, want to collaborate,
            or just want to say hello, my inbox is always open.
            </p>

            <a
            href="mailto:jessie.josephjeyasingh@gmail.com"
            className="contact-button"
            >
            <span>Get in touch</span>
            <span>↗</span>
            </a>

            <div className="contact-socials">
            <a
                href="https://www.linkedin.com/in/jessie-jeyasingh/"
                target="_blank"
                rel="noopener noreferrer"
            >
                LinkedIn ↗
            </a>

            <a
                href="https://github.com/pestopastaaaa"
                target="_blank"
                rel="noopener noreferrer"
            >
                GitHub ↗
            </a>
            </div>
        </div>

        <div className="contact-decoration contact-star">
            ✳
        </div>

        <div className="contact-decoration contact-sparkle">
            ✦
        </div>


        </section>





        <footer className="hero-footer">
        <div className="footer-socials">
            <a
            href="https://github.com/pestopastaaaa"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            >
            <FaGithub size={19} />
            </a>

            <a
            href="https://linkedin.com/in/jessie-jeyasingh"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            >
            <FaLinkedin size={19} />
            </a>

            <a
            href="mailto:jessie.josephjeyasingh@gmail.com"
            aria-label="Email"
            >
            <Mail size={19} />
            </a>
        </div>
        </footer>


    </main>
  );
}

export default App;
