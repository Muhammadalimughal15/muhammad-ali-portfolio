import { motion } from "motion/react";
import { siteConfig } from "../../data/site";

type Tone = "keyword" | "property" | "string" | "punct" | "plain" | "comment";

interface Token {
  tone: Tone;
  text: string;
}

const toneClass: Record<Tone, string> = {
  keyword: "text-emerald-400",
  property: "text-fg",
  string: "text-emerald-200",
  punct: "text-muted",
  plain: "text-fg",
  comment: "text-muted/70 italic",
};

const t = (tone: Tone, text: string): Token => ({ tone, text });
const indent = (level: number): Token => t("plain", "  ".repeat(level));

const highlightedStack: readonly string[] = ["React.js", "TypeScript", "Node.js"];

function buildLines(): Token[][] {
  return [
    [t("comment", `// ${siteConfig.availability}`)],
    [t("keyword", "const "), t("plain", "developer "), t("punct", "= {")],
    [indent(1), t("property", "name"), t("punct", ": "), t("string", `"${siteConfig.name}"`), t("punct", ",")],
    [indent(1), t("property", "role"), t("punct", ": "), t("string", `"${siteConfig.title}"`), t("punct", ",")],
    [indent(1), t("property", "city"), t("punct", ": "), t("string", `"${siteConfig.location}"`), t("punct", ",")],
    [indent(1), t("property", "degree"), t("punct", ": "), t("string", '"ADP Computer Science"'), t("punct", ",")],
    [indent(1), t("property", "stack"), t("punct", ": [")],
    ...highlightedStack.map((item) => [indent(2), t("string", `"${item}"`), t("punct", ",")]),
    [indent(1), t("punct", "],")],
    [indent(1), t("property", "openToWork"), t("punct", ": "), t("keyword", "true"), t("punct", ",")],
    [t("punct", "};")],
  ];
}

const lines = buildLines();

export function CodeWindow() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-emerald-500/10 blur-3xl"
      />
      <figure
        role="img"
        aria-label={`Code snippet: a TypeScript object describing ${siteConfig.name}, ${siteConfig.title} from ${siteConfig.location}.`}
        className="relative m-0 overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            developer.ts
          </span>
          <span>TypeScript</span>
        </figcaption>

        <div className="overflow-x-auto py-4 font-mono text-[12px] leading-6 sm:text-[13px]">
          <div className="w-max min-w-full">
            {lines.map((tokens, lineIndex) => (
              <motion.div
                key={lineIndex}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.55 + lineIndex * 0.06, ease: "easeOut" }}
                className="flex px-4 whitespace-pre"
              >
                <span
                  aria-hidden="true"
                  className="mr-4 w-5 shrink-0 text-right text-muted/50 select-none"
                >
                  {lineIndex + 1}
                </span>
                <span>
                  {tokens.map((token, tokenIndex) => (
                    <span key={tokenIndex} className={toneClass[token.tone]}>
                      {token.text}
                    </span>
                  ))}
                </span>
              </motion.div>
            ))}
            <div className="flex px-4" aria-hidden="true">
              <span className="mr-4 w-5 shrink-0 text-right text-muted/50 select-none">
                {lines.length + 1}
              </span>
              <span className="caret-blink mt-1.5 inline-block h-4 w-2 bg-emerald-400" />
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
