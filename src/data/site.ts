import type { NavItem, SiteConfig } from "../types";

/**
 * Single source of truth for personal details.
 * Replace the placeholder values marked TODO before deploying.
 */
export const siteConfig: SiteConfig = {
  name: "Muhammad Ali",
  title: "Web Developer",
  location: "Lahore, Pakistan",

  // TODO: replace with your real email address.
  email: "itsmuhammadali125@gmail.com",

  // TODO: put your resume PDF in /public and keep this name, or change the path.
  resumeUrl: "/resume.pdf",

  availability: "Open to internships and freelance work",

  socials: {
    // TODO: replace with your real profile URLs.
    github: "https://github.com/Muhammadalimughal15",
    linkedin: "https://www.linkedin.com/",
  },

  hero: {
    heading: "Building Digital Experiences That Matter.",
    intro:
      "I'm Muhammad Ali, a Web Developer passionate about building modern, responsive, and user-friendly web applications.",
    supporting:
      "Based in Lahore, Pakistan, and studying ADP Computer Science at Riphah International University.",
  },

  about: {
    heading: "A student who builds for the web.",
    paragraphs: [
      "I'm an ADP Computer Science student at Riphah International University in Lahore, and web development is where I do my most focused work. I'm passionate about modern web technologies and enjoy turning an idea into an interface that feels fast, clear and works on every screen.",
      "I build mainly with React, TypeScript and Tailwind CSS, and reach for Node.js and Express.js when a project needs a backend. Bloom Shop and a POS system are two of the applications I've built so far.",
      "I'm looking for internships and freelance projects where I can keep learning while shipping real products.",
    ],
    facts: [
      { label: "Location", value: "Lahore, Pakistan" },
      { label: "Studying", value: "ADP Computer Science" },
      { label: "University", value: "Riphah International University" },
      { label: "Works with", value: "React, TypeScript, Node.js" },
    ],
  },
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const sectionIds: string[] = navItems.map((item) => item.id);
