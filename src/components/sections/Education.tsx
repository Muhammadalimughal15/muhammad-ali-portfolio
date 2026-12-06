import { GraduationCap, MapPin } from "lucide-react";
import { education } from "../../data/education";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export function Education() {
  return (
    <Section id="education" title="Where I'm studying.">
      <ol className="relative max-w-2xl space-y-10 border-l border-line pl-8">
        {education.map((entry) => (
          <li key={entry.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[2.625rem] grid size-5 place-items-center rounded-full border border-emerald-400/40 bg-ink"
            >
              <span className="size-2 rounded-full bg-emerald-400" />
            </span>

            <Reveal>
              <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-start sm:p-7">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                  <GraduationCap className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {entry.program}
                  </h3>
                  <p className="mt-1 text-fg/90">{entry.institution}</p>
                  <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                    <MapPin className="size-4" aria-hidden="true" />
                    {entry.location}
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
