
import "./About.css";
import photo1 from "../assets/about/jessie-1.jpg";
import photo2 from "../assets/about/jessie-2.jpg";
import photo3 from "../assets/about/jessie-4.jpg";

import Sticker from "../components/Sticker";
import bubble from "../assets/about/scrapbook/stickers/bubble.png"
import cherry from "../assets/about/scrapbook/stickers/cherry.png"
import seashell from "../assets/about/scrapbook/stickers/seashell.png"
import strawberry from "../assets/about/scrapbook/stickers/strawberry.png"


import ReelsPhone from "../components/ReelsPhone";

import ScrapbookStudio from "../components/ScrapbookStudio";

const interests = [
  {
    emoji: "🎮",
    title: "Gaming",
    description:
      "Exploring different games, discovering new worlds and appreciating thoughtful game design.",
    note: "player one",
    colour: "blue",
  },
  {
    emoji: "🕹️",
    title: "Game development",
    description:
      "Experimenting with interactive experiences and bringing ideas to life through code.",
    note: "building worlds",
    colour: "green",
  },
  {
    emoji: "📸",
    title: "Content creation",
    description:
      "Creating social media content, experimenting with ideas and finding creative ways to tell stories.",
    note: "say cheese!",
    colour: "yellow",
  },
  {
    emoji: "🎹",
    title: "Playing piano",
    description:
      "Taking a break from screens and enjoying music, one song at a time.",
    note: "a little melody",
    colour: "pink",
  },
  {
    emoji: "🏋️‍♀️",
    title: "Fitness",
    description:
      "Staying active, challenging myself and celebrating progress along the way.",
    note: "stronger every day",
    colour: "green",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <ScrapbookStudio />

      {/* PAGE INTRO */}
      <header className="about-heading">
        <span className="handwritten">a little more about me ✿</span>
        <h1>Behind the code.</h1>
        <p>
          My background, what I enjoy creating, and
          the things that inspire me.
        </p>
      </header>



        {/* PERSONAL INTRODUCTION */}
        <section className="about-intro">

        <div className="intro-paper" data-scrapbook-anchor="intro-paper">
            <span className="paper-label">01 / INTRODUCTION</span>
            <h2>Hi, I'm Jessie!</h2>

            <p>
            I'm a Computing and Software Systems graduate
            from the University of Melbourne, with a strong
            interest in technology, problem-solving and
            building meaningful digital experiences.
            </p>

            <p>
            With a background in computing and mathematics,
            I enjoy approaching challenges analytically
            while exploring creative ways to bring ideas
            to life.
            </p>

            <p>
            I'm particularly interested in software
            development, interactive experiences and
            technology that makes a practical difference.
            I'm always looking to learn, experiment and
            take on new challenges.
            </p>

            <span className="handwritten intro-note">
            curious by nature, developer by choice ♡
            </span>
            
        </div>

        {/* PHOTO COLLAGE */}
        <div className="photo-collage" data-scrapbook-anchor="photo-collage">

            <div className="collage-photo photo-main">
            <img
                src={photo1}
                alt="Portrait of Jessie"
            />
            </div>

            <div className="collage-photo photo-small photo-top">
            <img
                src={photo2}
                alt="Jessie enjoying one of her hobbies"
            />
            </div>

            <div className="collage-photo photo-small photo-bottom">
            <img
                src={photo3}
                alt="A snapshot from Jessie's life"
            />
            </div>

            <span className="handwritten collage-caption">
            little moments ♡
            </span>

            <span className="collage-star">✳</span>

            {/* STICKER COLLAGE */}

              <Sticker src={bubble} className="sticker-bubble" />
              <Sticker src={cherry} className="sticker-cherry" />
              <Sticker src={seashell} className="sticker-seashell" />
              <Sticker src={strawberry} className="sticker-strawberry" />


        </div>

        </section>



      {/* EDUCATION */}
      <section className="education-section" data-scrapbook-anchor="education">
        <div className="section-heading">
          <span className="handwritten">the learning journey</span>
          <h2>My education</h2>
          <p>A little timeline of where it all started.</p>
        </div>




        <div className="education-timeline">

        <article className="education-card school-card"
         data-scrapbook-anchor="high-school"
        >
            <span className="paper-label">HIGH SCHOOL</span>
            <span className="education-year">2019 — 2022</span>

            <h3>The Mac.Robertson's Girls High School</h3>

            <p>Secondary education</p>

            <p className="education-description">
            My high school years, where I developed my
            academic foundations and explored my interests
            across different subjects.
            </p>

            <span className="handwritten">
            chapter one ✎
            </span>
        </article>

        <div className="timeline-connector">✦</div>

        <article className="education-card uni-card"
         data-scrapbook-anchor="university"
        >
            <span className="paper-label">UNIVERSITY</span>
            <span className="education-year">2023 — 2026</span>

            <h3>University of Melbourne</h3>

            <p>Bachelor of Science</p>

            <p className="education-description">
            Computing and Software Systems, alongside
            further study in mathematics, statistics
            and stochastic processes.
            </p>

            <span className="handwritten">
            chapter two ♡
            </span>
        </article>

        </div>



      </section>

      {/* INTERESTS */}
      <section className="interests-section" data-scrapbook-anchor="interests">
        <div className="section-heading">
          <span className="handwritten">outside the terminal...</span>
          <h2>Things I love</h2>
          <p>
            Because there's more to me than just code!
          </p>
        </div>

        <div className="interest-grid">
          {interests.map((interest, index) => (
            <article
              className={`interest-card ${interest.colour}`}
              key={interest.title}
              data-scrapbook-anchor={`interest-${index}`}
            >
              <span className="interest-number">
                0{index + 1}
              </span>

              <span className="interest-emoji">
                {interest.emoji}
              </span>

              <h3>{interest.title}</h3>
              <p>{interest.description}</p>

              <span className="handwritten interest-note">
                {interest.note}
              </span>
            </article>
          ))}
        </div>
      </section>

      <ReelsPhone />

      <footer className="about-footer">
        <span className="handwritten">
          thanks for stopping by! ♡
        </span>
      </footer>

    </main>
  );
}
