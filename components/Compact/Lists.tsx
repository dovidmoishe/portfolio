import type { WorkExperience } from "@/features/work/types";
import { Logo } from "./primitives";

const stats = [
  { logo: "/edulear.jpg", name: "EduLearn", handle: "edulearn.fun", value: "3K+", unit: "learners", foot: "web & mobile", href: "https://edulearn.fun" },
  { logo: "/dave.jpg", name: "Shipping", handle: "since 2021", value: "5+", unit: "years", foot: "mobile, web & backend", href: "/resume" },
  { logo: "/dave.jpg", name: "Freelance", handle: "independent", value: "15+", unit: "clients", foot: "full-stack builds", href: "https://cal.com/itsdavetech/30min" },
];

export function Stats() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <a
          key={stat.name}
          href={stat.href}
          {...(stat.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          className="group rounded-[12px] border border-border bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_6px_20px_-8px_rgba(0,0,0,0.15)]"
        >
          <div className="flex items-start gap-2.5">
            <Logo src={stat.logo} size={24} />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[13px] text-foreground">{stat.name}</p>
              <p className="font-mono text-[10px] text-foreground/40">{stat.handle}</p>
            </div>
            <span className="text-[12px] text-foreground/35 transition-colors group-hover:text-foreground">↗</span>
          </div>
          <p className="mt-5 text-[28px] leading-none tracking-tight text-foreground tabular-nums">{stat.value}</p>
          <p className="mt-1.5 text-[13px] text-foreground/50">{stat.unit}</p>
          <div className="mt-4 border-t border-dashed border-border pt-2.5 text-[11px] text-foreground/45">{stat.foot}</div>
        </a>
      ))}
    </div>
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
