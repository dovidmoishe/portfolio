export interface ResumeEntry {
  title: string;
  org: string;
  href?: string;
  period: string;
  body: string;
}

export const resume = {
  headline: "Software engineer · Mobile, full-stack & AI",
  profile:
    "Software engineer with 5+ years across mobile apps, web platforms and backend services. Focused on React Native, native mobile, AI agents and taking products from first commit to production.",
  experience: [
    {
      title: "Co-founder & CTO",
      org: "Oren",
      href: "/projects/oren",
      period: "2026 – Present",
      body: "Lead engineering for Oren, an AI trading agent for tokenized stocks on Solana, with research and trading inside limits the user sets. Built the Next.js web app, NestJS API, Expo app for Solana Seeker, CLI and MCP server, with server-enforced trading limits, a restricted signer and sandboxed strategies.",
    },
    {
      title: "Lead Mobile / Frontend Engineer",
      org: "NectarFi",
      href: "/projects/nectarfi",
      period: "2026 – Present",
      body: "Own the React Native / Expo app across onboarding, savings, trading, payments and wallets. Integrate native SDKs, identity verification and on/off-ramps; diagnose crashes and Android ANRs with Sentry; ship OTA updates and builds through EAS and CI/CD.",
    },
    {
      title: "Full-Stack Engineer",
      org: "UseJurix",
      href: "/projects/jurix",
      period: "2026 – Present",
      body: "Built an AI WhatsApp crypto assistant with NestJS and tool-driven transaction flows. Integrated multi-chain wallets, payment webhooks, deposits and withdrawals, admin tools and VPS deployments.",
    },
    {
      title: "Frontend Engineer",
      org: "Senviok",
      href: "https://senviok.live",
      period: "Present",
      body: "Build the web interface for Senviok’s email, SMS, and WhatsApp platform.",
    },
    {
      title: "Founder / Full-Stack Engineer",
      org: "EduLearn.fun",
      href: "/projects/edulearn",
      period: "2025 – Present",
      body: "Built an AI learning platform used by 3,000+ people on mobile and web. Designed the NestJS APIs and PostgreSQL / Drizzle models; shipped AI tutoring, quizzes, roadmaps, progress tracking, streaks and referrals.",
    },
    {
      title: "Frontend Engineer",
      org: "IsItSafe.io",
      href: "/projects/isitsafe",
      period: "2022 – 2024",
      body: "Built responsive React / Next.js interfaces, reusable components and API-integrated workflows; improved accessibility, cross-browser behaviour and client performance.",
    },
  ] satisfies ResumeEntry[],
  projects: [
    {
      title: "Mobile app for remote coding agents",
      org: "raz",
      href: "/projects/raz",
      period: "In development",
      body: "Run Claude Code or Codex on a remote computer from your phone, watch and take over its desktop, then review the diff and open a PR. Expo app, Rust/Axum API and daemon.",
    },
    {
      title: "Native iOS & Android, full-stack",
      org: "Logos",
      href: "/projects/logos",
      period: "Pilot",
      body: "SwiftUI and Kotlin apps with on-device DNS protection, a Scripture reader and partner check-ins, backed by a NestJS API and Next.js dashboard.",
    },
    {
      title: "GitHub Action",
      org: "dapp-store-publish",
      href: "https://github.com/dovidmoishe/dapp-store-publish",
      period: "Open source",
      body: "Builds, signs and submits Android updates to the Solana dApp Store on every GitHub release.",
    },
  ] satisfies ResumeEntry[],
  openSource: [
    { org: "Cap", href: "https://github.com/CapSoftware/Cap/pulls?q=author%3Adovidmoishe", body: "Rust / GPUI desktop editor: clip cards in the clips sidebar (#3289, merged), Windows wallpaper import (#2786, merged), plus GPU and camera preview work in review." },
    { org: "Solana Foundation", href: "https://github.com/solana-foundation/pay/pull/512", body: "Windows ZIP extraction fix for the Solana Pay installer (#512, in review)." },
  ],
  education: {
    school: "Federal University of Lafia",
    degree: "B.Sc. Computer Science (in progress)",
    detail: "CGPA 4.21 / 5.00",
  },
};
