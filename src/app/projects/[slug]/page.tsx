import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectsViewModel,
} from "@/features/projects/store";
import {
  absoluteUrl,
  getCanonicalPath,
  getProjectKeywords,
  profile,
  siteUrl,
} from "@/lib/seo";
import Header from "../../../../components/Compact/Header";
import Footer from "../../../../components/Compact/Footer";
import PageShell from "../../../../components/Compact/PageShell";
import Reveal from "../../../../components/Compact/Reveal";
import PhoneFrame from "../../../../components/Home/PhoneFrame";
import { Logo, Section } from "../../../../components/Compact/primitives";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getProjectsViewModel().projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found | David Baiye",
    };
  }

  return {
    title: `${project.name} Case Study`,
    description: `${project.description}. Built by David Baiye, a fullstack software engineer focused on AI, mobile, fintech, Solana, Web3, and scalable product systems.`,
    keywords: getProjectKeywords(project),
    alternates: {
      canonical: getCanonicalPath(`/projects/${project.slug}`),
    },
    openGraph: {
      type: "article",
      url: absoluteUrl(`/projects/${project.slug}`),
      siteName: "David Baiye Portfolio",
      title: `${project.name} Case Study | David Baiye`,
      description: project.fullDescription,
      images: [
        {
          url: absoluteUrl(project.previewImage),
          width: 1200,
          height: 630,
          alt: `${project.name} project preview by David Baiye.`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} Case Study | David Baiye`,
      description: project.description,
      images: [absoluteUrl(project.previewImage)],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previousProject, nextProject } = getAdjacentProjects(project.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: `${project.name} case study by ${profile.fullName}`,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: absoluteUrl(project.previewImage),
    description: project.fullDescription,
    dateCreated: project.year,
    creator: {
      "@type": "Person",
      name: profile.fullName,
      url: siteUrl,
      jobTitle: profile.role,
    },
    about: project.type,
    keywords: getProjectKeywords(project).join(", "),
    programmingLanguage: project.technologies.map(
      (technology) => technology.name
    ),
  };

  const meta = [
    ...(project.role ? [{ label: "Role", value: project.role }] : []),
    { label: "Year", value: project.year },
    { label: "Type", value: project.type },
    { label: "Client", value: project.client },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageShell>
        <Reveal>
          <Header />
        </Reveal>

        <Reveal delay={0.08} className="mt-14 sm:mt-20">
          <Link href="/" className="text-[12px] text-foreground/45 transition-colors hover:text-foreground">
            ← Home
          </Link>
          <div className="mt-6 flex items-center gap-4">
            {project.logoSrc && <Logo src={project.logoSrc} size={44} scale={project.logoScale} className="rounded-[11px]" />}
            <h1 className="font-serif text-[44px] leading-none tracking-[-0.01em] text-foreground sm:text-[52px]">{project.name}</h1>
          </div>
          <p className="mt-5 max-w-[480px] text-[13px] leading-[1.75] text-foreground/60">{project.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-foreground px-4 text-[12px] text-background transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Visit {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-12">
          <div className="overflow-hidden rounded-[12px] border border-border bg-surface p-1.5">
            <Image
              src={project.previewImage}
              alt={`${project.name} preview`}
              width={1920}
              height={1080}
              sizes="(min-width: 640px) 580px, 92vw"
              className={`aspect-[16/10] w-full rounded-[8px] ${
                project.previewFit === "contain" ? "bg-surface-muted object-contain" : "object-cover object-top"
              }`}
              priority
            />
          </div>
          {project.numbers && (
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {project.numbers.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="text-[22px] leading-none tracking-tight text-foreground tabular-nums">{item.value}</dd>
                  <dd className="mt-1.5 text-[11px] text-foreground/45">{item.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>

        <Section label="Overview">
          <p className="text-[13px] leading-[1.85] text-foreground/70">{project.fullDescription}</p>
        </Section>

        {project.highlights && (
          <Section label="What I built">
            <ol className="flex flex-col">
              {project.highlights.map((item, index) => (
                <li key={item.title} className="flex gap-4 border-b border-dashed border-border py-4 last:border-b-0">
                  <span className="w-5 shrink-0 pt-px text-[11px] text-foreground/35 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[13px] text-foreground">{item.title}</h3>
                    <p className="mt-1 text-[12px] leading-[1.8] text-foreground/55">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {project.screens && (
          <Section label="Screens">
            <div className="flex h-[300px] items-start justify-center gap-3 overflow-hidden rounded-[12px] border border-border bg-surface px-4 pt-8 sm:h-[380px] sm:gap-5 sm:px-8">
              {project.screens.map((src, index) => (
                <PhoneFrame
                  key={src}
                  src={src}
                  alt={`${project.name} screen ${index + 1}`}
                  sizes="180px"
                  className={`w-[30%] max-w-[170px] ${index === 1 ? "" : "mt-10"}`}
                />
              ))}
            </div>
          </Section>
        )}

        <Section label="Details">
          <dl className="flex flex-col">
            {meta.map((item) => (
              <div key={item.label} className="flex gap-6 border-b border-dashed border-border py-3 last:border-b-0">
                <dt className="w-20 shrink-0 text-[11px] uppercase tracking-[0.1em] text-foreground/40">{item.label}</dt>
                <dd className="text-[12px] text-foreground/75">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section label="Stack">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology.name} className="rounded-full border border-dashed border-border px-3 py-1 text-[11px] text-foreground/65">
                {technology.name}
              </li>
            ))}
          </ul>
        </Section>

        <Section label="More work">
          <nav aria-label="Project navigation" className="flex flex-col">
            {[
              { project: previousProject, label: "Previous" },
              { project: nextProject, label: "Next" },
            ].map((item) => (
              <Link
                key={item.label}
                href={`/projects/${item.project.slug}`}
                className="group flex items-center gap-3 border-b border-dashed border-border py-3 last:border-b-0"
              >
                {item.project.logoSrc && <Logo src={item.project.logoSrc} size={22} scale={item.project.logoScale} className="rounded-[6px]" />}
                <span className="min-w-0 flex-1 truncate text-[13px]">
                  <span className="text-foreground">{item.project.name}</span>
                  <span className="mx-2 text-foreground/25">·</span>
                  <span className="text-foreground/45 transition-colors group-hover:text-foreground/70">{item.project.shortDescription ?? item.project.description}</span>
                </span>
                <span className="shrink-0 text-[11px] text-foreground/40 transition-colors group-hover:text-foreground">
                  {item.label === "Previous" ? "← prev" : "next →"}
                </span>
              </Link>
            ))}
          </nav>
        </Section>

        <Footer />
      </PageShell>
    </>
  );
}
