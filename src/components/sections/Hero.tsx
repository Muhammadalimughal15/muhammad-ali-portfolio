import { motion } from "motion/react";
import type { Variants } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "../../data/site";
import { ButtonLink } from "../ui/Button";
import { SocialLinks } from "../ui/SocialLinks";
import { CodeWindow } from "./CodeWindow";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const { hero, availability, resumeUrl } = siteConfig;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center pt-28 pb-20 md:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="min-w-0"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1.5 pr-4 pl-3 text-sm text-emerald-200"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {availability}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-7 font-display text-[2.5rem] leading-[1.03] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            {hero.heading}
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-fg/90">
            {hero.intro}
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-xl text-base text-muted">
            {hero.supporting}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink
              href="#projects"
              icon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              View My Work
            </ButtonLink>
            <ButtonLink
              href={resumeUrl}
              variant="secondary"
              download
              icon={<Download className="size-4" aria-hidden="true" />}
            >
              Download Resume
            </ButtonLink>
          </motion.div>

          <motion.div variants={item} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="min-w-0"
        >
          <CodeWindow />
        </motion.div>
      </div>
    </section>
  );
}
