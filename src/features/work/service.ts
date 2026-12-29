import type { WorkViewModel } from "./types";

export function createWorkViewModel(): WorkViewModel {
  return {
    works: [
      {
        id: "oren",
        role: "Co-founder & CTO",
        company: "Oren",
        link: "https://oren.finance",
        logoSrc: "/projects/oren-logo.png",
        duration: "Present",
        summary:
          "Lead engineering and help with marketing.",
      },
      {
        id: "nectarfi",
        role: "Lead Mobile / Frontend Engineer",
        company: "NectarFi",
        link: "https://nectarfi.finance",
        logoSrc: "/nectarfi.png",
        duration: "2026 - Present",
        summary:
          "Build onboarding, savings, payments, and wallet flows in React Native and Expo. Diagnose Android crashes with Sentry and ship releases through EAS.",
      },
      {
        id: "jurix",
        role: "Full-Stack Engineer",
        company: "UseJurix",
        link: "https://usejurix.com",
        logoSrc: "/projects/jurix-logo.jpg",
        duration: "2026 - Present",
        summary:
          "Built the NestJS services behind a WhatsApp crypto assistant, including multichain wallets, payment webhooks, and internal admin tools.",
      },
      {
        id: "senviok",
        role: "Frontend Engineer",
        company: "Senviok",
        link: "https://senviok.live",
        logoSrc: "/projects/senviok.png",
        duration: "Present",
        summary: "Build the web interface for Senviok’s email, SMS, and WhatsApp platform.",
      },
      {
        id: "steadyxchange",
        role: "Contract Backend Engineer",
        company: "SteadyXchange",
        link: "https://steadyxchange.com.ng",
        logoSrc: "/work/steadyxchange.ico",
        duration: "2025",
        summary:
          "Built core off-ramp infrastructure for BSC, Bitcoin, Solana, and Ethereum mainnet.",
      },
      {
        id: "novag",
        role: "React Native Engineer",
        company: "nov.ag",
        link: "https://nov.ag",
        logoSrc: "/work/novag.jpg",
        duration: "2025",
        summary:
          "Worked on the Nova Solana wallet in React Native - trading, live prices, and on-chain flows.",
      },
      {
        id: "edulearn",
        role: "Founder / Full-Stack Engineer",
        company: "EduLearn.fun",
        link: "https://edulearn.fun",
        logoSrc: "/edulear.jpg",
        logoSrcDark: "/edulearn-white.jpg",
        duration: "2025 - Present",
        summary:
          "Built the Expo app, Next.js site, and NestJS APIs behind an adaptive learning platform serving 3,000+ users.",
      },
      {
        id: "isitsafe",
        role: "Frontend Engineer",
        company: "IsItSafe.io",
        link: "https://isitsafe.io",
        logoSrc: "/work/isitsafe.png",
        duration: "2022 - 2024",
        summary:
          "Built reusable React and Next.js interfaces and improved accessibility, cross-browser behavior, and client-side performance.",
      },
      {
        id: "freelance",
        role: "Freelance Developer",
        company: "Independent",
        link: "#contact",
        logoSrc: "/dave.jpg",
        duration: "2022 - Present",
        summary: "15+ clients - full-stack web apps (Next.js, NestJS, MongoDB).",
      },
    ],
  };
}
