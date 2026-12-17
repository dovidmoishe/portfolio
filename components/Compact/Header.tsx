"use client";

import Image from "next/image";
import ThemeToggle from "../Home/NavBar/ThemeToggle";

const links = [
  { label: "Resume", href: "/resume" },
  { label: "GitHub", href: "https://github.com/dovidmoishe" },
  { label: "@itsdavetech", href: "https://x.com/itsdavetech" },
];

function Badge() {
  return (
    <span className="group relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite] fill-emerald-500/80 transition-[fill] group-hover:fill-emerald-500 motion-reduce:animate-none"
      >
        <path d="M50 2 C56 2 58 10 63 12 C68 14 75 9 80 13 C85 17 82 25 85 30 C88 35 97 36 98 42 C99 48 92 52 92 58 C92 64 98 69 95 75 C92 81 84 79 79 83 C74 87 74 96 68 98 C62 100 57 93 51 93 C45 93 40 100 34 98 C28 96 28 87 23 84 C18 81 10 82 7 76 C4 70 10 65 10 59 C10 53 2 49 3 43 C4 37 13 36 16 31 C19 26 16 18 21 14 C26 10 33 15 38 13 C43 11 44 2 50 2 Z" />
      </svg>
      <Image src="/dave.jpg" alt="" width={72} height={72} className="relative h-9 w-9 rounded-full object-cover ring-2 ring-background" priority />
    </span>
  );
}

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Badge />
        <div>
          <h1 className="text-[14px] leading-5 text-foreground">Dave Baiye</h1>
          <nav className="flex flex-wrap items-center gap-x-2 text-[12px] leading-5 text-foreground/50">
            {links.map((link, index) => (
              <span key={link.label} className="flex items-center gap-2">
                {index > 0 && <span className="text-foreground/25">·</span>}
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </div>
      <ThemeToggle />
    </header>
  );
}
