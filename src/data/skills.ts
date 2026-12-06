import type { SkillCategory } from "../types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces, layouts and interactions in the browser.",
    icon: "monitor",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side logic and APIs.",
    icon: "server",
    items: ["Node.js", "Express.js"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control, editing and API testing.",
    icon: "wrench",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
];
