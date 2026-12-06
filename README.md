# Muhammad Ali — Portfolio

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · Lucide React

## Run locally

Requires Node.js 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into /dist
npm run preview    # serve the production build locally
```

## Before you deploy

| What | Where |
| --- | --- |
| Email, GitHub, LinkedIn, availability text | `src/data/site.ts` |
| Resume PDF | put it in `public/resume.pdf` (path set in `src/data/site.ts`) |
| Project links, stack, screenshots | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Page title, description, social cards | `index.html` |

Project buttons with an empty URL render as disabled until you add the link.
The contact form has no backend: it validates, then opens the visitor's email app
with the message pre-filled, addressed to the email in `src/data/site.ts`.

## Structure

```
public/            favicon.svg, robots.txt (add resume.pdf here)
src/
  main.tsx         entry point
  App.tsx          page composition, reduced-motion config, skip link
  index.css        Tailwind import, design tokens, fonts, global styles
  types/           shared TypeScript interfaces
  data/            all content (site, skills, projects, education)
  hooks/           useActiveSection (drives the nav indicator)
  components/
    layout/        Navbar, Footer
    sections/      Hero, CodeWindow, About, Skills, Projects, ProjectCard,
                   Education, Contact, ContactForm
    ui/            Button, Reveal, Section, SocialLinks, BrandIcons, BackgroundEffects
```
