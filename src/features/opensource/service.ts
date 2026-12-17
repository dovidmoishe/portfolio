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
    summary: "Open-source screen recorder. Rust and GPUI work on the desktop editor.",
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
  { name: "video-mcp", description: "Local MCP server that lets coding agents watch video: frames, filmstrips, crops, OCR and speech.", language: "Rust", href: "https://github.com/dovidmoishe/video-mcp" },
  { name: "Hiosis", description: "Turns any game into an esports event, with a Solana prediction market for every knockout match.", language: "TypeScript", href: "https://github.com/dovidmoishe/hiosis" },
  { name: "Ember Rift", description: "A 3D 1v1 sky-arena fighter in Bevy that runs natively and in the browser via WASM.", language: "Rust", href: "https://github.com/dovidmoishe/immortalz-arena" },
  { name: "Agentic Wallet", description: "Gemini-powered Solana wallet agent with encrypted keys, spend caps and guarded Jupiter swaps.", language: "TypeScript", href: "https://github.com/dovidmoishe/agentic_wallet", stars: 26 },
  { name: "Pocket Codex", description: "Self-hosted creative desk for the Codex CLI. Rust server, static frontend, no database.", language: "Rust", href: "https://github.com/dovidmoishe/pocket-codex" },
  { name: "Solana State", description: "Automated dashboard for Solana network health, validators and ecosystem activity.", language: "Python", href: "https://solana.itsdavetech.me/" },
  { name: "AI Cost Router", description: "Go service that decides whether a tutor chat message needs an LLM call or a canned reply.", language: "Go", href: "https://github.com/dovidmoishe/ai-cost-router" },
  { name: "30 Days of Rust & Solana", description: "A public challenge to learn, document and build on Solana in Rust.", language: "Rust", href: "https://github.com/dovidmoishe/30DaysOfRustAndSolana" },
];

export const languageColors: Record<Experiment["language"], string> = {
  Rust: "#dea584",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  Go: "#00add8",
};
