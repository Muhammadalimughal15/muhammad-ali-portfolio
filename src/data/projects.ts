import type { Project } from "../types";

/**
 * Add real links and screenshots here. Nothing else in the UI needs to change.
 *
 *  - liveUrl / githubUrl: leave "" until the link exists (the button shows as disabled).
 *  - stack: list only technologies you actually used.
 *  - image: put a file in /public/projects and add
 *      image: { src: "/projects/bloom-shop.webp", alt: "...", width: 1280, height: 800 }
 */
export const projects: Project[] = [
  {
    id: "bloom-shop",
    title: "Bloom Shop",
    description:
      "A React-based e-commerce application for browsing and shopping products online.",
    stack: ["React.js"],
    icon: "shopping-bag",
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "pos-system",
    title: "POS System",
    description:
      "A Point of Sale management application built to handle sales and everyday store operations.",
    stack: [],
    icon: "store",
    liveUrl: "",
    githubUrl: "",
  },
];
