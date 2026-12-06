import { projects } from "../../data/projects";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Things I've built."
      description="A selection of applications I've worked on."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
