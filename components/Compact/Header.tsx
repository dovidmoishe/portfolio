"use client";

import Image from "next/image";
import ThemeToggle from "../Home/NavBar/ThemeToggle";

const links = [
  { label: "Home", href: "/" },
  { label: "Resume", href: "/resume" },
  { label: "Book a call", href: "https://cal.com/itsdavetech/30min" },
];

export default function Header() {
  return (
    <header className="flex items-start justify-between gap-4">
      <div>
        <h1 className="flex items-center gap-2.5 text-[20px] leading-none text-foreground">
          <Image src="/dave.jpg" alt="" width={56} height={56} className="h-7 w-7 rounded-[8px] object-cover" priority />
          <span>
            Dave Baiye <span className="text-foreground/40">aka</span>{" "}
            <span className="font-serif text-[23px] italic">itsdavetech</span>
          </span>
        </h1>
        <nav className="mt-4 flex gap-4 text-[14px]">
          {links.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className={index === 0 ? "text-foreground underline underline-offset-4" : "text-foreground/50 transition-colors hover:text-foreground"}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <ThemeToggle />
    </header>
  );
}
