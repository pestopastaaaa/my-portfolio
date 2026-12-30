
export type ProjectCategory =
  | "AI & Data"
  | "Systems"
  | "Web & Design"
  | "Games & Creative";

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  subtitle: string;
  description: string;
  technologies: string[];
  achievement?: string;
  featured?: boolean;
  images: string[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Quant Research Dashboard",
    github: "https://github.com/pestopastaaaa/Catalyst-QT",
    category: "AI & Data",
    subtitle: "Research-driven quantitative finance",
    description:
      "Developed a quantitative research dashboard informed by independent research and interviews with quantitative analysts. The project focused on understanding user needs and translating research insights into a practical product.",
    technologies: [],
    achievement: "2nd Place · Quant Research Stream · CISSA Hackathon",
    featured: true,
    images: [
    "/images/projects/quantboard.png",
    "/images/projects/quantboard-2.png",
    "/images/projects/quantboard-3.png",
    ],
  },
  {
    id: 2,
    title: "Cascade AI",
    category: "AI & Data",
    subtitle: "Strategic game-playing AI",
    description:
      "Developed an AI agent capable of making strategic decisions in a competitive game environment, exploring search algorithms and game-playing strategies.",
    technologies: [],
    images: [
        "/images/projects/cascade-ai.png",
    ],
  },
  {
    id: 3,
    title: "AI Voice Assistant",
    github: "https://github.com/RithihaR/Onboardly",
    category: "AI & Data",
    subtitle: "Making workplace information accessible",
    description:
      "Created a voice-based assistant during a hackathon to help workers access workplace and legal documents. Users could listen to information, ask questions and receive responses in their own language.",
    technologies: ["ElevenLabs"],
    achievement: "Hackathon Project",
    images: [
        "/images/projects/onboardly.png",
        "/images/projects/onboardly-2.png",
    ],
  },
  {
    id: 4,
    title: "AI Exam Marking Interface",
    category: "AI & Data",
    subtitle: "Supporting faster exam marking",
    description:
      "Developed a university capstone project exploring how AI could help tutors and professors mark computing exams more efficiently through an interactive marking interface.",
    technologies: ["React.js", "Qwen"],
    images: [
        "/images/projects/ai-marking.png",
    ],
  },
  {
    id: 5,
    title: "Rust Battleships",
    category: "Systems",
    subtitle: "Networking and systems programming",
    description:
      "Built a Battleships game in Rust, working with TCP networking, client-server communication and message framing.",
    technologies: ["Rust", "TCP"],
    images: [
        "/images/projects/rust-battleships.png",
    ],
  },
  {
    id: 6,
    title: "CPU Scheduling Simulator",
    category: "Systems",
    subtitle: "Exploring operating system scheduling",
    description:
      "Implemented and explored different CPU scheduling algorithms, comparing how operating systems allocate processing time across competing processes.",
    technologies: [
      "FCFS",
      "SJF",
      "Round Robin",
      "Priority Scheduling",
      "MLFQ",
    ],
    images: [
        "/images/projects/scheduling.png",
    ],
  },
  {
    id: 7,
    title: "EnAccess Maps",
    demo: "https://www.enaccessmaps.com/",
    category: "Web & Design",
    subtitle: "Technology for accessible spaces",
    description:
      "Worked on an accessibility-focused mapping platform designed to help people using mobility aids, older adults and people with disabilities discover more accessible venues.",
    technologies: ["Next.js", "TypeScript"],
    images: [
        "/images/projects/enacess.png",
        "/images/projects/enacess-2.png",
    ],
  },
  {
    id: 8,
    title: "Katchup",
    category: "Web & Design",
    subtitle: "Frontend design and development",
    description:
      "Contributed to frontend design and development for Katchup, working on interface concepts and bringing designs to life.",
    technologies: ["Figma", "Framer"],
    images: [
        "/images/projects/katchup.png",
        "/images/projects/katchup-2.png",
        "/images/projects/katchup-3.png",
    ],
  },
  {
    id: 9,
    title: "Game Developers Club Design",
    demo: "https://stegostudios.gamemakersclub.org/",
    category: "Web & Design",
    subtitle: "Designing for a gaming community",
    description:
      "Created frontend design concepts for the university Game Developers Club, exploring layouts and visual direction for its online presence.",
    technologies: ["Figma"],
    images: [
        "/images/projects/stego.png",
        "/images/projects/stego-2.png",
    ],
  },
  {
    id: 10,
    title: "Star Map Stories",
    github:"https://github.com/SamHarbi/SkySocial",
    category: "Games & Creative",
    subtitle: "Stories written in the stars",
    description:
      "Designed an interactive star map where users can explore stars and constellations, discover stories and myths from different cultures, and record their own personal stories.",
    technologies: [],
    images: [
        "/images/projects/ourstarssky.png",
    ],
  },
  {
    id: 11,
    title: "Unity 3D Game",
    category: "Games & Creative",
    subtitle: "Experimenting with 3D graphics",
    description:
      "Created a 3D game in Unity, experimenting with different shaders and visual effects to explore real-time graphics and game development.",
    technologies: ["Unity", "Shaders"],
    images: [
        "/images/projects/verdant.png",
        "/images/projects/verdant-2.png",
    ],
  },
  {
    id: 12,
    title: "RPG Game",
    demo: "https://pestopastaa.itch.io/cybernetic-odyssey-prototype-1",
    category: "Games & Creative",
    subtitle: "Building an interactive game world",
    description:
      "Developed a role-playing game, exploring interactive gameplay and game mechanics.",
    technologies: [],
    images: [
        "/images/projects/cyber.png",
        "/images/projects/cyber-2.png",
    ],
  },
];
