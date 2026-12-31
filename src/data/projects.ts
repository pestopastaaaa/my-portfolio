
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
  description?: string;
  descriptionPages?: string[];
  technologies: string[];
  achievement?: string;
  featured?: boolean;
  images: string[];
  github?: string;
  demo?: string;
  

  links?: {
    label: string;
    url: string;
  }[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Strategy Autopsy: Quant Dashboard",
    github: "https://github.com/pestopastaaaa/Catalyst-QT",
    category: "AI & Data",
    subtitle: "Research-driven quantitative finance",
    description: "Strategy Autopsy is a risk dashboard that shows traders what a trade really costs, beyond the price on the screen. Our team of three built it for a CISSA hackathon, where it placed second in the quant research stream. We started by interviewing four practising and aspiring quant traders, and their answers shaped the product. One explained why past trades can’t rebuild a full order book, so we narrowed our plan to a detector that gives a minimum estimate of the liquidity a large order used up. The dashboard simulates large Bitcoin orders against real Binance order book data, estimates volatility and bid-ask spread from past trades, and checks a sample options portfolio against risk limits. I wrote the Python engines behind it: the order-matching simulator, the sweep detector and the options risk engine. Built with Python, TypeScript, Next.js, React and Supabase.",
    technologies: ["Python", "TypeScript", "Next.js", "React", "Supabase"],
    achievement: "2nd Place · Quant Research Stream · CISSA Hackathon",
    featured: true,
    images: [
    "/images/projects/quantboard.png",
    "/images/projects/quantboard-2.png",
    "/images/projects/quantboard-3.png",
    ],
    links: [{label:"video demo", url:"https://www.youtube.com/watch?v=dJpZ3G_OdX8&t=25s"}],
  },
  {
    id: 2,
    title: "Cascade AI Agent",
    category: "AI & Data",
    github: "https://github.com/pestopastaaaa/AI_Project_PartA",
    subtitle: "Strategic game-playing AI",
    description: "Cascade is a two-player strategy board game created by the University of Melbourne, where players stack tokens, capture rivals and topple towers to push opponents off an 8x8 board. For our Artificial Intelligence subject, my partner and I first wrote an A* search solver for a single-player version, then an agent that plays the full game under strict limits of 180 seconds and 250 MB per game. It looks ahead using Principal Variation Search, a faster form of alpha-beta search, supported by a compact bitboard, cached positions and a time manager. Because the game is new and has no published strategy, we generated our own data, playing about 600 games to tune the agent with hill climbing, a genetic algorithm and a machine-learned linear model. The submitted agent went unbeaten in our final 20-game benchmark, with 14 wins and 6 draws. I built most of the game-playing agent and ran the machine learning experiments across two laptops, and we wrote the solver together. Built with Python.",
    technologies: ["Python", "A* Search", "PVS", "Alpha-Beta Search", "ML linear model"],
    images: [
        "/images/projects/cascade-ai.png",
    ],
    links: [{label:"Github", url:"https://github.com/pestopastaaaa/AI_Project_PartB"}],
  },
  {
    id: 3,
    title: "Onboardly: AI Voice Assistant",
    github: "https://github.com/RithihaR/Onboardly",
    category: "AI & Data",
    subtitle: "Making workplace information accessible",
    description: "Onboardly is an AI onboarding assistant that helps new employees understand their training instead of just clicking through it. Our team of five built it for a hackathon. New hires work through their company’s training and pass a quick quiz before moving to the next module. If they get stuck, they can type or speak a question in their own language and hear a spoken answer. Google’s Gemini is told to answer workplace questions only from the training material, and anything it can’t answer is logged for follow-up. We showed the idea with two fictional companies, a warehouse and a software team, running on one shared codebase. I built the onboarding experience and the Supabase-backed module system that lets one codebase serve both companies. Built with TypeScript, Next.js, React, Tailwind CSS, Supabase, Gemini and ElevenLabs.",

      technologies: ["ElevenLabs", "TypeScript", "Next.js", "React", "Tailwind CSS", "Supabase", "Gemini"],
    achievement: "Hackathon Project",
    images: [
        "/images/projects/onboardly.png",
        "/images/projects/onboardly-2.png",
    ],
    links: [{label:"video demo", url:"https://www.youtube.com/watch?v=Q7QUF7fKY-8&t=2s"}],
  },
  {
    id: 4,
    title: "AutoMarktic: AI Exam Marking Interface",
    category: "AI & Data",
    subtitle: "Supporting faster exam marking",
    description:
      "AutoMarktic is a web app that helps university staff mark programming exams faster, built by a team of five for a client as our capstone IT project. Tutors import exam answers from Canvas, mark identical short answers as a group, and run students’ Python code against automated tests in isolated Docker containers. When code has a syntax error, an AI model running on the marker’s own computer suggests a small fix, so student work never goes to an outside AI service. A person always confirms the final mark, and answer locking lets several tutors work on the same exam. I was the team’s scrum master: I ran our agile ceremonies, took the meeting minutes and managed our whole Confluence space. We designed the app together, and I prototyped the login and sign-up pages and an approach to concurrent marking. Built with React, TypeScript, Vite, Python, SQLite, Docker and a fine-tuned Qwen model.",
    technologies: ["React", "Qwen", "TypeScript", "Vite", "Python", "Docker"],
    images: [
        "/images/projects/ai-marking.png",
    ],
  },
  {
    id: 5,
    title: "TCP Battleships",
    category: "Systems",
    subtitle: "Networking and systems programming",
    description:
      "A multiplayer Battleship server and client library written in Rust, built for my Computer Systems subject while I was learning the language. I designed the communication protocol from scratch on top of TCP, combining readable text commands with raw binary data. The server runs many games at once: it matches players by game ID, gives each game its own thread, and uses locks to share a game engine that is not safe for threads to use at the same time. It also checks every message it receives, so a player who disconnects or sends bad data ends only their own game, and a client that connects and goes silent does not hold up anyone else. Built with Rust using only its standard library, linked to a game engine provided by the university.",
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
      "A CPU scheduler simulator written in C for my Computer Systems subject, showing how an operating system shares one processor between many programs. It models a Multi-Level Feedback Queue, an approach that gives short, interactive tasks a fast response while long-running ones move down through up to five priority levels. The simulator works tick by tick, handling time limits, interruptions by higher-priority processes, waiting on input and output, and regular priority boosts so that no process is left waiting forever. It prints a full log of every scheduling decision, then reports average turnaround time and average and maximum waiting time. I built the queues from scratch as linked lists and managed all memory by hand. Built with C.",
    technologies: [
      "C",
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
    technologies: ["Next.js", "TypeScript", "Google Maps API"],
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
    title: "Our Star Sky",
    github:"https://github.com/SamHarbi/SkySocial",
    category: "Games & Creative",
    subtitle: "Stories written in the stars",
    description:
      "OurStarsSky is an interactive star map that brings together stories about the night sky from different cultures. Our team built it for a hackathon track on preserving data and culture. Many constellations are best known by their Greek or Latin names, so we wanted to show what the same stars mean to other people. Visitors can explore the sky, click a constellation to see its details and linked stories, or browse and search 23 stories from traditions including Māori, Aboriginal Australian, Greek and Slavic. We also designed a page to show how people could add stories of their own. I built the interactive part of the map, including the constellations that glow when you hover over them and the pop-up cards that show their details. Built with TypeScript, Next.js, React, Tailwind CSS and VirtualSky.",
    technologies: ["TypeScript", "Next.js", "React", "Tailwind CSS", "VirtualSky"],
    images: [
        "/images/projects/ourstarssky.png",
    ],
  },
  {
    id: 11,
    title: "Verdant: Unity 3D Game",
    category: "Games & Creative",
    subtitle: "Experimenting with 3D graphics",
    description:
      "Verdant is a story-driven 3D action game built in Unity by a team of four for a university graphics and interaction subject. You play Caius, a biotech scientist fighting through a dark forest and an abandoned lab with four plant-based abilities, on the way to a three-phase boss fight and one of three endings. Our team wrote custom shaders for the game’s look, including one that turns the player into a moving light source in the dark and one that warps the boss’s body as he loses health. I built the player’s dagger combat, the Purify ability, the dialogue interface, the title menu and save system, the enemy animation controller, and the firefly particles that guide players to story objects. We tested the game with 11 people and used their feedback to improve navigation, combat and the boss fight. Built with Unity 6, C#, and Cg/HLSL.",
    technologies: ["Unity 6", "C#", "Cg/HSL", "Shaders"],
    images: [
        "/images/projects/verdant.png",
        "/images/projects/verdant-2.png",
    ],
    links: [{label:"game trailer", url:"https://www.youtube.com/watch?v=y-59v7ikPds"}],
  },
  {
    id: 12,
    title: "Cybernetic Odyssey",
    demo: "https://pestopastaa.itch.io/cybernetic-odyssey-prototype-1",
    category: "Games & Creative",
    subtitle: "Building an interactive game world",
    description:
      "Cybernetic Odyssey is a sci-fi horror visual novel that you can play in the browser, made by a team of five in RPG Maker. You play Mia, a student who wakes up as a robot and discovers an experiment that turns people into controllable machines. Players explore, solve small puzzles and talk to characters whose motives are not always clear. I was the team’s programmer, turning our story, art and music into a playable prototype, and I also co-wrote the script. I built the game’s website in Wix too, with pages for the story, characters, music and a demo. The prototype is free to play on itch.io.",
    technologies: ["RPG Maker", "Clip Studio Paint"],
    images: [
        "/images/projects/cyber.png",
        "/images/projects/cyber-2.png",
    ],
    links: [{label:"website", url:"https://jjosephjeyas.wixsite.com/my-site"}],
  },
];
