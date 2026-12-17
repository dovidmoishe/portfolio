export type PullRequestState = "merged" | "open";

export interface OpenSourceRepo {
  name: string;
  logo: string;
  repoUrl: string;
  summary: string;
  pullRequests: { number: number; title: string; state: PullRequestState; url: string }[];
}

export interface Experiment {
  name: string;
  description: string;
  language: "Rust" | "TypeScript" | "Python" | "Go";
  href: string;
  stars?: number;
}

export const openSource: OpenSourceRepo[] = [
  {
    name: "Cap",
    logo: "/oss/cap.png",
    repoUrl: "https://github.com/CapSoftware/Cap",
    summary: "Open-source screen recorder",
    pullRequests: [
      { number: 3289, title: "Show clip cards in the editor clips sidebar", state: "merged", url: "https://github.com/CapSoftware/Cap/pull/3289" },
      { number: 2786, title: "Import desktop wallpaper on Windows", state: "merged", url: "https://github.com/CapSoftware/Cap/pull/2786" },
      { number: 5606, title: "Keep the macOS screenshot editor preview on the GPU", state: "open", url: "https://github.com/CapSoftware/Cap/pull/5606" },
      { number: 5454, title: "Patch live segment drags instead of rebuilding the model", state: "open", url: "https://github.com/CapSoftware/Cap/pull/5454" },
      { number: 3494, title: "Convert YUYV/UYVY/NV12 camera previews without swscale", state: "open", url: "https://github.com/CapSoftware/Cap/pull/3494" },
      { number: 3455, title: "Virtualize changelog rendering", state: "open", url: "https://github.com/CapSoftware/Cap/pull/3455" },
    ],
  },
  {
    name: "Solana Foundation",
    logo: "/oss/solana-foundation.png",
    repoUrl: "https://github.com/solana-foundation/pay",
    summary: "Solana Pay tooling.",
    pullRequests: [
      { number: 512, title: "Extract Windows ZIPs without Unix unzip", state: "open", url: "https://github.com/solana-foundation/pay/pull/512" },
    ],
  },
];

export const experiments: Experiment[] = [
  { name: "video-mcp", description: "Lets coding agents watch video.", language: "Rust", href: "https://github.com/dovidmoishe/video-mcp" },
  { name: "Hiosis", description: "Esports brackets with prediction markets.", language: "TypeScript", href: "https://github.com/dovidmoishe/hiosis" },
  { name: "Ember Rift", description: "3D arena fighter in Bevy and WASM.", language: "Rust", href: "https://github.com/dovidmoishe/immortalz-arena" },
  { name: "Agentic Wallet", description: "AI Solana wallet with spend caps.", language: "TypeScript", href: "https://github.com/dovidmoishe/agentic_wallet", stars: 26 },
  { name: "Pocket Codex", description: "Self-hosted desk for the Codex CLI.", language: "Rust", href: "https://github.com/dovidmoishe/pocket-codex" },
  { name: "Solana State", description: "Live Solana network health dashboard.", language: "Python", href: "https://solana.itsdavetech.me/" },
  { name: "AI Cost Router", description: "Skips LLM calls a tutor doesn't need.", language: "Go", href: "https://github.com/dovidmoishe/ai-cost-router" },
  { name: "30 Days of Rust & Solana", description: "Learning Solana in public.", language: "Rust", href: "https://github.com/dovidmoishe/30DaysOfRustAndSolana" },
];

export const languageColors: Record<Experiment["language"], string> = {
  Rust: "#dea584",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  Go: "#00add8",
};
