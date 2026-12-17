"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import HugeiconsIcon from "@/components/HugeiconsIcon";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { sectionEntrance } from "../sectionEntrance";
import PhoneFrame from "../PhoneFrame";

const STEP_MS = 4200;

const products = [
  {
    slug: "raz",
    name: "raz",
    logo: "/projects/raz-logo.svg",
    tagline: "Coding agents in your pocket.",
    stack: "Rust · Axum · Expo · PostgreSQL",
    link: "https://tryraz.dev",
    steps: [
      { src: "/projects/raz-tour/agents.webp", title: "Every agent, one inbox", body: "Claude and Codex threads across projects, each running on a remote computer." },
      { src: "/projects/raz-tour/claude.webp", title: "Give it a task", body: "Describe the change and put your phone away. The agent keeps working." },
      { src: "/projects/raz-tour/diff.webp", title: "Review the diff", body: "Read every changed line on your phone before anything ships." },
      { src: "/projects/raz-tour/codex-pr.webp", title: "Open a pull request", body: "The agent opens the PR on GitHub. You stay the one who merges." },
    ],
  },
  {
    slug: "logos",
    name: "Logos",
    logo: "/projects/logos-logo.png",
    tagline: "Phone boundaries, Scripture and accountability.",
    stack: "SwiftUI · Next.js · NestJS · PostgreSQL",
    link: "https://withlogos.app",
    steps: [
      { src: "/projects/logos-tour/scripture.webp", title: "One verse at a time", body: "Read a few lines of Scripture in the time you'd usually spend scrolling." },
      { src: "/projects/logos-tour/check-in.webp", title: "A pause, not a lecture", body: "Take one breath and choose the next small thing before opening an app." },
      { src: "/projects/logos-tour/weekly-report.webp", title: "Check in with someone", body: "Share a weekly count of grouped blocks. Site names stay private." },
    ],
  },
];

export default function Building() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });
  const [productIndex, setProductIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const product = products[productIndex];
  const step = product.steps[stepIndex];
  const playing = inView && !paused && !reduceMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (stepIndex < product.steps.length - 1) {
        setStepIndex(stepIndex + 1);
      } else {
        setProductIndex((productIndex + 1) % products.length);
        setStepIndex(0);
      }
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, stepIndex, productIndex, product.steps.length]);

  function selectProduct(index: number) {
    setProductIndex(index);
    setStepIndex(0);
  }

  return (
    <motion.section
      id="building"
      ref={sectionRef}
      {...sectionEntrance}
      className="motion-reduce:transform-none! mx-auto mt-[60px] w-full max-w-5xl scroll-mt-24 px-6 md:mt-[80px] md:px-10 lg:mt-[100px]"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
        <div>
          <p className="text-[18px] font-medium leading-[28px] opacity-70 md:text-[20px] lg:text-[24px]">Right now</p>
          <h2 className="font-serif text-[24px] font-bold leading-[32px] md:text-[28px] md:leading-[36px] lg:text-[30px] lg:leading-[40px]">Building Now</h2>
        </div>
        <div role="tablist" aria-label="Products in progress" className="flex w-fit gap-1 rounded-full border border-border bg-surface p-1">
          {products.map((item, index) => (
            <button
              key={item.slug}
              role="tab"
              aria-selected={index === productIndex}
              onClick={() => selectProduct(index)}
              className="relative inline-flex min-h-9 items-center gap-2 rounded-full px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {index === productIndex && (
                <motion.span layoutId="building-tab" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <Image src={item.logo} alt="" width={18} height={18} className="relative rounded-[5px]" />
              <span className={`relative ${index === productIndex ? "text-background" : "text-foreground/70"}`}>{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="mt-8 grid items-center gap-8 overflow-hidden rounded-[22px] border border-border bg-surface p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:p-10"
        onPointerEnter={(event) => event.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="relative mx-auto w-[220px] sm:w-[250px]">
          <div aria-hidden="true" className="absolute inset-x-4 bottom-0 h-16 rounded-full bg-foreground/10 blur-2xl" />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={step.src}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <PhoneFrame src={step.src} alt={`${product.name}: ${step.title}`} sizes="250px" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <p className="font-serif text-3xl tracking-tight md:text-4xl">{product.tagline}</p>
          <p className="mt-2 font-mono text-[12px] text-foreground/50">{product.stack}</p>

          <ol className="mt-8 flex flex-col">
            {product.steps.map((item, index) => {
              const active = index === stepIndex;
              return (
                <li key={item.src}>
                  <button
                    onClick={() => setStepIndex(index)}
                    aria-current={active ? "step" : undefined}
                    className="group relative w-full border-t border-border py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="absolute inset-x-0 -top-px h-px overflow-hidden" aria-hidden="true">
                      {active && (
                        <motion.span
                          key={`${product.slug}-${index}-${playing}`}
                          className="block h-full origin-left bg-foreground"
                          initial={{ scaleX: playing ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: playing ? STEP_MS / 1000 : 0, ease: "linear" }}
                        />
                      )}
                    </span>
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-foreground/40">0{index + 1}</span>
                      <span className={`text-[16px] font-semibold transition-colors ${active ? "text-foreground" : "text-foreground/45 group-hover:text-foreground/75"}`}>{item.title}</span>
                    </span>
                    <motion.span
                      initial={false}
                      animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="block overflow-hidden pl-[34px]"
                    >
                      <span className="block pt-1.5 text-[14px] leading-6 text-foreground/60">{item.body}</span>
                    </motion.span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <Link href={product.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4">
              Visit {product.name} <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden="true" />
            </Link>
            <Link href={`/projects/${product.slug}`} className="inline-flex min-h-11 items-center text-foreground/60 hover:text-foreground">
              Case study
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
