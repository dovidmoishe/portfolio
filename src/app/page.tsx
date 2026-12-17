import Header from "../../components/Compact/Header";
import BuildingCards from "../../components/Compact/BuildingCards";
import ProjectRows from "../../components/Compact/ProjectRows";
import Footer from "../../components/Compact/Footer";
import NowStrip from "../../components/Home/Hero/NowStrip";
import { Stack, Stats, WorkRows } from "../../components/Compact/Lists";
import Hero from "../../components/Compact/Hero";
import { ContributionGraph, ExperimentGrid, OpenSourceRepos } from "../../components/Compact/OpenSource";
import { getContributionCalendar } from "@/features/opensource/contributions";
import { InlineLink, MonoAside, Section } from "../../components/Compact/primitives";
import { getWorkViewModel } from "@/features/work/store";
import { absoluteUrl, expertise, profile, siteUrl } from "@/lib/seo";
import { getProjectsViewModel } from "@/features/projects/store";

export default async function Home() {
  const { projects } = getProjectsViewModel();
  const { works } = getWorkViewModel();
  const shipped = ["nectarfi", "jurix", "edulearn", "steadyxchange", "isitsafe"]
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);
  const calendar = await getContributionCalendar();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.fullName,
        alternateName: profile.displayName,
        jobTitle: profile.role,
        url: siteUrl,
        image: absoluteUrl(profile.image),
        email: profile.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lokoja",
          addressCountry: "NG",
        },
        sameAs: profile.sameAs,
        knowsAbout: expertise,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#services`,
        name: `${profile.fullName} Software Engineering`,
        url: siteUrl,
        image: absoluteUrl(profile.image),
        areaServed: ["Nigeria", "United States", "United Kingdom", "Worldwide"],
        founder: {
          "@id": `${siteUrl}/#person`,
        },
        serviceType: [
          "Fullstack software development",
          "React Native mobile app development",
          "Next.js web development",
          "Solana and Web3 engineering",
          "AI product engineering",
          "Fintech product engineering",
          "Startup MVP development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "David Baiye Portfolio",
        url: siteUrl,
        description:
          "Portfolio and case studies for David Baiye, a fullstack software engineer focused on web, mobile, AI, fintech, and Solana products.",
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
      },
      ...projects.map((project) => ({
        "@type": "CreativeWork",
        name: project.name,
        url: absoluteUrl(`/projects/${project.slug}`),
        description: project.fullDescription,
        creator: {
          "@id": `${siteUrl}/#person`,
        },
        keywords: project.technologies
          .map((technology) => technology.name)
          .join(", "),
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full max-w-[640px] px-5 pt-12 sm:pt-16">
        <Header />
        <Hero />

        <div className="mt-10 space-y-4 text-[15px] leading-[1.7] text-foreground/70">
          <p>
            I&apos;m co-founder and CTO at{" "}
            <InlineLink href="https://oren.finance" logo="/projects/oren-logo.png">Oren</InlineLink> and I ship payments and wallets in React Native at{" "}
            <InlineLink href="https://nectarfi.finance" logo="/nectarfi.png">NectarFi</InlineLink>. On the side I&apos;m building{" "}
            <InlineLink href="https://tryraz.dev" logo="/projects/raz-logo.svg">raz</InlineLink> and{" "}
            <InlineLink href="https://withlogos.app" logo="/projects/logos-logo.png">Logos</InlineLink>, and I founded{" "}
            <InlineLink href="https://edulearn.fun" logo="/edulear.jpg">EduLearn</InlineLink>, where 3,000+ people learn with AI tutors.
          </p>
        </div>

        <div className="mt-8">
          <NowStrip stacked />
        </div>

        <div className="mt-10">
          <Stats contributions={calendar?.total ?? null} />
        </div>

        <Section id="building" label="Building now">
          <BuildingCards />
        </Section>

        <Section label="Things I've shipped">
          <ProjectRows projects={shipped} />
        </Section>

        <Section label="Work" aside={<MonoAside href="/resume">Resume</MonoAside>}>
          <WorkRows works={works} />
        </Section>

        <Section label="Open source" aside={<MonoAside href="https://github.com/dovidmoishe">GitHub</MonoAside>}>
          <div className="flex flex-col gap-4">
            {calendar && <ContributionGraph calendar={calendar} />}
            <OpenSourceRepos />
          </div>
        </Section>

        <Section label="Experiments" aside={<MonoAside href="https://github.com/dovidmoishe?tab=repositories">All repos</MonoAside>}>
          <ExperimentGrid />
        </Section>

        <Section label="Stack">
          <Stack />
        </Section>

        <Footer />
      </main>
    </>
  );
}
