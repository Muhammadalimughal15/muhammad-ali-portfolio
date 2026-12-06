import type { ReactNode } from "react";
import { ArrowUpRight, ShoppingBag, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project, ProjectIconName } from "../../types";
import { ButtonLink } from "../ui/Button";
import { GithubIcon } from "../ui/BrandIcons";

const icons: Record<ProjectIconName, LucideIcon> = {
  "shopping-bag": ShoppingBag,
  store: Store,
};

interface ProjectLinkProps {
  href: string;
  label: string;
  variant: "primary" | "secondary";
  icon: ReactNode;
}

function ProjectLink({ href, label, variant, icon }: ProjectLinkProps) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="This link hasn't been added yet"
        className="inline-flex h-9 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line px-4 text-sm text-muted"
      >
        {label}
        <span className="sr-only"> (link not added yet)</span>
      </span>
    );
  }

  return (
    <ButtonLink href={href} external size="sm" variant={variant} icon={icon}>
      {label}
    </ButtonLink>
  );
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Icon = icons[project.icon];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-[0_20px_60px_-30px_rgb(16_185_129/0.45)] motion-reduce:transform-none">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raised">
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div
            role="img"
            aria-label={`Screenshot placeholder for ${project.title}`}
            className="bg-grid absolute inset-0 grid place-items-center"
          >
            <div className="flex flex-col items-center gap-3 text-muted">
              <span className="grid size-14 place-items-center rounded-2xl border border-line bg-surface text-emerald-300 transition-colors duration-300 group-hover:border-emerald-400/40">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="text-sm">Screenshot placeholder</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-3 text-muted">{project.description}</p>

        {project.stack.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-fg/90"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-muted/80">Tech stack details coming soon.</p>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <ProjectLink
            href={project.liveUrl}
            label="Live Demo"
            variant="primary"
            icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
          />
          <ProjectLink
            href={project.githubUrl}
            label="GitHub"
            variant="secondary"
            icon={<GithubIcon className="size-4" />}
          />
        </div>
      </div>
    </article>
  );
}
