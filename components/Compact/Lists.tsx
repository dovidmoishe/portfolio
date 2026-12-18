import type { WorkExperience } from "@/features/work/types";
import { Logo } from "./primitives";
import { languages, stack } from "@/features/stack/service";

export function Stats({ contributions }: { contributions: number | null }) {
  const stats = [
    { value: contributions ? contributions.toLocaleString("en-US") : "3K+", label: "contributions" },
    { value: "80+", label: "merged PRs" },
    { value: "3K+", label: "EduLearn learners" },
    { value: "5+", label: "years shipping" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="sr-only">{stat.label}</dt>
          <dd className="text-[22px] leading-none tracking-tight text-foreground tabular-nums">{stat.value}</dd>
          <dd className="mt-1.5 text-[11px] text-foreground/45">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Stack() {
  return (
    <dl className="flex flex-col">
      <div className="flex flex-col gap-2 border-b border-dashed border-border py-3 sm:flex-row sm:gap-6">
        <dt className="w-20 shrink-0 text-[11px] uppercase tracking-[0.1em] text-foreground/40 sm:pt-1">Languages</dt>
        <dd className="flex flex-wrap gap-x-4 gap-y-1.5">
          {languages.map((language) => (
            <span key={language.name} className="flex items-center gap-1.5 text-[12px] text-foreground/80">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: language.color }} aria-hidden="true" />
              {language.name}
            </span>
          ))}
        </dd>
      </div>
      {stack.map((group) => (
        <div key={group.area} className="flex flex-col gap-2 border-b border-dashed border-border py-3 last:border-b-0 sm:flex-row sm:gap-6">
          <dt className="w-20 shrink-0 text-[11px] uppercase tracking-[0.1em] text-foreground/40 sm:pt-1">{group.area}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span key={item} className="rounded-full border border-dashed border-border px-2.5 py-0.5 text-[11px] text-foreground/70">
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function WorkRows({ works }: { works: WorkExperience[] }) {
  return (
    <ul className="flex flex-col">
      {works.map((work) => (
        <li key={work.id} className="flex items-center gap-3 border-b border-dashed border-border py-3 last:border-b-0">
          <Logo src={work.logoSrc} size={22} scale={work.id === "jurix" ? 2.25 : undefined} className="rounded-[6px]" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <p className="truncate text-[13px] text-foreground">
                <a href={work.link} {...(work.link.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hover:underline hover:decoration-dotted hover:underline-offset-4">
                  {work.company}
                </a>
                <span className="mx-2 text-foreground/25">·</span>
                <span className="text-foreground/45">{work.role}</span>
              </p>
              <span className="shrink-0 text-[11px] text-foreground/40">{work.duration}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
