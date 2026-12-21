import CodeMelody from "./CodeMelody";
import type { ContributionDay } from "@/features/opensource/contributions";
import Link from "next/link";
import { profile } from "@/lib/seo";

export default function Hero({ days }: { days: ContributionDay[] }) {
  return (
    <div className="pt-12 font-sans sm:pt-20">
      <p className="flex items-center gap-2 text-sm text-foreground/65">
        <span aria-hidden="true" className="size-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
        Open to new roles
      </p>
      <h1 className="mt-5 max-w-[650px] text-balance font-serif text-[clamp(2.75rem,5vw,4.1rem)] leading-[1.02] tracking-[-0.025em]">
        I build apps and AI agents.
      </h1>
      <p className="mt-6 max-w-[490px] text-[17px] leading-relaxed text-foreground/70">
        I’m Dave Baiye. I’ve spent 5+ years building for web and mobile. These days I’m the co-founder and CTO of{" "}
        <Link href="/projects/oren" className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">Oren</Link>, where we’re building an AI trading agent on Solana.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <a
          href="/dave-cv.pdf"
          download="Dave-Baiye-CV.pdf"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-4 text-sm text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Download CV
          <span aria-hidden="true">↓</span>
        </a>
        <a
          href="https://cal.com/itsdavetech/30min"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center rounded-full border border-border bg-surface px-4 text-sm text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Book a call
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-10 items-center px-2 text-sm text-foreground/60 underline decoration-dotted underline-offset-4 transition-colors hover:text-foreground"
        >
          Email me
        </a>
      </div>
      {days.length >= 16 && <CodeMelody days={days} />}
    </div>
  );
}
