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
    id: "memorial",
    title: "Memorial",
    description:
      "A website that changes its own colors, fonts and style, and lets users add text, audio and video. It organizes the data in a tree and generates a link from it.",
    // TODO: sirf wohi technologies likhein jo Memorial mein use hui.
    stack: [],
    icon: "store",
    liveUrl: "https://memorial-one-mu.vercel.app/",
    githubUrl: "https://github.com/Muhammadalimughal15/Memorial",

        image: {
      src: "/projects/memorial.png",
      alt: "Memorial website ka home page",
      width: 1280,
      height: 800,
    },
   
  },
  {
    id: "pos-system",
    title: "POS System",
    description:
      "A Point of Sale management application built to handle sales and everyday store operations.",
    // TODO: sirf wohi technologies likhein jo POS System mein use hui.
    stack: [],
    icon: "store",
        liveUrl: "https://pos-system-gray-six.vercel.app/",
    githubUrl: "https://github.com/Muhammadalimughal15/POS_SYSTEM",
    image: {
      src: "/projects/pos-system.png",
      alt: "POS System ka main page",
      width: 1280,
      height: 800,
    },
  },
    {
    id: "real-estate",
    title: "Real Estate Website",
    description: "A real estate website for presenting and browsing properties.",
    // TODO: sirf wohi technologies likhein jo is mein use hui.
    stack: [],
    icon: "store",
    liveUrl: "https://real-estate-seven-bice.vercel.app/",
    githubUrl: "https://github.com/Muhammadalimughal15/Real_Estate",
    image: {
      src: "/projects/real-estate.png",
      alt: "Real estate website ka home page",
      width: 1280,
      height: 800,
    },
  },
];
