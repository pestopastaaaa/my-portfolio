
import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../data/projects";
import type React from "react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [flipped, setFlipped] = useState(false);

    const [currentImage, setCurrentImage] = useState(0);
    const [currentDescriptionPage, setCurrentDescriptionPage] = useState(0);

    const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();

    setCurrentImage((prev) =>
        (prev + 1) % project.images.length
    );
    };

    const previousImage = (e: React.MouseEvent) => {
    e.stopPropagation();

    setCurrentImage((prev) =>
        (prev - 1 + project.images.length) % project.images.length
    );
    };

    const descriptionPages =
        project.descriptionPages?.length
            ? project.descriptionPages
            : [project.description];

        const displayedDescriptionPage = Math.min(
        currentDescriptionPage,
        descriptionPages.length - 1
        );

  return (
    <motion.div
      className={`project-card ${project.featured ? "featured-card" : ""}`}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.25 }}
      onClick={() => setFlipped(!flipped)}
    >
      <div className={`project-card-inner ${flipped ? "is-flipped" : ""}`}>
        {/* FRONT */}
        <div className="project-card-front">
            <div className="project-image">

            {project.images.length > 0 ? (
                <>
                <img
                    key={currentImage}
                    src={project.images[currentImage]}
                    alt={`${project.title} screenshot ${currentImage + 1}`}
                />

                {project.images.length > 1 && (
                    <>
                    <button
                        className="slideshow-arrow slideshow-prev"
                        onClick={previousImage}
                        aria-label="Previous image"
                    >
                        ‹
                    </button>

                    <button
                        className="slideshow-arrow slideshow-next"
                        onClick={nextImage}
                        aria-label="Next image"
                    >
                        ›
                    </button>

                    <div className="slideshow-dots">
                        {project.images.map((_, index) => (
                        <button
                            key={index}
                            className={`slideshow-dot ${
                            currentImage === index ? "active" : ""
                            }`}
                            onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImage(index);
                            }}
                            aria-label={`Go to image ${index + 1}`}
                        />
                        ))}
                    </div>
                    </>
                )}
                </>
            ) : (
                <span className="project-image-placeholder">✦</span>
            )}

            </div>

          <div className="project-card-content">
            <span className="project-category">{project.category}</span>

            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>

                {/* TECHNOLOGY TAGS */}
                <div className="project-front-technologies">
                {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                ))}
                </div>

            {project.achievement && (
              <span className="project-achievement">
                ✨ {project.achievement}
              </span>
            )}

            <div className="project-card-hint">
              <span>Click to explore</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="project-card-back">
          <span className="project-category">{project.category}</span>

          <h3>{project.title}</h3>

        <div className="project-description-area">
        <p className="project-description">
            {descriptionPages[displayedDescriptionPage]}
        </p>

        {descriptionPages.length > 1 && (
            <div className="description-pagination">
            <button
                type="button"
                onClick={(e) => {
                e.stopPropagation();
                setCurrentDescriptionPage((prev) =>
                    (prev - 1 + descriptionPages.length) %
                    descriptionPages.length
                );
                }}
                aria-label="Previous description page"
            >
                ‹
            </button>

            <span>
                {displayedDescriptionPage + 1} / {descriptionPages.length}
            </span>

            <button
                type="button"
                onClick={(e) => {
                e.stopPropagation();
                setCurrentDescriptionPage((prev) =>
                    (prev + 1) % descriptionPages.length
                );
                }}
                aria-label="Next description page"
            >
                ›
            </button>
            </div>
        )}
        </div>

          <div className="project-technologies">
            {project.technologies.length > 0 ? (
              project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))
            ) : (
              <span>More details coming soon</span>
            )}
          </div>

            <div className="project-links">
            {/* Custom links */}
            {project.links?.map((link) => (
                <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                >
                {link.label.toLowerCase().includes("github") ? (
                    <FaGithub size={16} />
                ) : (
                    <ExternalLink size={16} />
                )}
                {link.label}
                </a>
            ))}

            {/* GitHub link */}
            {project.github && (
                <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                >
                <FaGithub size={16} /> GitHub
                </a>
            )}

            {/* Demo link */}
            {project.demo && (
                <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                >
                <ExternalLink size={16} /> Live Demo
                </a>
            )}
            </div>

          <button
            className="flip-back-button"
            onClick={(e) => {
              e.stopPropagation();
              setFlipped(false);
            }}
          >
            <ArrowLeft size={15} /> Back to front
          </button>
        </div>
      </div>
    </motion.div>
  );
}
