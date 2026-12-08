import Image from "next/image";
import {
  Car,
  CheckCircle2,
  Compass,
  Globe,
  GraduationCap,
  Smartphone,
  Sparkles,
  Sprout,
  Trophy,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const iconMap = {
  sprout: Sprout,
  trophy: Trophy,
  sparkles: Sparkles,
  car: Car,
  graduation: GraduationCap,
  compass: Compass,
} as const;

interface DeviceMockupProps {
  project: ProjectCaseStudy;
}

export function DeviceMockup({ project }: DeviceMockupProps) {
  const Icon = iconMap[project.preview.iconKey];
  const hasScreenshot = Boolean(project.screenshot);
  const isGif = project.screenshot?.toLowerCase().endsWith(".gif") ?? false;

  if (project.frameType === "browser") {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden border-b border-border bg-secondary/40 p-4 sm:p-5">
        {/* Ambient Radial Backdrop */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80",
            project.preview.accentFrom,
            project.preview.accentTo
          )}
        />

        {/* Sleek Browser Window Frame */}
        <div className="relative z-10 flex h-full w-full max-w-md flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#090a0f] text-zinc-100 shadow-2xl">
          {/* Browser Chrome Bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
              <Globe className="size-2.5 text-emerald-400" />
              <span className="truncate">{project.preview.domainOrPackage}</span>
            </div>
          </div>

          {/* Browser Viewport */}
          <div className="relative flex-1 overflow-hidden p-4">
            {hasScreenshot && project.screenshot ? (
              <Image
                src={project.screenshot}
                alt={`${project.title} preview screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized={isGif}
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-amber-300">
                      <Icon className="size-4.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {project.title}
                      </p>
                      <p className="font-mono text-[10px] text-zinc-400">
                        {project.preview.badge}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                    Web App
                  </span>
                </div>

                <div className="space-y-1.5 pt-2">
                  {project.preview.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-zinc-300"
                    >
                      <CheckCircle2 className="size-3 shrink-0 text-amber-300" />
                      <span className="truncate">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (project.frameType === "dual") {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden border-b border-border bg-secondary/40 p-4 sm:p-5">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80",
            project.preview.accentFrom,
            project.preview.accentTo
          )}
        />

        <div className="relative z-10 flex h-full w-full max-w-md items-center">
          {/* Web Dashboard Frame (Back) */}
          <div className="flex h-[90%] w-[82%] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#090a0f] text-zinc-100 shadow-xl">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3 py-1.5">
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="size-2 rounded-full bg-rose-400/80" />
                <span className="size-2 rounded-full bg-amber-400/80" />
                <span className="size-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="truncate font-mono text-[9px] text-zinc-400">
                {project.preview.domainOrPackage}
              </span>
            </div>

            <div className="relative flex-1 p-3.5">
              {hasScreenshot && project.screenshot ? (
                <Image
                  src={project.screenshot}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized={isGif}
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full flex-col justify-between pr-12">
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-cyan-300">
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Tuition Core Web
                      </p>
                      <p className="font-mono text-[9px] text-zinc-400">
                        Next.js Admin Console
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {project.preview.metrics.slice(1).map((m) => (
                      <div
                        key={m}
                        className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[10px] text-zinc-300"
                      >
                        <CheckCircle2 className="size-2.5 shrink-0 text-cyan-300" />
                        <span className="truncate">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Scanner Phone Frame (Foreground Overlay) */}
          <div className="absolute right-1 bottom-1 flex h-[88%] w-36 flex-col overflow-hidden rounded-[22px] border-2 border-zinc-700/90 bg-[#07080c] p-2 text-zinc-100 shadow-2xl">
            <div
              className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-zinc-800"
              aria-hidden="true"
            />
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/[0.07] bg-gradient-to-b from-cyan-500/15 to-transparent p-2.5">
              <div className="flex items-center justify-between">
                <Smartphone className="size-3.5 text-cyan-300" />
                <span className="font-mono text-[8px] text-cyan-300">
                  Flutter
                </span>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-tight text-white">
                  QR Gate Scanner
                </p>
                <p className="mt-1 font-mono text-[8px] leading-snug text-zinc-400">
                  {project.preview.metrics[0]}
                </p>
              </div>
              <div className="mx-auto h-0.5 w-10 rounded-full bg-white/25" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: Sleek Mobile Phone Hardware Frame
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden border-b border-border bg-secondary/40 px-4 pt-5 pb-0">
      {/* Ambient Radial Gradient */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80",
          project.preview.accentFrom,
          project.preview.accentTo
        )}
      />

      {/* Top-Right Badge */}
      <span className="absolute top-3.5 right-3.5 z-20 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
        {project.preview.badge}
      </span>

      {/* Phone Chassis (Cropped gracefully at bottom edge like modern App Store case studies) */}
      <div className="relative z-10 flex h-full w-64 flex-col overflow-hidden rounded-t-[30px] border-x-[3px] border-t-[3px] border-zinc-700/85 bg-[#07080c] px-2.5 pt-2.5 text-zinc-100 shadow-2xl transition-transform duration-300 group-hover:translate-y-[-2px]">
        {/* Dynamic Island / Speaker Pill */}
        <div className="mb-2 flex items-center justify-between px-2">
          <span className="font-mono text-[9px] text-zinc-400">9:41</span>
          <div
            className="h-2.5 w-14 rounded-full bg-black border border-white/10"
            aria-hidden="true"
          />
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="size-1.5 rounded-full bg-emerald-400" />
          </div>
        </div>

        {/* Phone Screen Viewport */}
        <div className="relative flex-1 overflow-hidden rounded-t-2xl border-x border-t border-white/[0.08] bg-[#0b0d13] p-3">
          {hasScreenshot && project.screenshot ? (
            <Image
              src={project.screenshot}
              alt={`${project.title} mobile screenshot`}
              fill
              sizes="260px"
              unoptimized={isGif}
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-emerald-300">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {project.title}
                  </p>
                  <p className="truncate font-mono text-[9px] text-zinc-400">
                    {project.preview.domainOrPackage}
                  </p>
                </div>
              </div>

              <div className="my-2 space-y-1.5">
                {project.preview.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.035] px-2 py-1 text-[10px] text-zinc-200"
                  >
                    <CheckCircle2 className="size-2.5 shrink-0 text-emerald-400" />
                    <span className="truncate">{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
