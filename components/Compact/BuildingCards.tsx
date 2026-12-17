import Image from "next/image";
import Link from "next/link";
import PhoneFrame from "../Home/PhoneFrame";

type Media = { kind: "phones"; screens: [string, string] } | { kind: "desktop"; src: string };

const cards: { slug: string; name: string; logo: string; href: string; body: string; tint: string; media: Media }[] = [
  {
    slug: "raz",
    name: "raz",
    logo: "/projects/raz-logo.svg",
    href: "https://tryraz.dev",
    body: "Give Claude or Codex a task, watch it work on a remote computer and review the diff from your phone. Rust API, Expo app.",
    tint: "[--tint:#2057ef]",
    media: { kind: "phones", screens: ["/projects/raz-tour/claude.webp", "/projects/raz-tour/diff.webp"] },
  },
  {
    slug: "logos",
    name: "Logos",
    logo: "/projects/logos-logo.png",
    href: "https://withlogos.app",
    body: "Phone boundaries, Scripture and accountability. Native SwiftUI app with DNS protection, plus a Next.js dashboard and NestJS API.",
    tint: "[--tint:#7c4ddb]",
    media: { kind: "phones", screens: ["/projects/logos-tour/scripture.webp", "/projects/logos-tour/check-in.webp"] },
  },
  {
    slug: "oren",
    name: "Oren",
    logo: "/projects/oren-logo.png",
    href: "https://oren.finance",
    body: "Research and trade tokenized stocks with an AI agent on Solana. I co-founded it and lead engineering as CTO.",
    tint: "[--tint:#d9822b]",
    media: { kind: "desktop", src: "/projects/oren-interface.webp" },
  },
];

export default function BuildingCards() {
  return (
    <div className="flex flex-col gap-10">
      {cards.map((card) => (
        <article key={card.slug} className={`group ${card.tint}`}>
          <Link
            href={`/projects/${card.slug}`}
            aria-label={`${card.name} case study`}
            className="relative block aspect-[16/10] overflow-hidden rounded-[14px] border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_srgb,var(--tint)_22%,transparent),transparent_70%)] dark:bg-[radial-gradient(120%_80%_at_50%_0%,color-mix(in_srgb,var(--tint)_35%,transparent),transparent_70%)]" />

            <div className="absolute left-1/2 top-[14%] z-10 -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-95">
              <div className="rounded-[20px] bg-gradient-to-b from-white/70 to-white/10 p-[3px] shadow-[0_12px_30px_-6px_var(--tint)] dark:from-white/25 dark:to-white/5">
                <Image src={card.logo} alt="" width={128} height={128} className="h-14 w-14 rounded-[17px] object-cover sm:h-16 sm:w-16" />
              </div>
            </div>

            {card.media.kind === "phones" ? (
              <div className="absolute inset-x-0 bottom-0 flex translate-y-[62%] justify-center gap-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[44%] sm:gap-6">
                {card.media.screens.map((src, index) => (
                  <PhoneFrame
                    key={src}
                    src={src}
                    alt=""
                    sizes="180px"
                    className={`w-[118px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[170px] ${index === 0 ? "group-hover:-rotate-3" : "group-hover:rotate-3"}`}
                  />
                ))}
              </div>
            ) : (
              <div className="absolute inset-x-[9%] bottom-0 translate-y-[48%] overflow-hidden rounded-t-[10px] border border-border shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[34%]">
                <Image src={card.media.src} alt="" width={1440} height={850} sizes="(min-width: 640px) 520px, 85vw" className="h-auto w-full" />
              </div>
            )}
          </Link>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <h3 className="text-[15px] font-medium text-foreground">{card.name}</h3>
            <a href={card.href} target="_blank" rel="noreferrer" className="font-mono text-[12px] text-foreground/45 transition-colors hover:text-foreground">
              {card.href.replace("https://", "")} ↗
            </a>
          </div>
          <p className="mt-1 text-[14px] leading-6 text-foreground/60">{card.body}</p>
        </article>
      ))}
    </div>
  );
}
