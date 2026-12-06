import { ArrowUp } from "lucide-react";
import { siteConfig } from "../../data/site";
import { Button } from "../ui/Button";
import { SocialLinks } from "../ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            {siteConfig.title}, {siteConfig.location}
          </p>
          <p className="mt-4 text-sm text-muted">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SocialLinks />
          <Button
            variant="secondary"
            size="sm"
            onClick={scrollToTop}
            icon={<ArrowUp className="size-4" aria-hidden="true" />}
          >
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}
