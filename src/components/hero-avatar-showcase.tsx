"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/**
 * Single-portrait hero showcase with a smooth page-load entrance transition
 * and subtle emerald ambient glow matching the portfolio aesthetic.
 */
export function HeroAvatarShowcase() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, scale: 0.94, y: 20 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
      }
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

      {/* Framed portrait */}
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-square w-full overflow-hidden rounded-3xl border border-emerald-500/30 bg-[#050507] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65),0_0_48px_-14px_rgba(16,185,129,0.28)]"
      >
        <Image
          src="/images/nipun-avatar.png"
          alt="Nipun Bhagya — Associate Software Engineer (Mobile)"
          fill
          sizes="(max-width: 640px) 340px, (max-width: 1024px) 390px, 420px"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />

        {/* Subtle inner border highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10"
        />
      </motion.div>
    </motion.div>
  );
}
