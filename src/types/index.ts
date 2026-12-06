import type { ComponentType } from "react";

/** Any icon component that accepts a className (Lucide icons and the brand icons both qualify). */
export type IconComponent = ComponentType<{ className?: string }>;

export type SocialPlatform = "github" | "linkedin";

export interface NavItem {
  id: string;
  label: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  location: string;
  email: string;
  resumeUrl: string;
  availability: string;
  socials: Record<SocialPlatform, string>;
  hero: {
    heading: string;
    intro: string;
    supporting: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    facts: Fact[];
  };
}

export type SkillIconName = "monitor" | "server" | "wrench";

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: SkillIconName;
  items: string[];
}

export type ProjectIconName = "shopping-bag" | "store";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  /** Leave empty until the real stack is confirmed. */
  stack: string[];
  icon: ProjectIconName;
  /** Empty string = link not added yet (the button renders as disabled). */
  liveUrl: string;
  /** Empty string = link not added yet (the button renders as disabled). */
  githubUrl: string;
  /** Optional real screenshot. Without it, a designed placeholder is shown. */
  image?: ProjectImage;
}

export interface EducationEntry {
  id: string;
  program: string;
  institution: string;
  location: string;
}
