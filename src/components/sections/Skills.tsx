import { Monitor, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillCategories } from "../../data/skills";
import type { SkillIconName } from "../../types";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

const icons: Record<SkillIconName, LucideIcon> = {
  monitor: Monitor,
  server: Server,
  wrench: Wrench,
};

export function Skills() {
  return (
    <Section
      id="skills"
      title="The tools I work with."
      description="Technologies I use to design, build and ship web applications."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = icons[category.icon];
          return (
            <Reveal key={category.id} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted">{category.description}</p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-line bg-white/[0.03] px-3.5 py-2 text-sm text-fg/90 transition-colors duration-200 hover:border-emerald-400/40 hover:text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
