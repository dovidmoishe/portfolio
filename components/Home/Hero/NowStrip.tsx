"use client";

import { useEffect, useState } from "react";
import Listening from "../About/Listening";

const nowItems = [
  { label: "Building", value: "raz", href: "#building" },
  { label: "Piloting", value: "Logos", href: "#building" },
  { label: "CTO at", value: "Oren", href: "https://oren.finance" },
];

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <span className="tabular-nums">
      {time ?? "--:--"} <span className="text-foreground/45">in Nigeria</span>
    </span>
  );
}

export default function NowStrip({ stacked = false }: { stacked?: boolean }) {
  return (
    <div className={stacked ? "flex flex-col gap-3" : "flex flex-col gap-4 border-t border-border pt-5 md:flex-row md:items-center md:justify-between"}>
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-foreground/70">
        <li className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <LocalTime />
        </li>
        {nowItems.map((item) => (
          <li key={item.value}>
            <a
              href={item.href}
              {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="text-foreground/45">{item.label}</span> {item.value}
            </a>
          </li>
        ))}
      </ul>
      <Listening compact />
    </div>
  );
}
