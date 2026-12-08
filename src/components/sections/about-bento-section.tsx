import {
  ArrowUpRight,
  Cpu,
  Globe,
  Link2,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { Reveal } from "@/components/ui/reveal";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/icons/brand-icons";

const highlightIcons = [Smartphone, Globe, Link2, ShieldCheck];

export function AboutBentoSection() {
  const { fintechTile, researchTile, snapshotTile } = portfolioData.about;
  const { socials } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              01 · About &amp; Enterprise Impact
            </p>
            <h2
              id="about-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Production Mobile Systems &amp; Edge-AI Research
            </h2>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Native Android &amp; iOS · Multiplatform · On-Device VLM
          </p>
        </div>
      </Reveal>

      {/* Responsive 3-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {/* Tile 1 (Large, 2-col span): Production Fintech Mobile Engineering */}
        <Reveal delay={0.05} className="md:col-span-2 lg:col-span-2 lg:row-span-2">
          <GlowCard
            glowColor="rgba(52, 211, 153, 0.14)"
            className="h-full p-6 sm:p-8"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="emerald" className="font-mono text-[11px]">
                    <ShieldCheck className="size-3.5" />
                    {fintechTile.eyebrow}
                  </Badge>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {fintechTile.ndaNote}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {fintechTile.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                  {fintechTile.summary}
                </p>

                {/* 4 Architectural Pillars inside Enterprise Tile */}
                <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {fintechTile.highlights.map((item, idx) => {
                    const Icon = highlightIcons[idx % highlightIcons.length];
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-border bg-secondary/45 p-4 transition-colors hover:border-border-strong"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
                            <Icon className="size-4" />
                          </span>
                          <h4 className="text-sm font-semibold text-foreground">
                            {item.title}
                          </h4>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-border bg-card/80 px-2 py-0.5 font-mono text-[10px] text-foreground/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4 font-mono text-xs text-muted-foreground">
                <span>Android (Kotlin / Java) · iOS (Swift / UIKit / SwiftUI)</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  Play Integrity · App Links · HMS · Add-to-App
                </span>
              </div>
            </div>
          </GlowCard>
        </Reveal>

        {/* Tile 2 (1-col): Current Research & Focus */}
        <Reveal delay={0.12} className="md:col-span-1 lg:col-span-1">
          <GlowCard
            glowColor="rgba(56, 189, 248, 0.14)"
            className="h-full p-6 sm:p-7"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    <Cpu className="size-3.5 text-sky-500 dark:text-sky-400" />
                    {researchTile.eyebrow}
                  </Badge>
                  <Sparkles className="size-4 text-sky-500/80 dark:text-sky-400/80" />
                </div>

                <h3 className="mt-3.5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {researchTile.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {researchTile.summary}
                </p>

                <div className="mt-4 space-y-3">
                  {researchTile.focusAreas.map((area) => (
                    <div
                      key={area.label}
                      className="rounded-2xl border border-border bg-secondary/45 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">
                          {area.label}
                        </span>
                        <span className="shrink-0 rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-700 dark:text-sky-300">
                          {area.tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {area.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlowCard>
        </Reveal>

        {/* Tile 3 (1-col): Snapshot & Location */}
        <Reveal delay={0.18} className="md:col-span-1 lg:col-span-1">
          <GlowCard
            glowColor="rgba(167, 139, 250, 0.14)"
            className="h-full p-6 sm:p-7"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    <MapPin className="size-3.5 text-emerald-500 dark:text-emerald-400" />
                    {snapshotTile.eyebrow}
                  </Badge>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {snapshotTile.timezone}
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {snapshotTile.location}
                </h3>

                {/* GitHub Contribution Highlight Badge Card */}
                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/gh mt-4 flex items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/55 p-3.5 transition-all hover:border-emerald-500/40 hover:bg-secondary/80"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card border border-border text-foreground">
                      <GitHubIcon className="size-4.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-semibold text-foreground">
                          github.com/NipunBhagya
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
                        <span className="truncate font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                          {snapshotTile.githubBadge}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 group-hover/gh:text-foreground" />
                </a>
              </div>

              {/* Quick Social Links Row */}
              <div>
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Quick Profiles
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card/70 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-secondary"
                  >
                    <GitHubIcon className="size-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={socials.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card/70 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-secondary"
                  >
                    <LinkedInIcon className="size-3.5 text-sky-500" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={socials.x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-card/70 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-secondary"
                  >
                    <XIcon className="size-3.5" />
                    <span>X</span>
                  </a>
                </div>
              </div>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
