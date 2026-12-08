export type ProjectCategory = "All" | "Mobile" | "Cross-Platform" | "Web / AI";

export type DeviceFrameType = "phone" | "browser" | "dual";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "x" | "email";
  label: string;
  handle: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface EnterpriseHighlight {
  title: string;
  detail: string;
  tags: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "live" | "repo";
  isPrivate?: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  categories: Exclude<ProjectCategory, "All">[];
  frameType: DeviceFrameType;
  /**
   * Optional screenshot or animated WebP/GIF inside `public/projects/`
   * e.g. "/projects/paddy-vlm.webp". Falls back to the styled interactive preview when omitted.
   */
  screenshot?: string;
  preview: {
    iconKey:
      | "sprout"
      | "trophy"
      | "sparkles"
      | "car"
      | "graduation"
      | "compass";
    accentFrom: string;
    accentTo: string;
    glowRgba: string;
    badge: string;
    domainOrPackage: string;
    metrics: string[];
  };
  problem: string;
  role: string;
  stack: string[];
  keyDecision: string;
  isPrivateRepo: boolean;
  links: ProjectLink[];
}

export interface TechStackGroup {
  id: string;
  title: string;
  subtitle: string;
  iconKey: "smartphone" | "code" | "cloud" | "wrench";
  glowRgba: string;
  skills: string[];
}

export interface PortfolioData {
  meta: {
    siteUrl: string;
    title: string;
    description: string;
    keywords: string[];
    lastUpdated: string;
  };
  personal: {
    name: string;
    role: string;
    location: string;
    statusBadge: string;
    subHeadline: string;
    cvUrl: string;
    /** Update this placeholder email before publishing */
    email: string;
    emailIsPlaceholder: boolean;
  };
  navigation: NavItem[];
  socials: {
    linkedin: SocialLink;
    github: SocialLink;
    x: SocialLink;
    email: SocialLink;
  };
  about: {
    fintechTile: {
      eyebrow: string;
      title: string;
      summary: string;
      ndaNote: string;
      highlights: EnterpriseHighlight[];
    };
    researchTile: {
      eyebrow: string;
      title: string;
      summary: string;
      focusAreas: {
        label: string;
        description: string;
        tag: string;
      }[];
    };
    snapshotTile: {
      eyebrow: string;
      title: string;
      location: string;
      timezone: string;
      githubBadge: string;
      availability: string;
    };
  };
  projectCategories: ProjectCategory[];
  projects: ProjectCaseStudy[];
  techStack: TechStackGroup[];
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
  };
}

export const portfolioData: PortfolioData = {
  meta: {
    siteUrl: "https://nipunbhagya.dev",
    title: "Nipun Bhagya — Associate Software Engineer (Mobile)",
    description:
      "Personal developer portfolio of Nipun Bhagya, Associate Software Engineer (Mobile) in Colombo, Sri Lanka. Building production Android (Kotlin / Java), iOS (Swift), Flutter, and Compose Multiplatform apps.",
    keywords: [
      "Nipun Bhagya",
      "Associate Software Engineer",
      "Mobile Software Engineer",
      "Android Developer Sri Lanka",
      "iOS Swift Developer",
      "Kotlin",
      "Compose Multiplatform",
      "Flutter Developer",
      "Fintech Mobile Engineering",
      "Colombo Sri Lanka",
    ],
    lastUpdated: "December 2026",
  },

  personal: {
    name: "Nipun Bhagya",
    role: "Associate Software Engineer (Mobile)",
    location: "Colombo, Sri Lanka",
    statusBadge: "Associate Software Engineer (Mobile) · Colombo, Sri Lanka",
    subHeadline:
      "Building production Android (Kotlin / Java), iOS (Swift), Flutter, and Compose Multiplatform apps.",
    cvUrl: "/cv/Nipun_Bhagya_CV.pdf",
    // TODO: Replace with your direct email address
    email: "your.email@example.com",
    emailIsPlaceholder: true,
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ],

  socials: {
    linkedin: {
      id: "linkedin",
      label: "LinkedIn",
      handle: "nipun-bhagya",
      url: "https://www.linkedin.com/in/nipun-bhagya-041379259",
    },
    github: {
      id: "github",
      label: "GitHub",
      handle: "@NipunBhagya",
      url: "https://github.com/NipunBhagya",
    },
    x: {
      id: "x",
      label: "X (Twitter)",
      handle: "@PVBNipun",
      url: "https://x.com/PVBNipun",
    },
    email: {
      id: "email",
      label: "Email",
      // TODO: Update with your real email address
      handle: "your.email@example.com",
      url: "mailto:your.email@example.com",
      isPlaceholder: true,
    },
  },

  about: {
    fintechTile: {
      eyebrow: "Enterprise Experience",
      title: "Production Fintech Mobile Engineering",
      summary:
        "Engineering and maintaining regulated, high-reliability production fintech applications across native Android (Kotlin, Java) and native iOS (Swift, UIKit, SwiftUI) — shipping hybrid module integrations, multi-vendor ecosystem parity, verified deep-linking flows, and hardware-backed runtime security.",
      ndaNote: "NDA-compliant architectural overview of commercial fintech deliveries",
      highlights: [
        {
          title: "Native Android & iOS Parity",
          detail:
            "End-to-end feature delivery and lifecycle maintenance across Kotlin/Java and Swift (UIKit & SwiftUI) codebases.",
          tags: ["Kotlin", "Java", "Swift", "UIKit", "SwiftUI"],
        },
        {
          title: "Flutter Add-to-App & HMS",
          detail:
            "Embedded shared Flutter engines inside existing native apps and delivered Huawei Mobile Services (HMS) builds for AppGallery parity.",
          tags: ["Flutter Add-to-App", "Huawei HMS", "MethodChannels"],
        },
        {
          title: "Verified Deep Linking",
          detail:
            "Architected secure Android App Links and iOS Universal Links for seamless payment handoffs and authenticated user journeys.",
          tags: ["Android App Links", "Universal Links", "Digital Asset Links"],
        },
        {
          title: "Attestation & App Security",
          detail:
            "Hardened client integrity against tampered environments and hooking frameworks using the Google Play Integrity API.",
          tags: ["Play Integrity API", "Device Attestation", "Fintech Security"],
        },
      ],
    },

    researchTile: {
      eyebrow: "Research & Exploration",
      title: "Current Research & Focus",
      summary:
        "Investigating on-device multimodal AI inference for low-connectivity environments alongside modern shared-UI architectures.",
      focusAreas: [
        {
          label: "Paddy-VLM Undergraduate Thesis",
          description:
            "Offline edge-quantized Vision-Language Models (INT4) for Sri Lankan agricultural diagnostics and longitudinal crop recovery tracking.",
          tag: "Edge VLM · INT4",
        },
        {
          label: "Cross-Platform & Web Systems",
          description:
            "Building shared native mobile/web experiences with Compose Multiplatform (CMP) and high-performance Next.js App Router applications.",
          tag: "CMP · Next.js",
        },
      ],
    },

    snapshotTile: {
      eyebrow: "Developer Snapshot",
      title: "Snapshot & Location",
      location: "Colombo, Sri Lanka",
      timezone: "UTC+05:30 (IST)",
      githubBadge: "Active Mobile & Cross-Platform Builder",
      availability: "Open to mobile engineering discussions",
    },
  },

  projectCategories: ["All", "Mobile", "Cross-Platform", "Web / AI"],

  projects: [
    {
      id: "paddy-vlm",
      title: "Paddy-VLM",
      subtitle: "Offline Edge-AI Agricultural Diagnostics",
      summary:
        "Offline voice-assisted mobile app for Sri Lankan paddy disease diagnostics and temporal healing tracking.",
      categories: ["Mobile", "Cross-Platform", "Web / AI"],
      frameType: "phone",
      preview: {
        iconKey: "sprout",
        accentFrom: "from-emerald-500/30",
        accentTo: "to-teal-500/10",
        glowRgba: "rgba(52, 211, 153, 0.16)",
        badge: "100% Offline Edge VLM",
        domainOrPackage: "lk.paddyvlm.offline.tracker",
        metrics: [
          "MobileVLM v2 INT4 on-device",
          "Vosk STT + Local TTS voice loop",
          "Temporal lesion healing timeline",
        ],
      },
      problem:
        "Rural paddy farmers face erratic cellular connectivity in the field and need voice-first, offline-capable leaf disease diagnosis with multi-day recovery tracking.",
      role: "Lead Mobile Researcher & Author (Undergraduate Thesis)",
      stack: ["Flutter", "Dart", "MobileVLM v2 INT4", "Vosk STT", "TTS"],
      keyDecision:
        "Quantized MobileVLM v2 to 4-bit (INT4) weights paired with offline Vosk speech recognition so multimodal visual Q&A runs completely on-device with zero cloud dependency.",
      isPrivateRepo: true,
      links: [
        {
          label: "GitHub Repo",
          url: "https://github.com/NipunBhagya/paddy_vlm_offline_tracker",
          kind: "repo",
          isPrivate: true,
        },
      ],
    },
    {
      id: "indoor-cric-score",
      title: "Indoor Cric Score",
      subtitle: "Real-Time Bilingual Match Engine",
      summary:
        "Real-time indoor cricket scoring app with bilingual (Sinhala/English) AI commentary, TTS announcing, and automated Player of the Match stats.",
      categories: ["Mobile", "Cross-Platform", "Web / AI"],
      frameType: "phone",
      preview: {
        iconKey: "trophy",
        accentFrom: "from-sky-500/30",
        accentTo: "to-indigo-500/10",
        glowRgba: "rgba(56, 189, 248, 0.16)",
        badge: "Compose Multiplatform",
        domainOrPackage: "indoor-cricscore.web.app",
        metrics: [
          "Sinhala & English AI commentary",
          "Live ball-by-ball TTS announcer",
          "Automated Player of the Match engine",
        ],
      },
      problem:
        "Indoor cricket arenas deal with custom penalty-run rules, skins formats, and manual scorekeeping without live commentary or instant MVP analytics.",
      role: "Solo Architect & Cross-Platform Developer",
      stack: ["Compose Multiplatform", "Kotlin", "Firebase"],
      keyDecision:
        "Built a deterministic Kotlin state-machine scoring engine in Compose Multiplatform shared across mobile and web, streaming real-time match deltas via Firebase with low-latency bilingual TTS.",
      isPrivateRepo: true,
      links: [
        {
          label: "Live App",
          url: "https://indoor-cricscore.web.app",
          kind: "live",
        },
        {
          label: "GitHub Repo",
          url: "https://github.com/NipunBhagya/IndoorCricScore",
          kind: "repo",
          isPrivate: true,
        },
      ],
    },
    {
      id: "momento",
      title: "Momento",
      subtitle: "3D Interactive Celebrations & Kandyan Invites",
      summary:
        "Interactive web platform for personalized birthday wishes and Kandyan-themed wedding invitations with 3D animations and Sinhala support.",
      categories: ["Web / AI"],
      frameType: "browser",
      preview: {
        iconKey: "sparkles",
        accentFrom: "from-amber-500/25",
        accentTo: "to-rose-500/10",
        glowRgba: "rgba(251, 191, 36, 0.15)",
        badge: "Interactive 3D Web",
        domainOrPackage: "momento-wishes.vercel.app",
        metrics: [
          "Kandyan wedding & birthday suites",
          "60fps 3D motion & particle scenes",
          "Bilingual Sinhala typography",
        ],
      },
      problem:
        "Static PDF invitations lack cultural storytelling, interactive RSVP engagement, and smooth mobile-browser rendering on mid-range smartphones.",
      role: "Full-Stack Frontend Engineer",
      stack: ["Next.js", "React", "TypeScript", "Vercel"],
      keyDecision:
        "Combined edge-cached dynamic Next.js routes with progressive asset hydration and GPU-accelerated 3D transitions so Sinhala-script invitations open instantaneously from WhatsApp links.",
      isPrivateRepo: true,
      links: [
        {
          label: "Live Platform",
          url: "https://momento-wishes.vercel.app",
          kind: "live",
        },
        {
          label: "GitHub Repo",
          url: "https://github.com/NipunBhagya/momento-wishes",
          kind: "repo",
          isPrivate: true,
        },
      ],
    },
    {
      id: "car-care-hub",
      title: "Car Care Hub",
      subtitle: "Multi-Portal Automotive Service Ecosystem",
      summary:
        "Multi-portal cross-platform mobile monorepo supporting customer, merchant, and admin workflows.",
      categories: ["Mobile", "Cross-Platform"],
      frameType: "phone",
      preview: {
        iconKey: "car",
        accentFrom: "from-violet-500/30",
        accentTo: "to-fuchsia-500/10",
        glowRgba: "rgba(167, 139, 250, 0.16)",
        badge: "3-Portal Mobile Monorepo",
        domainOrPackage: "com.carcarehub.mobile",
        metrics: [
          "Customer booking & vehicle log",
          "Merchant bay & job queue portal",
          "Admin analytics & RBAC governance",
        ],
      },
      problem:
        "Vehicle owners, service-bay merchants, and platform admins needed distinct operational workflows without duplicating design tokens or API clients across three separate codebases.",
      role: "Mobile Architecture & Frontend Engineer",
      stack: ["React Native", "Expo", "NativeWind", "TypeScript"],
      keyDecision:
        "Structured a shared TypeScript + NativeWind workspace with role-scoped navigation guards and unified typed API hooks to ship Customer, Merchant, and Admin experiences in lockstep.",
      isPrivateRepo: true,
      links: [
        {
          label: "GitHub Repo",
          url: "https://github.com/NipunBhagya/carcarehub-frontend",
          kind: "repo",
          isPrivate: true,
        },
      ],
    },
    {
      id: "tuition-core",
      title: "Tuition Core (Mobile & Web)",
      subtitle: "Dual-Platform Education Operations Suite",
      summary:
        "Dual-platform student management, attendance, and class scheduling suite for Sri Lankan O/L & A/L tuition teachers.",
      categories: ["Cross-Platform", "Web / AI"],
      frameType: "dual",
      preview: {
        iconKey: "graduation",
        accentFrom: "from-cyan-500/28",
        accentTo: "to-blue-500/10",
        glowRgba: "rgba(34, 211, 238, 0.15)",
        badge: "Flutter + Next.js Suite",
        domainOrPackage: "tuition-core · mobile + web",
        metrics: [
          "Fast QR attendance scanning (Flutter)",
          "O/L & A/L batch scheduling & fee logs",
          "Real-time Firebase sync to Web admin",
        ],
      },
      problem:
        "High-volume Sri Lankan O/L and A/L tuition classes struggle with entrance bottlenecks during manual attendance and fragmented fee reconciliation.",
      role: "Full-Stack Mobile & Web Engineer",
      stack: ["Flutter", "Next.js", "TypeScript", "Firebase"],
      keyDecision:
        "Paired a native-speed Flutter scanner app for gate assistants with a Next.js administrative dashboard backed by real-time Firebase collections and optimistic offline queues.",
      isPrivateRepo: true,
      links: [
        {
          label: "tuition-core-flutter",
          url: "https://github.com/NipunBhagya/tuition-core-flutter",
          kind: "repo",
          isPrivate: true,
        },
        {
          label: "tuition-core-web",
          url: "https://github.com/NipunBhagya/tuition-core-web",
          kind: "repo",
          isPrivate: true,
        },
      ],
    },
    {
      id: "tripmate-equilife",
      title: "TripMate & EquiLife",
      subtitle: "Travel Companion & Offline LKR Finance Apps",
      summary:
        "Sri Lanka travel planner (40+ curated destinations, itineraries, community chat) and offline-first wellbeing/LKR finance tracker.",
      categories: ["Mobile", "Cross-Platform"],
      frameType: "phone",
      preview: {
        iconKey: "compass",
        accentFrom: "from-teal-500/28",
        accentTo: "to-emerald-500/10",
        glowRgba: "rgba(45, 212, 191, 0.16)",
        badge: "Kotlin & CMP Craft",
        domainOrPackage: "lk.nipun.tripmate · equilife",
        metrics: [
          "40+ curated Sri Lanka destinations",
          "Itinerary builder & traveler chat",
          "Offline-first LKR budgeting & habits",
        ],
      },
      problem:
        "Travelers exploring Sri Lanka lacked an integrated destination + community itinerary companion, while local users needed privacy-first LKR expense and habit tracking offline.",
      role: "Android & Multiplatform Developer",
      stack: ["Kotlin", "Android", "Compose Multiplatform", "Firebase"],
      keyDecision:
        "Combined reactive Kotlin coroutines/Flow with local persistence first—syncing TripMate community rooms via Firebase while keeping EquiLife's LKR ledger instant and 100% offline-capable.",
      isPrivateRepo: true,
      links: [
        {
          label: "GitHub Profile",
          url: "https://github.com/NipunBhagya",
          kind: "repo",
          isPrivate: true,
        },
      ],
    },
  ],

  techStack: [
    {
      id: "mobile-cross-platform",
      title: "Mobile & Cross-Platform",
      subtitle: "Native Android, iOS & shared multiplatform runtimes",
      iconKey: "smartphone",
      glowRgba: "rgba(52, 211, 153, 0.14)",
      skills: [
        "Kotlin",
        "Java",
        "Swift",
        "Jetpack Compose",
        "SwiftUI",
        "UIKit",
        "Compose Multiplatform (KMP/CMP)",
        "Flutter",
        "Dart",
        "React Native",
        "Expo",
        "Huawei HMS",
      ],
    },
    {
      id: "web-languages",
      title: "Web & Languages",
      subtitle: "Typed frontend architecture & systems scripting",
      iconKey: "code",
      glowRgba: "rgba(56, 189, 248, 0.14)",
      skills: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Python",
        "HTML5",
        "CSS3",
      ],
    },
    {
      id: "backend-cloud-databases",
      title: "Backend, Cloud & Databases",
      subtitle: "Realtime BaaS, object storage & enterprise relational SQL",
      iconKey: "cloud",
      glowRgba: "rgba(167, 139, 250, 0.14)",
      skills: [
        "Firebase",
        "Supabase",
        "Cloudflare R2",
        "Vercel",
        "MySQL",
        "Oracle",
        "SQL Server",
        "REST APIs",
      ],
    },
    {
      id: "tools-workflow",
      title: "Tools & Workflow",
      subtitle: "IDEs, CI/CD pipelines, design handoff & DB inspection",
      iconKey: "wrench",
      glowRgba: "rgba(251, 191, 36, 0.14)",
      skills: [
        "Android Studio",
        "Xcode",
        "Git",
        "GitHub Actions",
        "Gradle",
        "Figma",
        "Jira",
        "Postman",
        "DBeaver",
      ],
    },
  ],

  contact: {
    eyebrow: "Let's Connect",
    headline: "Open to mobile engineering collaborations & opportunities.",
    description:
      "Whether you're scaling a production Android/iOS app, exploring Compose Multiplatform or Flutter architecture, or collaborating on edge AI mobile research — reach out directly.",
  },
};
