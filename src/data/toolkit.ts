
import {
  FaPython,
  FaJava,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaDocker,
  FaUnity,
} from "react-icons/fa";

import {
  SiC,
  SiJavascript,
  SiTypescript,
  SiRust,
  SiNextdotjs,
  SiPostgresql,
  SiJira,
  SiFramer,
  SiMysql,
} from "react-icons/si";

import { VscCode } from "react-icons/vsc";
import { MdFunctions } from "react-icons/md";

import type { IconType } from "react-icons";

export interface ToolkitSkill {
  name: string;
  icon: IconType;
}

export interface ToolkitCategory {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  skills: ToolkitSkill[];
}

export const toolkitCategories: ToolkitCategory[] = [
  {
    id: 1,
    title: "Programming Languages",
    subtitle: "Languages I use to solve problems and build things.",
    icon: "💻",
    color: "blue",
    skills: [
      { name: "Python", icon: FaPython },
      { name: "Java", icon: FaJava },
      { name: "C", icon: SiC },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Rust", icon: SiRust },
    ],
  },
  {
    id: 2,
    title: "Web Development",
    subtitle: "Building interactive websites and applications.",
    icon: "🌐",
    color: "pink",
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: FaNodeJs },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "SQL", icon: SiMysql },
    ],
  },
  {
    id: 3,
    title: "Tools & Design",
    subtitle: "The tools I use to collaborate and bring ideas to life.",
    icon: "🎨",
    color: "yellow",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Figma", icon: FaFigma },
      { name: "Jira", icon: SiJira },
      { name: "Framer", icon: SiFramer },
      { name: "VS Code", icon: VscCode },
    ],
  },
  {
    id: 4,
    title: "Other Technologies",
    subtitle: "Other tools and technologies I've explored.",
    icon: "✨",
    color: "mint",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Docker", icon: FaDocker },
      { name: "MATLAB", icon: MdFunctions },
      { name: "Unity", icon: FaUnity },
    ],
  },
];
