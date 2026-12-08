import { ArrowDownRight, ArrowUpRight, Download, Layers, Smartphone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { LinkedInIcon } from "@/components/icons/brand-icons";
import { HeroAvatarShowcase } from "@/components/hero-avatar-showcase";

const heroCapabilities = [
  "Android · Kotlin / Java",
  "iOS · Swift / SwiftUI / UIKit",
  "Flutter · Add-to-App",
  "Compose Multiplatform",
];

export function HeroSection() {
  const { personal, socials } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative mx-auto w-full max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          {/* Status Badge with Subtle Pulsing Green Dot */}
          <Reveal delay={0.02}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/75 px-3.5 py-1.5 backdrop-blur-md shadow-xs">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs font-medium tracking-tight text-foreground/90">
                {personal.statusBadge}
              </span>
            </div>
          </Reveal>

          {/* Main Headline */}
          <Reveal delay={0.08}>
            <h1
              id="hero-heading"
              className="mt-6 bg-gradient-to-br from-foreground via-foreground to-foreground/65 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.05]"
            >
              {personal.name}
            </h1>
          </Reveal>

          {/* Sub-headline */}
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
              {personal.subHeadline}
            </p>
          </Reveal>

          {/* 3 Immediate CTAs */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5">
              <Button asChild size="lg" variant="default">
                <a href="#projects">
                  <span>View Projects</span>
                  <ArrowDownRight className="size-4" />
                </a>
              </Button>

              <Button asChild size="lg" variant="glass">
                <a href={personal.cvUrl} download="Nipun_Bhagya_CV.pdf">
                  <Download className="size-4 text-emerald-500 dark:text-emerald-400" />
                  <span>Download CV</span>
                </a>
              </Button>

              <Button asChild size="lg" variant="outline">
                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon className="size-4 text-sky-600 dark:text-sky-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>
              </Button>
            </div>
          </Reveal>

          {/* Platform Capability Strip */}
          <Reveal delay={0.26}>
            <div className="mt-10 flex flex-wrap items-center gap-2 pt-6 border-t border-border/70">
              <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <Smartphone className="size-3.5 text-emerald-500 dark:text-emerald-400" />
                Core Runtimes
              </span>
              {heroCapabilities.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/55 px-3 py-1 font-mono text-xs text-foreground/85"
                >
                  <Layers className="size-3 text-muted-foreground" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <HeroAvatarShowcase />
        </div>
      </div>
    </section>
  );
}
