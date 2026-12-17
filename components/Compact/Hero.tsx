import { profile } from "@/lib/seo";

export default function Hero() {
  return (
    <div className="mt-12 sm:mt-16">
      <p className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/[0.08] px-3 py-1 text-[12px] font-medium text-emerald-800 dark:text-emerald-300">
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70 motion-reduce:animate-none" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
        Open to new roles
      </p>
      <h2 className="mt-5 font-serif text-[40px] leading-[1.05] tracking-[-0.01em] text-foreground sm:text-[52px]">
        I build mobile apps, AI agents <span className="text-foreground/40">and products on Solana.</span>
      </h2>
      <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-foreground/65">
        Software engineer with 5+ years across React Native, Swift, Next.js, Rust and NestJS. I take products from first commit to production.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <a
          href="/dave-cv.pdf"
          download="Dave-Baiye-CV.pdf"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-4 text-[14px] font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Download CV
          <span aria-hidden="true">↓</span>
        </a>
        <a
          href="https://cal.com/itsdavetech/30min"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center rounded-full border border-border bg-surface px-4 text-[14px] font-medium text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Book a call
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex h-10 items-center px-2 text-[14px] text-foreground/60 underline decoration-dotted underline-offset-4 transition-colors hover:text-foreground"
        >
          Email me
        </a>
      </div>
    </div>
  );
}
