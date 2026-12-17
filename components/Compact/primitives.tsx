import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

export function Section({ id, label, aside, children }: { id?: string; label: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 pt-14">
      <Reveal>
        <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-dashed border-border pb-2.5">
          <h2 className="text-[11px] uppercase tracking-[0.14em] text-foreground/45">{label}</h2>
          {aside}
        </div>
        {children}
      </Reveal>
    </section>
  );
}

export function Dots() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full opacity-30 [background-image:radial-gradient(circle,var(--foreground)_0.75px,transparent_1px)] [background-size:6px_1px]"
    />
  );
}

export function Logo({ src, size = 20, scale, className = "" }: { src: string; size?: number; scale?: number; className?: string }) {
  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-[6px] bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_0_0_1px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] ${className}`}
      style={{ width: size, height: size }}
    >
      <Image src={src} alt="" width={size * 2} height={size * 2} className="h-full w-full object-cover" style={scale ? { transform: `scale(${scale})` } : undefined} />
    </span>
  );
}

export function InlineLink({ href, logo, children, scale }: { href: string; logo?: string; children: ReactNode; scale?: number }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="inline-flex items-baseline gap-1.5 whitespace-nowrap text-foreground underline decoration-foreground/25 decoration-dotted underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {logo && <Logo src={logo} size={15} scale={scale} className="translate-y-[2px] rounded-[4px]" />}
      {children}
    </a>
  );
}

export function MonoAside({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-[11px] text-foreground/45 transition-colors hover:text-foreground">
      {children} ↗
    </a>
  );
}
