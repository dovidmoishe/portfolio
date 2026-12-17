import type { WorkExperience } from "@/features/work/types";
import { Logo } from "./primitives";

export function Stats({ contributions }: { contributions: number | null }) {
  const stats = [
    { value: contributions ? contributions.toLocaleString("en-US") : "3K+", label: "contributions this year" },
    { value: "80+", label: "merged PRs" },
    { value: "3K+", label: "EduLearn learners" },
    { value: "5+", label: "years shipping" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="sr-only">{stat.label}</dt>
          <dd className="text-[24px] leading-none tracking-tight text-foreground tabular-nums">{stat.value}</dd>
          <dd className="mt-1.5 text-[12px] text-foreground/45">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

const stack = [
  { area: "Mobile", items: "React Native · Expo · Swift · SwiftUI" },
  { area: "Web", items: "TypeScript · React · Next.js" },
  { area: "Backend", items: "Rust · NestJS · Go · PostgreSQL · Redis" },
  { area: "AI & chain", items: "Agents · MCP · Solana · Anchor" },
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
    <ul className="flex flex-col gap-3.5">
      {works.map((work) => (
        <li key={work.id} className="flex items-center gap-3">
          <Logo src={work.logoSrc} size={22} scale={work.id === "jurix" ? 2.25 : undefined} className="rounded-[6px]" />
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
          </div>
        </li>
      ))}
    </ul>
  );
}
