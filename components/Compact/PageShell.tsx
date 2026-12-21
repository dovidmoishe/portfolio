import type { ReactNode } from "react";
import Header from "./Header";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-[760px] lg:grid lg:max-w-[1140px] lg:grid-cols-[240px_minmax(0,700px)] lg:justify-between lg:px-12">
      <Header />
      <main id="main" className="min-w-0 px-6 font-mono sm:px-8 lg:px-0 lg:pt-16">
        {children}
      </main>
    </div>
  );
}
