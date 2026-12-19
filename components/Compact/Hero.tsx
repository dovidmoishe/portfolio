import { profile } from "@/lib/seo";

export default function Hero() {
  return (
    <div className="mt-14 sm:mt-20">
      <p className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/[0.08] px-2.5 py-0.5 text-[11px] text-emerald-800 dark:text-emerald-300">
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70 motion-reduce:animate-none" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
        Open to new roles
      </p>
      <h2 className="mt-5 font-serif text-[42px] leading-[1.02] tracking-[-0.01em] text-foreground sm:text-[52px]">
        I build mobile apps, AI agents <span className="text-foreground/40">and products on Solana.</span>
      </h2>
      <p className="mt-4 max-w-[440px] text-[13px] leading-[1.75] text-foreground/60">
        5+ years taking products from first commit to production. Co-founder and CTO of Oren, an AI terminal for tokenized stocks on Solana.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <a
          href="/dave-cv.pdf"
          download="Dave-Baiye-CV.pdf"
          className="inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-[12px] text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Download CV
          <span aria-hidden="true">↓</span>
        </a>
        <a
          href="https://cal.com/itsdavetech/30min"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center rounded-full border border-border bg-surface px-4 text-[12px] text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Book a call
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-9 items-center px-2 text-[12px] text-foreground/60 underline decoration-dotted underline-offset-4 transition-colors hover:text-foreground"
        >
          Email me
        </a>
      </div>
    </div>
  );
}
