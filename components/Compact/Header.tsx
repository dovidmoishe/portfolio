"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "@/lib/seo";
import ThemeToggle from "../Home/NavBar/ThemeToggle";

const sections = [
  ["building", "Projects", "What I’m building"],
  ["experience", "Experience", "Where I’ve worked"],
  ["source", "Open source", "Code and tools"],
  ["experiments", "Experiments", "Small side projects"],
];

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <p className="mt-5 font-mono text-xs text-foreground/60">{time} in Lokoja</p>;
}

export default function Header() {
  const path = usePathname();
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    if (!copyStatus) return;
    const timer = setTimeout(() => setCopyStatus(""), 2000);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Copied!");
    } catch {
      setCopyStatus("Select the email to copy");
    }
  }

  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  useEffect(() => {
    if (path !== "/") return;
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      const current = targets.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * 0.3).at(-1);
      setActive(current?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  const current = path === "/" ? active : path.startsWith("/projects/") ? "building" : "";
  return (
    <header
      className="sticky top-0 z-30 self-start bg-background/95 px-6 backdrop-blur-md sm:px-8 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto lg:bg-transparent lg:px-0 lg:py-10 lg:backdrop-blur-none"
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      ref={header}
    >
      <div className="flex h-17 shrink-0 items-center justify-between lg:h-10">
        <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-3">
          <Image src="/dave.jpg" alt="" width={80} height={80} priority className="size-9 rounded-full object-cover transition-transform group-hover:-rotate-6" />
          <span className="text-xl font-semibold tracking-tight">Dave Baiye</span>
        </Link>
        <button ref={button} type="button" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 items-center gap-2 text-sm lg:hidden">
          {open ? "Close" : "Menu"}
          <span aria-hidden="true" className="text-xl">{open ? "×" : "+"}</span>
        </button>
      </div>
      <div id="navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] flex-col overflow-y-auto border-b border-border bg-background px-6 pb-6 sm:px-8 lg:static lg:flex lg:max-h-none lg:flex-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}>
        <nav aria-label="Portfolio" onClick={() => setOpen(false)} className="flex flex-col items-start py-4 text-[17px] text-foreground/60 lg:mt-[clamp(1rem,7vh,4rem)]">
          {sections.map(([id, label, hint]) => (
            <a key={id} href={`/#${id}`} aria-current={current === id ? "location" : undefined} className="group relative flex items-center gap-3 py-2.5 transition-colors hover:text-foreground aria-current:text-foreground">
              {label}
              <span aria-hidden="true" className="size-1.5 scale-0 rounded-full bg-current transition-transform group-hover:scale-75 group-aria-current:scale-100" />
              <span aria-hidden="true" className="pointer-events-none absolute left-0 top-[85%] z-10 hidden translate-y-1 whitespace-nowrap rounded-full bg-foreground px-3 py-1 text-xs text-background opacity-0 shadow-sm transition-all group-hover:translate-x-6 group-hover:translate-y-0 group-hover:opacity-100 lg:block">{hint}</span>
            </a>
          ))}
          <a href="/resume" aria-current={path === "/resume" ? "page" : undefined} className="py-2.5 hover:text-foreground aria-current:text-foreground">Resume</a>
        </nav>
        <div className="mt-auto pt-6 text-sm">
          <div className="flex items-center justify-between">
            <a href={`mailto:${profile.email}`} className="underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">{profile.email}</a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"
              className="relative grid size-9 cursor-pointer place-items-center rounded-full text-foreground/60 transition-colors hover:bg-surface-muted hover:text-foreground">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="7" y="7" width="10" height="11" rx="2" />
                <path d="M4 13a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2" />
              </svg>
              <span role="status" className="absolute bottom-full right-0 whitespace-nowrap rounded-full bg-foreground px-3 py-1 text-xs text-background empty:hidden">{copyStatus}</span>
            </button>
            <ThemeToggle />
          </div>
          <div className="mt-3 flex gap-4 text-foreground/60">
            <a href="https://github.com/dovidmoishe" className="hover:text-foreground">GitHub ↗</a>
            <a href="https://x.com/itsdavetech" className="hover:text-foreground">@itsdavetech ↗</a>
          </div>
          <LocalTime />
        </div>
      </div>
    </header>
  );
}
