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
   
    stack: ["Typescript", "React", "TailwindCSS"],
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
    stack: ["React","TailwindCSS"],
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
   
    stack: ["React", "TailwindCSS"],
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
    {
    id: "agency-ai",
    title: "agency.ai",
 
    description: "An agency platform that talks with people about their problems, helps solve them and builds websites for them.",

stack: ["HTML5", "CSS3", "JavaScript"],
    icon: "store",
    liveUrl: "https://agency-ai-dun-six.vercel.app/",
    githubUrl: "https://github.com/Muhammadalimughal15/Agency.ai",
    image: {
      src: "/projects/agency-ai.png",
      alt: "agency.ai ka home page",
      width: 1280,
      height: 800,
    },
  },
    {
    id: "food-delivery-app",
    title: "Food Delivery App",
    description: "A food delivery application for ordering food online.",

    stack: ["React", "TailwindCSS"],
    icon: "shopping-bag",
    liveUrl: "https://food-delivery-5moz.vercel.app/",
    githubUrl: "https://github.com/Muhammadalimughal15/Food-Delivery",
    image: {
      src: "/projects/food-delivery-app.png",
      alt: "Food Delivery App ka home page",
      width: 1280,
      height: 800,
    },
  },
    {
    id: "matrix-transformation",
    title: "Matrix Transformation",
    description:
      "A web app that shows many matrices and animates how they transform.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    icon: "store",
    liveUrl: "https://matrix-transformation.vercel.app",
    githubUrl: "https://github.com/Muhammadalimughal15/Matrix-Transformation",
    image: {
      src: "/projects/matrix-transformation.png",
      alt: "Matrix Transformation app jis mein animated matrices nazar aate hain",
      width: 1280,
      height: 800,
    },
  },

];
