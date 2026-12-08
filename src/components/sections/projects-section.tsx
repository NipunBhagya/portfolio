"use client";

import * as React from "react";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  portfolioData,
  type ProjectCaseStudy,
  type ProjectCategory,
} from "@/data/portfolio";
import { DeviceMockup } from "@/components/projects/device-mockup";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { Reveal } from "@/components/ui/reveal";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    React.useState<ProjectCategory>("All");

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "All") {
      return portfolioData.projects;
    }
    return portfolioData.projects.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <Reveal>
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              02 · Mobile-First Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Selected Engineering Projects
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
              Structured as concise architectural summaries: problem context,
              engineering ownership, stack, and key technical decisions.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="liquid-glass inline-flex flex-wrap items-center gap-1 self-start rounded-full p-1.5"
          >
            {portfolioData.projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === "All"
                  ? portfolioData.projects.length
                  : portfolioData.projects.filter((p) =>
                      p.categories.includes(category)
                    ).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-xs"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                  <span>{category}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      isSelected
                        ? "text-primary-foreground/75"
                        : "text-muted-foreground/75"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Project Case Studies Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <ProjectCaseStudyCard project={project} />
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function ProjectCaseStudyCard({ project }: { project: ProjectCaseStudy }) {
  return (
    <GlowCard
      glowColor={project.preview.glowRgba}
      className="flex h-full flex-col"
    >
      <div className="flex h-full flex-col">
        {/* Device-Frame Mockup Container */}
        <DeviceMockup project={project} />

        {/* Case Study Body */}
        <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
          <div className="space-y-4">
            {/* Title + Private Repo Badge */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  {project.subtitle}
                </p>
              </div>

              {project.isPrivateRepo && (
                <Badge variant="amber" className="shrink-0">
                  <span aria-hidden="true">🔒</span>
                  <span>Private Repo · Demo on Request</span>
                </Badge>
              )}
            </div>

            <p className="text-sm leading-relaxed text-foreground/90">
              {project.summary}
            </p>

            {/* Concise Mini Case Study: Problem -> Role -> Stack -> Key Technical Decision */}
            <dl className="space-y-3 rounded-2xl border border-border bg-secondary/35 p-4 text-xs">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Problem
                </dt>
                <dd className="mt-0.5 leading-relaxed text-foreground/85">
                  {project.problem}
                </dd>
              </div>

              <div className="border-t border-border/60 pt-2.5">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Role
                </dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {project.role}
                </dd>
              </div>

              <div className="border-t border-border/60 pt-2.5">
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Key Technical Decision
                </dt>
                <dd className="mt-0.5 leading-relaxed text-foreground/85">
                  {project.keyDecision}
                </dd>
              </div>
            </dl>

            {/* Stack Tags */}
            <div>
              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Action Links Row */}
          <div className="flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-4">
            {project.links.map((link) => {
              const isLive = link.kind === "live";
              return (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                    isLive
                      ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                      : "border-border bg-card/80 text-foreground hover:border-border-strong hover:bg-secondary"
                  )}
                >
                  {isLive ? (
                    <ExternalLink className="size-3.5" />
                  ) : (
                    <GitHubIcon className="size-3.5" />
                  )}
                  <span>{link.label}</span>
                  {link.isPrivate ? (
                    <Lock
                      className="size-3 text-amber-500 dark:text-amber-400"
                      aria-label="Private repository"
                    />
                  ) : (
                    <ArrowUpRight className="size-3 opacity-70" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
