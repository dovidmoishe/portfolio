"use client";

import Image from "next/image";
import ThemeToggle from "../Home/NavBar/ThemeToggle";

const links = [
  { label: "Resume", href: "/resume" },
  { label: "GitHub", href: "https://github.com/dovidmoishe" },
  { label: "@itsdavetech", href: "https://x.com/itsdavetech" },
];

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Image src="/dave.jpg" alt="" width={72} height={72} className="h-9 w-9 rounded-full object-cover" priority />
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
