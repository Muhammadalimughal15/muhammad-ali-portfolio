import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "../../data/site";
import type { IconComponent } from "../../types";
import { ButtonLink } from "../ui/Button";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { ContactForm } from "./ContactForm";

interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  Icon: IconComponent;
  external: boolean;
}

const displayUrl = (url: string): string =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const contactLinks: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    Icon: Mail,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: displayUrl(siteConfig.socials.github),
    href: siteConfig.socials.github,
    Icon: GithubIcon,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: displayUrl(siteConfig.socials.linkedin),
    href: siteConfig.socials.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
];

export function Contact() {
  return (
    <Section
      id="contact"
      title="Let's work together."
      description="I'm looking for internships and freelance projects. Send a message or write to me directly."
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal>
          <ul className="space-y-3">
            {contactLinks.map(({ id, label, value, href, Icon, external }) => (
              <li key={id}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-emerald-400/40"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                  >
                    <Icon className="size-[1.1rem]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block truncate text-fg">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-muted transition-colors group-hover:text-emerald-300"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <ButtonLink
              href={`mailto:${siteConfig.email}`}
              icon={<Mail className="size-4" aria-hidden="true" />}
            >
              Email me directly
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
