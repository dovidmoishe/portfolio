import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../../components/Compact/Header";
import Footer from "../../../components/Compact/Footer";
import PageShell from "../../../components/Compact/PageShell";
import Reveal from "../../../components/Compact/Reveal";
import { Section } from "../../../components/Compact/primitives";
import { Stack } from "../../../components/Compact/Lists";
import { resume, type ResumeEntry } from "@/features/resume/service";
import { getCanonicalPath, profile } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of David Baiye, a software engineer focused on mobile, full-stack and AI products.",
  alternates: {
    canonical: getCanonicalPath("/resume"),
  },
};

function EntryList({ entries }: { entries: ResumeEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map((entry) => {
        const external = entry.href?.startsWith("http");
        const name = entry.href ? (
          external ? (
            <a href={entry.href} target="_blank" rel="noreferrer" className="hover:underline hover:decoration-dotted hover:underline-offset-4">
              {entry.org}
            </a>
          ) : (
            <Link href={entry.href} className="hover:underline hover:decoration-dotted hover:underline-offset-4">
              {entry.org}
            </Link>
          )
        ) : (
          entry.org
        );
        return (
          <li key={entry.org} className="border-b border-dashed border-border py-4 last:border-b-0">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="min-w-0 text-[13px] text-foreground">
                {name}
                <span className="mx-2 text-foreground/25">·</span>
                <span className="text-foreground/50">{entry.title}</span>
              </h3>
              <span className="shrink-0 text-[11px] text-foreground/40">{entry.period}</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.8] text-foreground/60">{entry.body}</p>
          </li>
        );
      })}
    </ol>
  );
}

export default function ResumePage() {
  return (
    <PageShell>
      <Reveal>
        <Header />
      </Reveal>

      <Reveal delay={0.08} className="mt-14 sm:mt-20">
        <Link href="/" className="text-[12px] text-foreground/45 transition-colors hover:text-foreground">
          ← Home
        </Link>
        <h1 className="mt-6 font-serif text-[44px] leading-none tracking-[-0.01em] text-foreground sm:text-[52px]">David Baiye</h1>
        <p className="mt-3 text-[12px] uppercase tracking-[0.12em] text-foreground/45">{resume.headline}</p>
        <p className="mt-5 max-w-[500px] text-[13px] leading-[1.75] text-foreground/60">{resume.profile}</p>
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <a
            href="/dave-cv.pdf"
            download="Dave-Baiye-CV.pdf"
            className="inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-[12px] text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Download PDF <span aria-hidden="true">↓</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-9 items-center rounded-full border border-border bg-surface px-4 text-[12px] text-foreground transition-colors hover:bg-surface-muted"
          >
            Email me
          </a>
          <span className="px-2 text-[12px] text-foreground/45">Nigeria · open to remote</span>
        </div>
      </Reveal>

      <Section label="Experience">
        <EntryList entries={resume.experience} />
      </Section>

      <Section label="Selected projects">
        <EntryList entries={resume.projects} />
      </Section>

      <Section label="Open source">
        <ul className="flex flex-col">
          {resume.openSource.map((item) => (
            <li key={item.org} className="border-b border-dashed border-border py-4 last:border-b-0">
              <a href={item.href} target="_blank" rel="noreferrer" className="text-[13px] text-foreground hover:underline hover:decoration-dotted hover:underline-offset-4">
                {item.org} ↗
              </a>
              <p className="mt-1.5 text-[12px] leading-[1.8] text-foreground/60">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Skills">
        <Stack />
      </Section>

      <Section label="Education">
        <div className="flex items-baseline justify-between gap-4 py-1">
          <p className="text-[13px] text-foreground">
            {resume.education.school}
            <span className="mx-2 text-foreground/25">·</span>
            <span className="text-foreground/50">{resume.education.degree}</span>
          </p>
          <span className="shrink-0 text-[11px] text-foreground/40">{resume.education.detail}</span>
        </div>
      </Section>

      <Footer />
    </PageShell>
  );
}
