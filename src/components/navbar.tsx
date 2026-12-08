"use client";

import * as React from "react";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [activeHash, setActiveHash] = React.useState<string>("");
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sectionIds = portfolioData.navigation.map((n) =>
      n.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "liquid-glass mx-auto flex items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300 sm:px-5",
          scrolled ? "shadow-xl" : "shadow-md"
        )}
      >
        {/* Brand Monogram & Name */}
        <a
          href="#top"
          onClick={() => setActiveHash("")}
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs font-bold tracking-tighter text-emerald-600 dark:text-emerald-300 transition-transform duration-200 group-hover:scale-105">
            NB
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {portfolioData.personal.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1">
          {portfolioData.navigation.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setActiveHash(item.href)}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-secondary border border-border"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Theme Toggle + Download CV + Mobile Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />

          <Button
            asChild
            size="sm"
            variant="default"
            className="hidden sm:inline-flex font-medium"
          >
            <a
              href={portfolioData.personal.cvUrl}
              download="Nipun_Bhagya_CV.pdf"
            >
              <Download className="size-3.5" />
              <span>Download CV</span>
            </a>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden size-9"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="liquid-glass mt-2 rounded-3xl p-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {portfolioData.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveHash(item.href);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.href}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 pt-2 border-t border-border">
              <Button asChild size="default" className="w-full">
                <a
                  href={portfolioData.personal.cvUrl}
                  download="Nipun_Bhagya_CV.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Download className="size-4" />
                  <span>Download CV</span>
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
