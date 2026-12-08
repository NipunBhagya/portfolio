import { ArrowUpRight, Download, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { Reveal } from "@/components/ui/reveal";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/icons/brand-icons";

export function ContactFooterSection() {
  const { contact, personal, socials, meta } = portfolioData;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-16"
    >
      <Reveal>
        <GlowCard
          glowColor="rgba(52, 211, 153, 0.16)"
          hoverLift={false}
          className="p-7 sm:p-10 lg:p-12"
        >
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>04 · {contact.eyebrow}</span>
              </div>

              <h2
                id="contact-heading"
                className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
              >
                {contact.headline}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {contact.description}
              </p>

              {personal.emailIsPlaceholder && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-700 dark:text-amber-300">
                  <span>Note:</span>
                  <span>
                    Placeholder email active ({personal.email}) — update in{" "}
                    <code>src/data/portfolio.ts</code>
                  </span>
                </p>
              )}
            </div>

            {/* Direct Clickable Contact & Social Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:max-w-sm lg:justify-end">
              <Button asChild size="lg" variant="default">
                <a href={socials.email.url}>
                  <Mail className="size-4" />
                  <span>Email Me</span>
                </a>
              </Button>

              <Button asChild size="lg" variant="glass">
                <a
                  href={socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon className="size-4 text-sky-500" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>
              </Button>

              <Button asChild size="lg" variant="outline">
                <a
                  href={socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon className="size-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>
              </Button>

              <Button asChild size="lg" variant="outline">
                <a
                  href={socials.x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <XIcon className="size-3.5" />
                  <span>X ({socials.x.handle})</span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground" />
                </a>
              </Button>
            </div>
          </div>
        </GlowCard>
      </Reveal>

      {/* Subtle Footer Line */}
      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>
          &copy; 2026 {personal.name}. Built with Next.js 16, Tailwind CSS v4
          &amp; Motion.
        </p>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
          <a
            href={personal.cvUrl}
            download="Nipun_Bhagya_CV.pdf"
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Download className="size-3" />
            <span>CV (PDF)</span>
          </a>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span>Last Updated: {meta.lastUpdated}</span>
        </div>
      </div>
    </footer>
  );
}
