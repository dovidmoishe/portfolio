import AsciiField from "./AsciiField";

const socials = [
  { label: "X", href: "https://x.com/itsdavetech" },
  { label: "GitHub", href: "https://github.com/dovidmoishe" },
  { label: "TikTok", href: "https://tiktok.com/@itsdave.solana" },
  { label: "Instagram", href: "https://instagram.com/itsdavetech_" },
];

export default function Footer() {
  return (
    <footer className="flex flex-col items-center pb-16 pt-20 text-center">
      <div className="w-full">
        <AsciiField />
      </div>
      <nav className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] text-foreground/50">
        {socials.map((social) => (
          <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            {social.label}
          </a>
        ))}
      </nav>
      <p className="mt-6 text-[11px] text-foreground/40">
        Building something?{" "}
        <a href="https://cal.com/itsdavetech/30min" target="_blank" rel="noreferrer" className="text-foreground/70 underline decoration-dotted underline-offset-4 hover:text-foreground">
          Book a call
        </a>{" "}
        or{" "}
        <a href="/dave-cv.pdf" download="Dave-Baiye-CV.pdf" className="text-foreground/70 underline decoration-dotted underline-offset-4 hover:text-foreground">
          grab my CV
        </a>
        .
      </p>
    </footer>
  );
}
