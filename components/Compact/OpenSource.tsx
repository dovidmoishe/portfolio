import Image from "next/image";
import type { ContributionCalendar } from "@/features/opensource/contributions";
import { experiments, languageColors, openSource } from "@/features/opensource/service";

const levelClass = [
  "bg-foreground/[0.06]",
  "bg-emerald-500/30",
  "bg-emerald-500/55",
  "bg-emerald-500/80",
  "bg-emerald-500",
];

export function ContributionGraph({ calendar }: { calendar: ContributionCalendar }) {
  const weeks = calendar.weeks.slice(-53);
  return (
    <figure className="rounded-[14px] border border-border bg-surface p-4">
      <div className="overflow-x-auto [scrollbar-width:none]">
        <div className="ml-auto flex w-max gap-[3px]" role="img" aria-label={`${calendar.total.toLocaleString("en-US")} GitHub contributions in the last year`}>
          {weeks.map((week, weekIndex) => (
            <div key={week[0]?.date ?? weekIndex} className={`flex flex-col gap-[3px] ${weekIndex === 0 ? "justify-end" : ""}`}>
              {week.map((day) => (
                <span
                  key={day.date}
                  title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                  className={`h-[9px] w-[9px] rounded-[2px] ${levelClass[day.level] ?? levelClass[0]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-foreground/45">
        <span>
          <span className="text-foreground">{calendar.total.toLocaleString("en-US")}</span> contributions in the last year
        </span>
        <span className="flex items-center gap-1" aria-hidden="true">
          less
          {levelClass.map((className) => (
            <span key={className} className={`h-[9px] w-[9px] rounded-[2px] ${className}`} />
          ))}
          more
        </span>
      </figcaption>
    </figure>
  );
}

export function OpenSourceRepos() {
  return (
    <div className="flex flex-col gap-4">
      {openSource.map((repo) => {
        const merged = repo.pullRequests.filter((pr) => pr.state === "merged").length;
        const open = repo.pullRequests.length - merged;
        return (
          <article key={repo.name} className="rounded-[14px] border border-border bg-surface">
            <a href={repo.repoUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-3 border-b border-border p-4">
              <Image src={repo.logo} alt="" width={64} height={64} className="h-8 w-8 rounded-[8px]" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] text-foreground group-hover:underline group-hover:decoration-dotted group-hover:underline-offset-4">{repo.name}</p>
                <p className="truncate text-[13px] text-foreground/50">{repo.summary}</p>
              </div>
              <p className="hidden shrink-0 font-mono text-[11px] text-foreground/45 sm:block">
                {merged > 0 && <span className="text-violet-600 dark:text-violet-400">{merged} merged</span>}
                {merged > 0 && open > 0 && " · "}
                {open > 0 && <span>{open} in review</span>}
              </p>
            </a>
            <ul className="p-2">
              {repo.pullRequests.map((pr) => (
                <li key={pr.number}>
                  <a href={pr.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-[8px] px-2 py-2 transition-colors hover:bg-foreground/[0.04]">
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        pr.state === "merged"
                          ? "bg-violet-500/12 text-violet-700 dark:text-violet-300"
                          : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {pr.state}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[14px] text-foreground/75 group-hover:text-foreground">{pr.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-foreground/35">#{pr.number}</span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}

export function ExperimentGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {experiments.map((experiment) => (
        <a
          key={experiment.name}
          href={experiment.href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col rounded-[12px] border border-border bg-surface p-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.18)]"
        >
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[15px] text-foreground">{experiment.name}</p>
            <span className="text-[12px] text-foreground/30 transition-colors group-hover:text-foreground">↗</span>
          </div>
          <p className="mt-1.5 flex-1 text-[13px] leading-5 text-foreground/55">{experiment.description}</p>
          <p className="mt-4 flex items-center gap-3 font-mono text-[11px] text-foreground/45">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: languageColors[experiment.language] }} />
              {experiment.language}
            </span>
            {experiment.stars ? <span>★ {experiment.stars}</span> : null}
          </p>
        </a>
      ))}
    </div>
  );
}
