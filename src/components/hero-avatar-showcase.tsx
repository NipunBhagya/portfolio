"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface ShowcaseImage {
  id: string;
  src: string;
  alt: string;
}

const SHOWCASE_IMAGES: readonly ShowcaseImage[] = [
  {
    id: "portrait",
    src: "/images/nipun-avatar.png",
    alt: "Nipun Bhagya — Associate Software Engineer (Mobile)",
  },
  {
    id: "workspace",
    src: "/images/nipun-workspace.png",
    alt: "Nipun Bhagya — Mobile Engineering Workspace",
  },
  {
    id: "studio",
    src: "/images/nipun-studio.png",
    alt: "Nipun Bhagya — Cross-Platform Developer Setup",
  },
];

const AUTO_ADVANCE_MS = 4200;

/**
 * Auto-changing hero portrait showcase with smooth page-load entrance,
 * crossfade transitions, pause-on-hover, and minimal dot navigation.
 */
export function HeroAvatarShowcase() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_IMAGES.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const activeImage = SHOWCASE_IMAGES[activeIndex];

  return (
    <motion.div
      initial={
        prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
      }
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[340px] select-none sm:max-w-[390px] lg:max-w-[420px]"
    >
      {/* Ambient emerald & cyan glow */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
        }
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-emerald-500/20 via-sky-500/10 to-transparent blur-3xl"
      />

      {/* Framed auto-changing showcase */}
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-square w-full overflow-hidden rounded-3xl border border-emerald-500/30 bg-[#050507] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65),0_0_48px_-14px_rgba(16,185,129,0.28)]"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={activeImage.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.04 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.2 }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
            className="absolute inset-0"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 640px) 340px, (max-width: 1024px) 390px, 420px"
              className="object-cover"
              loading="eager"
              fetchPriority={activeIndex === 0 ? "high" : undefined}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle inner border highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-3xl ring-1 ring-inset ring-white/10"
        />

        {/* Minimalist dot indicators */}
        <div
          role="tablist"
          aria-label="Hero showcase images"
          className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-2.5 py-1.5 backdrop-blur-md"
        >
          {SHOWCASE_IMAGES.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show image ${index + 1} of ${SHOWCASE_IMAGES.length}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                  isActive
                    ? "w-6 bg-emerald-400"
                    : "w-1.5 bg-white/35 hover:bg-white/65"
                )}
              />
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
