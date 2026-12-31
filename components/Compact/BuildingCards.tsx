import { Product } from "./Badges";
import Image from "next/image";
import Link from "next/link";
import PhoneFrame from "../Home/PhoneFrame";

type Card = {
  slug: string;
  name: string;
  logo: string;
  href: string;
  line: string;
  tint: string;
};

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const oren: Card = {
  slug: "oren",
  name: "Oren",
  logo: "/projects/oren-logo.png",
  href: "https://oren.finance",
  line: "Trade tokenized stocks with an AI agent on Solana. Co-founder & CTO.",
  tint: "[--tint:#d9822b]",
};

const sideProjects: (Card & { screen: string })[] = [
  {
    slug: "raz",
    name: "raz",
    logo: "/projects/raz-logo.svg",
    href: "https://tryraz.dev",
    line: "Run Claude and Codex remotely, review from your phone.",
    tint: "[--tint:#2057ef]",
    screen: "/projects/raz-tour/claude.webp",
  },
  {
    slug: "logos",
    name: "Logos",
    logo: "/projects/logos-logo.png",
    href: "https://withlogos.app",
    line: "Phone boundaries and Scripture, in native SwiftUI.",
    tint: "[--tint:#7c4ddb]",
    screen: "/projects/logos-tour/scripture.webp",
  },
];

function Glow() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_srgb,var(--tint)_22%,transparent),transparent_70%)] dark:bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_srgb,var(--tint)_35%,transparent),transparent_70%)]"
    />
  );
}

function AppIcon({ src, size }: { src: string; size: string }) {
  return (
    <div className={`absolute left-1/2 top-[12%] z-10 -translate-x-1/2 transition-transform duration-300 ${ease} group-hover:-translate-y-1.5 group-hover:scale-95`}>
      <div className="rounded-[18px] bg-gradient-to-b from-white/70 to-white/10 p-[3px] shadow-[0_12px_30px_-6px_var(--tint)] dark:from-white/25 dark:to-white/5">
        <Image src={src} alt="" width={128} height={128} className={`${size} rounded-[15px] object-cover`} />
      </div>
    </div>
  );
}

function Caption({ card }: { card: Card }) {
  return (
    <div className="mt-3 flex items-baseline justify-between gap-3">
      <p className="min-w-0 font-sans text-[15px] leading-6">
        <Product slug={card.slug} />
        <span className="text-foreground/65"> — {card.line}</span>
      </p>
      <a
        href={card.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${card.name}`}
        className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground/5 text-base transition hover:-translate-y-0.5 hover:bg-foreground/10 active:scale-95"
      >
        ↗
      </a>
    </div>
  );
}

const frame =
  "relative block overflow-hidden rounded-[12px] border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function BuildingCards() {
  return (
    <div className="flex flex-col gap-8">
      <article className={`group ${oren.tint}`}>
        <Link href={`/projects/${oren.slug}`} aria-label={`${oren.name} case study`} className={`${frame} aspect-[16/10]`}>
          <Glow />
          <AppIcon src={oren.logo} size="h-14 w-14 sm:h-16 sm:w-16" />
          <div className={`absolute inset-x-[8%] bottom-0 translate-y-[46%] overflow-hidden rounded-t-[10px] border border-border shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] transition-transform duration-[450ms] ${ease} group-hover:translate-y-[32%]`}>
            <Image src="/projects/oren-interface.webp" alt="" width={1440} height={850} sizes="(min-width: 768px) 600px, 90vw" className="h-auto w-full" priority />
          </div>
        </Link>
        <Caption card={oren} />
      </article>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-4">
        {sideProjects.map((card) => (
          <article key={card.slug} className={`group ${card.tint}`}>
            <Link href={`/projects/${card.slug}`} aria-label={`${card.name} case study`} className={`${frame} aspect-[4/3] sm:aspect-[5/6]`}>
              <Glow />
              <AppIcon src={card.logo} size="h-12 w-12" />
              <div className={`absolute inset-x-0 bottom-0 flex translate-y-[50%] justify-center transition-transform duration-[450ms] ${ease} group-hover:translate-y-[38%]`}>
                <PhoneFrame src={card.screen} alt="" sizes="170px" className="w-[150px] sm:w-[160px]" />
              </div>
            </Link>
            <Caption card={card} />
          </article>
        ))}
      </div>
    </div>
  );
}
