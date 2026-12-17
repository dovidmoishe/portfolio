"use client";

import React from "react";
import { motion } from "framer-motion";
import HugeiconsIcon from "@/components/HugeiconsIcon";
import {
  ArrowDown01Icon,
  Calendar01Icon,
  Download04Icon,
} from "@hugeicons/core-free-icons";
import { getHeroViewModel } from "@/features/hero/store";
import PhoneStack from "./PhoneStack";
import NowStrip from "./NowStrip";

function Hero() {
  const heroData = getHeroViewModel();

  return (
    <div
      id="hero"
      className="overflow-x-hidden pt-24 md:pt-28 lg:pt-32"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
        <div className="flex w-full max-w-3xl flex-col items-start">

          <h1
            className="font-serif max-w-4xl text-left text-6xl font-normal leading-none tracking-tight text-foreground md:text-8xl"
          >
            Hey, I&apos;m {heroData.profile.name}.
          </h1>

          <p
            className="mt-6 max-w-xl text-left text-lg leading-7 text-foreground/68 md:text-xl md:leading-8"
          >
            {heroData.profile.tagline}
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-80"
            >
              View selected work
              <HugeiconsIcon icon={ArrowDown01Icon} size={15} aria-hidden="true" />
            </a>
            <motion.a
              href="https://cal.com/itsdavetech/30min"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-[15px] font-medium text-foreground/78 transition-colors duration-200 hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <HugeiconsIcon icon={Calendar01Icon} size={13} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              Book a call
            </motion.a>

            <motion.a
              href="/dave-cv.pdf"
              download="Dave-Baiye-CV.pdf"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-[15px] font-medium text-foreground/78 transition-colors duration-200 hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <HugeiconsIcon icon={Download04Icon} size={13} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
              Resume
            </motion.a>
          </div>
        </div>
        <PhoneStack />
        </div>
        <NowStrip />
      </div>
    </div>
  );
}

export default Hero;
