export interface StackGroup {
  area: string;
  items: string[];
}

export const languages: { name: string; color: string }[] = [
  { name: "TypeScript", color: "#3178c6" },
  { name: "JavaScript", color: "#f1e05a" },
  { name: "Rust", color: "#dea584" },
  { name: "Swift", color: "#f05138" },
  { name: "Kotlin", color: "#a97bff" },
  { name: "Go", color: "#00add8" },
  { name: "Python", color: "#3572a5" },
  { name: "SQL", color: "#e38c00" },
  { name: "Solidity", color: "#aa6746" },
];

export const stack: StackGroup[] = [
  { area: "Mobile", items: ["React Native", "Expo", "Expo Router", "Reanimated", "SwiftUI", "EAS Build", "EAS Update"] },
  { area: "Web", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Zustand", "TanStack Query"] },
  { area: "Backend", items: ["NestJS", "Axum", "Fastify", "Express", "PostgreSQL", "Redis", "MongoDB", "Drizzle", "SeaORM", "BullMQ", "WebSockets"] },
  { area: "AI", items: ["LLM APIs", "Tool calling", "Agent workflows", "MCP", "Embeddings", "pgvector"] },
  { area: "Solana", items: ["Anchor", "Pinocchio", "Jupiter", "Privy", "Solana Mobile", "Alchemy"] },
  { area: "Infra", items: ["Docker", "Nginx", "Caddy", "GitHub Actions", "Sentry", "Cloudflare R2"] },
];
