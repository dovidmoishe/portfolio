"use client";

import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import PhoneFrame from "../PhoneFrame";

const phones = [
  { src: "/projects/logos-tour/scripture.webp", alt: "Logos showing a Psalm in its Scripture reader", label: "Logos", rest: { x: -118, y: 26, rotate: -9 }, open: { x: -168, y: 18, rotate: -13 } },
  { src: "/projects/raz-tour/diff.webp", alt: "raz showing a code diff on a phone", label: "raz · diff", rest: { x: 118, y: 26, rotate: 9 }, open: { x: 168, y: 18, rotate: 13 } },
  { src: "/projects/raz-tour/claude.webp", alt: "raz showing Claude finishing a coding task", label: "raz", rest: { x: 0, y: 0, rotate: 0 }, open: { x: 0, y: -14, rotate: 0 } },
];

export default function PhoneStack() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 18 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function reset() {
    setOpen(false);
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <a
      href="#building"
      aria-label="See what I'm building now: raz and Logos"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onFocus={() => setOpen(true)}
      onBlur={reset}
      className="group relative mx-auto block h-[430px] w-full max-w-[460px] [perspective:1200px] focus-visible:outline-none sm:h-[480px]"
    >
      <motion.div style={reduceMotion ? undefined : { rotateX, rotateY }} className="absolute inset-0 [transform-style:preserve-3d]">
        <div aria-hidden="true" className="absolute inset-x-[18%] bottom-6 h-20 rounded-full bg-foreground/10 blur-3xl" />
        {phones.map((phone, index) => (
          <motion.div
            key={phone.src}
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, ...(open ? phone.open : phone.rest) }}
            transition={{ type: "spring", stiffness: 170, damping: 20, delay: open ? 0 : index * 0.06 }}
            className="absolute left-1/2 top-2 -ml-[84px] w-[168px] sm:-ml-[95px] sm:w-[190px]"
          >
            <PhoneFrame src={phone.src} alt={phone.alt} sizes="190px" priority={index === 2} />
            <span className={`mt-3 block text-center font-mono text-[11px] text-foreground/55 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>
              {phone.label}
            </span>
          </motion.div>
        ))}
      </motion.div>
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-[11px] text-foreground/60 backdrop-blur transition-colors group-hover:text-foreground group-focus-visible:ring-2 group-focus-visible:ring-ring">
        building now ↓
      </span>
    </a>
  );
}
