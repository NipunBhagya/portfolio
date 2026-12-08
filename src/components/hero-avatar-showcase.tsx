"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface AvatarItem {
  id: string;
  src: string;
  alt: string;
  label: string;
}

const AVATARS: readonly AvatarItem[] = [
  {
    id: "dark",
    src: "/images/nipun-avatar.png",
    alt: "Nipun Bhagya — Mobile Software Engineer dark illustration",
    label: "Dark Edition",
  },
  {
    id: "studio",
    src: "/images/nipun-avatar-alt.png",
    alt: "Nipun Bhagya — Mobile Software Engineer alternate illustration",
    label: "Alt Edition",
  },
];

/**
 * Interactive layered dual-portrait showcase for the right side of the Hero section.
 * Lets visitors swap between both uploaded developer illustrations by clicking the back card or switcher bar.
 */
export function HeroAvatarShowcase() {
  const [activeIndex, setActiveIndex] = React.useState<0 | 1>(0);
  const prefersReducedMotion = useReducedMotion();

  const toggleAvatar = () => {
    setActiveIndex((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] select-none sm:max-w-[380px] lg:max-w-[400px]">
      {/* Ambient emerald & cyan glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-emerald-500/20 via-sky-500/10 to-transparent blur-3xl"
      />

      {/* Interactive card stack */}
      <div className="relative aspect-square w-full pr-5 pt-4 pb-2">
        <div className="relative h-full w-full">
          {AVATARS.map((avatar, index) => {
            const isActive = activeIndex === index;
            const targetState = isActive
              ? {
                  x: 0,
                  y: 0,
                  rotate: 0,
                  scale: 1,
                  opacity: 1,
                }
              : {
                  x: prefersReducedMotion ? 16 : 20,
                  y: prefersReducedMotion ? -12 : -15,
                  rotate: prefersReducedMotion ? 0 : 6,
                  scale: 0.92,
                  opacity: 0.86,
                };

            return (
              <motion.button
                key={avatar.id}
                type="button"
                onClick={() => setActiveIndex(index as 0 | 1)}
                aria-pressed={isActive}
                aria-label={
                  isActive
                    ? `${avatar.label} portrait currently in front`
                    : `Bring ${avatar.label} portrait to front`
                }
                initial={false}
                animate={targetState}
                whileHover={
                  !isActive && !prefersReducedMotion
                    ? { scale: 0.94, opacity: 1 }
                    : undefined
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.15 }
                    : { type: "spring", stiffness: 280, damping: 24 }
                }
                style={{ zIndex: isActive ? 20 : 10 }}
                className={cn(
                  "absolute inset-0 overflow-hidden rounded-3xl border bg-card transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-emerald-500/35 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65),0_0_40px_-14px_rgba(16,185,129,0.28)]"
                    : "cursor-pointer border-border-strong shadow-xl hover:opacity-100"
                )}
              >
                <Image
                  src={avatar.src}
                  alt={avatar.alt}
                  fill
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 360px, 380px"
                  className="object-cover"
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : undefined}
                />

                {/* Subtle inner border highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Compact liquid-glass switcher bar */}
      <div className="mt-4 flex items-center justify-center">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-2.5 py-1.5">
          <div className="flex items-center gap-1.5">
            {AVATARS.map((avatar, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => setActiveIndex(index as 0 | 1)}
                  aria-pressed={isActive}
                  aria-label={`Select ${avatar.label}`}
                  className={cn(
                    "relative size-9 overflow-hidden rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "scale-105 border-emerald-500 ring-2 ring-emerald-500/30"
                      : "cursor-pointer border-border opacity-70 hover:opacity-100"
                  )}
                >
                  <Image
                    src={avatar.src}
                    alt={avatar.label}
                    width={36}
                    height={36}
                    className="size-full object-cover"
                    loading="eager"
                  />
                </button>
              );
            })}
          </div>

          <span aria-hidden="true" className="h-4 w-px bg-border" />

          <button
            type="button"
            onClick={toggleAvatar}
            aria-label="Swap portrait"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeftRight className="size-3.5 text-emerald-500 dark:text-emerald-400" />
            <span>
              {activeIndex + 1} / {AVATARS.length}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
