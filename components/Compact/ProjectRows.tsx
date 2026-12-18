"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/features/projects/types";
import { Logo } from "./primitives";

export default function ProjectRows({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul className="flex flex-col">
      {projects.map((project) => {
        const expanded = open === project.slug;
        const panelId = `project-${project.slug}`;
        return (
          <li key={project.slug} className="border-b border-dashed border-border last:border-b-0">
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : project.slug)}
              className="group flex w-full items-center gap-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {project.logoSrc && <Logo src={project.logoSrc} size={22} scale={project.logoScale} className="rounded-[6px]" />}
              <span className="min-w-0 flex-1 truncate text-[13px]">
                <span className="text-foreground">{project.name}</span>
                <span className="mx-2 text-foreground/25">·</span>
                <span className="text-foreground/45 transition-colors group-hover:text-foreground/70">{project.shortDescription ?? project.description}</span>
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className={`h-3.5 w-3.5 shrink-0 text-foreground/35 transition-transform duration-300 group-hover:text-foreground/70 ${expanded ? "rotate-180" : ""}`}
              >
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-4 pl-[34px] pt-0">
                    <p className="text-[12px] leading-6 text-foreground/60">{project.fullDescription}</p>
                    <p className="mt-3 font-mono text-[11px] text-foreground/45">
                      {project.year} · {project.technologies.map((technology) => technology.name).join(" · ")}
                    </p>
                    <div className="mt-3 flex gap-4 text-[13px]">
                      <a href={project.link} target="_blank" rel="noreferrer" className="text-foreground underline decoration-foreground/25 decoration-dotted underline-offset-4 hover:decoration-foreground">
                        Visit ↗
                      </a>
                      <Link href={`/projects/${project.slug}`} className="text-foreground/55 hover:text-foreground">
                        Case study
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
