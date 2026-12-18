import Header from "../../components/Compact/Header";
import BuildingCards from "../../components/Compact/BuildingCards";
import ProjectRows from "../../components/Compact/ProjectRows";
import Footer from "../../components/Compact/Footer";
import Reveal from "../../components/Compact/Reveal";
import { Stack, Stats, WorkRows } from "../../components/Compact/Lists";
import Hero from "../../components/Compact/Hero";
import { ContributionGraph, ExperimentGrid, OpenSourceRepos, OwnTools } from "../../components/Compact/OpenSource";
import { getContributionCalendar } from "@/features/opensource/contributions";
import { MonoAside, Section } from "../../components/Compact/primitives";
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
      <main className="relative mx-auto min-h-screen w-full max-w-[640px] px-6 pt-10 font-mono sm:px-8 sm:pt-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden border-l border-dashed border-border sm:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden border-r border-dashed border-border sm:block" />
        <Reveal>
          <Header />
        </Reveal>
        <Reveal delay={0.08}>
          <Hero />
        </Reveal>

        <Reveal delay={0.16} className="mt-12">
          <Stats contributions={calendar?.total ?? null} />
        </Reveal>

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
          <div className="flex flex-col gap-5">
            {calendar && <ContributionGraph calendar={calendar} />}
            <OwnTools />
            <OpenSourceRepos />
          </div>
        </Section>

        <Section label="Stack">
          <Stack />
        </Section>

        <Section label="Experiments" aside={<MonoAside href="https://github.com/dovidmoishe?tab=repositories">All repos</MonoAside>}>
          <ExperimentGrid />
        </Section>

        <Footer />
      </main>
    </>
  );
}
