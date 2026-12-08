import { Cloud, Code2, Smartphone, Wrench } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GlowCard } from "@/components/ui/glow-card";
import { Reveal } from "@/components/ui/reveal";

const groupIcons = {
  smartphone: Smartphone,
  code: Code2,
  cloud: Cloud,
  wrench: Wrench,
} as const;

const groupAccentClasses = {
  smartphone:
    "bg-emerald-500/12 border-emerald-500/25 text-emerald-600 dark:text-emerald-400",
  code: "bg-sky-500/12 border-sky-500/25 text-sky-600 dark:text-sky-400",
  cloud:
    "bg-violet-500/12 border-violet-500/25 text-violet-600 dark:text-violet-400",
  wrench:
    "bg-amber-500/12 border-amber-500/25 text-amber-600 dark:text-amber-400",
} as const;

const dotAccentClasses = {
  smartphone: "bg-emerald-500",
  code: "bg-sky-500",
  cloud: "bg-violet-500",
  wrench: "bg-amber-500",
} as const;

export function TechStackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              03 · Engineering Toolkit
            </p>
            <h2
              id="stack-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Grouped Tech Stack
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Production tools &amp; frameworks across mobile, web, and cloud
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        {portfolioData.techStack.map((group, idx) => {
          const Icon = groupIcons[group.iconKey];
          const iconAccent = groupAccentClasses[group.iconKey];
          const dotAccent = dotAccentClasses[group.iconKey];

          return (
            <Reveal key={group.id} delay={0.05 * idx}>
              <GlowCard
                glowColor={group.glowRgba}
                className="h-full p-6 sm:p-7"
              >
                <div className="flex h-full flex-col gap-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-2xl border ${iconAccent}`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-foreground">
                          {group.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-border bg-secondary/65 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {group.skills.length}
                    </span>
                  </div>

                  {/* Scannable Pill Cards (No Percentage Bars) */}
                  <ul
                    aria-label={`${group.title} skills`}
                    className="flex flex-wrap gap-2"
                  >
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/55 px-3 py-1.5 font-mono text-xs font-medium text-foreground/90 transition-colors hover:border-border-strong hover:bg-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full ${dotAccent}`}
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
