import type { ComponentType, SVGProps } from "react";
import { siteConfig } from "../../data/site";
import type { SocialPlatform } from "../../types";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface PlatformEntry {
  id: SocialPlatform;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const platforms: PlatformEntry[] = [
  { id: "github", label: "GitHub", Icon: GithubIcon },
  { id: "linkedin", label: "LinkedIn", Icon: LinkedinIcon },
];

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {platforms.map(({ id, label, Icon }) => (
        <li key={id}>
          <a
            href={siteConfig.socials[id]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} profile (opens in a new tab)`}
            className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <Icon className="size-[1.1rem]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
