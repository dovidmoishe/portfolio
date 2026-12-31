import CodeMelody from "./CodeMelody";
import Listening from "./Listening";
import type { ContributionDay } from "@/features/opensource/contributions";
import { Language, Product } from "./Badges";
import { FiCalendar, FiDownload, FiMail } from "react-icons/fi";
import { profile } from "@/lib/seo";

export default function Hero({ days }: { days: ContributionDay[] }) {
  return (
    <div className="pt-12 font-sans sm:pt-20">
      <p className="flex items-center gap-2 text-sm text-foreground/65">
        <span aria-hidden="true" className="size-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
        Open to new roles
      </p>
      <h1 className="mt-5 max-w-[650px] text-balance font-sans font-semibold text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.055em]">
        I build apps and AI agents.
      </h1>
      <p className="mt-6 max-w-[555px] text-[17px] leading-[2.05] text-foreground/75">
        I’m Dave Baiye. I’ve spent 5+ years building web and mobile apps.
        I work mostly in <Language name="TypeScript" />, <Language name="Rust" /> and <Language name="Swift" />.
        As co-founder and CTO of <Product slug="oren" />, I’m building an AI trading agent on Solana.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2 max-[480px]:[&>a]:flex-1 max-[480px]:[&>a]:px-2">
        <a href="/dave-cv.pdf" download="Dave-Baiye-CV.pdf" className="portfolio-action bg-foreground text-background">
          <FiDownload /><span><span className="max-[480px]:hidden">Download </span>CV</span>
        </a>
        <a href="https://cal.com/itsdavetech/30min" target="_blank" rel="noreferrer" className="portfolio-action bg-surface-muted">
          <FiCalendar /><span className="max-[480px]:hidden">Book a call</span><span className="min-[481px]:hidden">Call</span>
        </a>
        <a href={`mailto:${profile.email}`} className="portfolio-action bg-surface-muted">
          <FiMail /><span>Email<span className="max-[480px]:hidden"> me</span></span>
        </a>
      </div>
      {days.length >= 16 && <CodeMelody days={days} />}
      <Listening />
    </div>
  );
}
