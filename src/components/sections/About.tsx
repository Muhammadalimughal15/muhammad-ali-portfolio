import { siteConfig } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export function About() {
  const { about } = siteConfig;

  return (
    <Section id="about" title={about.heading}>
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <Reveal className="max-w-prose space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {about.facts.map((fact) => (
              <div key={fact.label} className="px-6 py-4">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 font-medium text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
