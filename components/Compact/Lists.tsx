import type { WorkExperience } from "@/features/work/types";
import { Logo } from "./primitives";

export function Stats({ contributions }: { contributions: number | null }) {
  const stats = [
    { label: "GitHub", value: contributions ? contributions.toLocaleString("en-US") : "3K+", unit: "contributions this year", href: "https://github.com/dovidmoishe" },
    { label: "Pull requests", value: "80+", unit: "merged across teams & OSS", href: "https://github.com/pulls?q=is%3Apr+author%3Adovidmoishe+is%3Amerged" },
    { label: "EduLearn", value: "3K+", unit: "learners on web & mobile", href: "https://edulearn.fun" },
    { label: "Experience", value: "5+", unit: "years shipping software", href: "/resume" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <a
          key={stat.label}
          href={stat.href}
          {...(stat.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          className="group rounded-[12px] border border-border bg-surface p-3.5 transition-shadow hover:shadow-[0_6px_20px_-8px_rgba(0,0,0,0.15)]"
        >
          <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-foreground/40">
            {stat.label}
            <span className="transition-colors group-hover:text-foreground">↗</span>
          </p>
          <p className="mt-4 text-[26px] leading-none tracking-tight text-foreground tabular-nums">{stat.value}</p>
          <p className="mt-2 text-[12px] leading-4 text-foreground/50">{stat.unit}</p>
        </a>
      ))}
    </div>
  );
}

const stack = [
  { area: "Mobile", items: "React Native · Expo · Reanimated · Swift · SwiftUI · Kotlin · EAS" },
  { area: "Web", items: "TypeScript · React · Next.js · Tailwind CSS" },
  { area: "Backend", items: "NestJS · Fastify · Axum · Go · PostgreSQL · Redis · Drizzle · Docker" },
  { area: "AI & chain", items: "LLM tool calling · agent workflows · MCP · Solana · Anchor · Privy" },
];

export function Stack() {
  return (
    <dl className="flex flex-col">
      {stack.map((row) => (
        <div key={row.area} className="flex flex-col gap-1 border-b border-dashed border-border py-3 last:border-b-0 sm:flex-row sm:gap-6">
          <dt className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground/40 sm:pt-0.5">{row.area}</dt>
          <dd className="text-[14px] leading-6 text-foreground/75">{row.items}</dd>
        </div>
      ))}
    </dl>
  );
}

export function WorkRows({ works }: { works: WorkExperience[] }) {
  return (
    <ul className="flex flex-col gap-5">
      {works.map((work) => (
        <li key={work.id} className="flex gap-3">
          <Logo src={work.logoSrc} size={26} scale={work.id === "jurix" ? 2.25 : undefined} className="mt-0.5 rounded-[7px]" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <p className="truncate text-[15px] text-foreground">
                <a href={work.link} {...(work.link.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hover:underline hover:decoration-dotted hover:underline-offset-4">
                  {work.company}
                </a>
                <span className="mx-2 text-foreground/25">·</span>
                <span className="text-foreground/55">{work.role}</span>
              </p>
              <span className="shrink-0 font-mono text-[11px] text-foreground/40">{work.duration}</span>
            </div>
            <p className="mt-1 text-[13px] leading-5 text-foreground/50">{work.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function LinkList({ items }: { items: { title: string; href: string; meta: string }[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between gap-4 py-2">
            <span className="truncate text-[15px] text-foreground/80 transition-colors group-hover:text-foreground">{item.title}</span>
            <span className="shrink-0 font-mono text-[11px] text-foreground/40">{item.meta}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
