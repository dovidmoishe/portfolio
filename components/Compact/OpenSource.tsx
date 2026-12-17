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
  const pullRequests = openSource
    .flatMap((repo) => repo.pullRequests.map((pr) => ({ ...pr, repo: repo.name, logo: repo.logo })))
    .sort((a, b) => (a.state === b.state ? 0 : a.state === "merged" ? -1 : 1));
  const shown = pullRequests.slice(0, 4);
  const hidden = pullRequests.length - shown.length;
  return (
    <ul className="-mx-2 flex flex-col">
      {shown.map((pr) => (
        <li key={`${pr.repo}-${pr.number}`}>
          <a href={pr.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-[10px] px-2 py-2.5 transition-colors hover:bg-foreground/[0.04]">
            <Image src={pr.logo} alt={pr.repo} width={44} height={44} className="h-[22px] w-[22px] shrink-0 rounded-[6px]" />
            <span className="min-w-0 flex-1 truncate text-[14px] text-foreground/75 group-hover:text-foreground">{pr.title}</span>
            <span
              className={`shrink-0 font-mono text-[11px] ${pr.state === "merged" ? "text-violet-600 dark:text-violet-400" : "text-foreground/35"}`}
            >
              {pr.state === "merged" ? "merged" : "in review"}
            </span>
          </a>
        </li>
      ))}
      {hidden > 0 && (
        <li>
          <a
            href="https://github.com/search?q=is%3Apr+author%3Adovidmoishe+org%3ACapSoftware+org%3Asolana-foundation&type=pullrequests&s=created&o=desc"
            target="_blank"
            rel="noreferrer"
            className="block px-2 pt-2 text-[13px] text-foreground/40 transition-colors hover:text-foreground"
          >
            +{hidden} more ↗
          </a>
        </li>
      )}
    </ul>
  );
}

export function ExperimentGrid() {
  return (
    <ul className="-mx-2 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-4">
      {experiments.map((experiment) => (
        <li key={experiment.name}>
          <a
            href={experiment.href}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col rounded-[10px] px-2 py-2.5 transition-colors hover:bg-foreground/[0.04]"
          >
            <span className="flex items-center gap-2 text-[14px] text-foreground">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: languageColors[experiment.language] }} aria-hidden="true" />
              {experiment.name}
              {experiment.stars ? <span className="font-mono text-[11px] text-foreground/40">★ {experiment.stars}</span> : null}
            </span>
            <span className="mt-0.5 truncate pl-4 text-[13px] text-foreground/45">{experiment.description}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
