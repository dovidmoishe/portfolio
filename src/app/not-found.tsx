import Link from "next/link";
import Header from "../../components/Compact/Header";
import Footer from "../../components/Compact/Footer";
import PageShell from "../../components/Compact/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <Header />
      <div className="mt-20 sm:mt-28">
        <p className="text-[11px] uppercase tracking-[0.14em] text-foreground/45">404</p>
        <h1 className="mt-4 font-serif text-[44px] leading-none text-foreground sm:text-[52px]">Nothing shipped here yet.</h1>
        <p className="mt-5 text-[13px] leading-[1.75] text-foreground/60">This page doesn&apos;t exist, but plenty of other things do.</p>
        <Link
          href="/"
          className="mt-7 inline-flex h-9 items-center rounded-full bg-foreground px-4 text-[12px] text-background transition-opacity hover:opacity-85"
        >
          ← Back home
        </Link>
      </div>
      <Footer />
    </PageShell>
  );
}
