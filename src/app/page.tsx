import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutBentoSection } from "@/components/sections/about-bento-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { ContactFooterSection } from "@/components/sections/contact-footer-section";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Subtle Ambient OLED Radial Glows & Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-[520px] bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_35%,transparent_100%)] opacity-60" />
        <div className="absolute -top-36 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-[120px] dark:bg-emerald-500/[0.09]" />
        <div className="absolute top-40 right-[-10%] h-[360px] w-[480px] rounded-full bg-sky-500/[0.06] blur-[120px] dark:bg-sky-500/[0.07]" />
      </div>

      {/* Sticky Floating Liquid Glass Pill Navbar */}
      <Navbar />

      {/* Main Content (Server Component Orchestration) */}
      <main className="flex-1">
        <HeroSection />
        <AboutBentoSection />
        <ProjectsSection />
        <TechStackSection />
      </main>

      {/* Frictionless Contact Footer */}
      <ContactFooterSection />
    </div>
  );
}
