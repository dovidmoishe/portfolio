import type { ReactNode } from "react";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative mx-auto min-h-screen w-full max-w-[640px] px-6 pt-10 font-mono sm:px-8 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden border-l border-dashed border-border sm:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden border-r border-dashed border-border sm:block" />
      {children}
    </main>
  );
}
