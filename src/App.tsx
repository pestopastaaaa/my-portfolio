
import { useState } from 'react';
import { motion } from 'motion/react';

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

function App() {
  const [activeMenu, setActiveMenu] = useState('Home');

  const navigation = [
    'Home',
    'About',
    'Projects',
    'My Toolkit',
    'Contact',
  ];

  return (
    <main className="portfolio">

      {/* Floating decorations */}
      <div className="sky-decoration">
        <motion.div
          className="cloud cloud-one"
          animate={{ x: [0, 25, 0] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="cloud cloud-two"
          animate={{ x: [0, -20, 0] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="floating-star star-one"
          animate={{ y: [0, -12, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✦
        </motion.div>

        <motion.div
          className="floating-star star-two"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          ✧
        </motion.div>
      </div>

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">✿</span>
          jessie's world
        </a>

        <nav className="nav-links">
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(' ', '-')}`}
              className={
                activeMenu === item ? 'nav-link active' : 'nav-link'
              }
              onClick={() => setActiveMenu(item)}
            >
              {item}
            </a>
          ))}
        </nav>

        <a href="#contact" className="contact-button">
          Say hello <Sparkles size={15} />
        </a>
      </header>

      {/* Hero */}
      <section className="hero" id="home">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="welcome-tag">
            <Star size={14} />
            <span>Welcome to my little corner of the internet</span>
          </div>

          <p className="handwritten">Oh, hello there!</p>

          <h1>
            I'm Jessie<span className="pink-dot">.</span>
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

            <a href="#about" className="secondary-button">
              A little about me
            </a>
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

        {/* Mascot */}
        <motion.div
          className="mascot-area"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="mascot-glow" />

          <motion.div
            className="mascot"
            animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <div className="mascot-antenna">✦</div>
            <div className="mascot-face">
              <div className="mascot-eyes">
                <span />
                <span />
              </div>
              <div className="mascot-cheeks">
                <span />
                <span />
              </div>
              <div className="mascot-smile" />
            </div>
            <div className="mascot-body" />
          </motion.div>

          <div className="mascot-note">
            <span>✎</span> your friendly neighbourhood coder!
          </div>
        </motion.div>

      </section>

      <footer className="hero-footer">
        <span>Made with curiosity & a little bit of magic ✦</span>
        <span>Scroll to explore ↓</span>
      </footer>

    </main>
  );
}

export default App;
