"use client";

import { useEffect, useRef } from "react";

const ramp = " .·:-=+*#%@";
const rows = 22;

function frame(cols: number, t: number, pointer: { x: number; y: number; on: boolean }) {
  let out = "";
  for (let y = 0; y < rows; y++) {
    const depth = y / (rows - 1);
    for (let x = 0; x < cols; x++) {
      let v =
        Math.sin(x * 0.11 + t * 0.9) +
        Math.sin(y * 0.42 - t * 0.7 + x * 0.03) +
        Math.sin((x - y * 2) * 0.06 + t * 0.4);
      v = (v + 3) / 6;
      if (pointer.on) {
        const dx = (x - pointer.x) * 0.5;
        const dy = y - pointer.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        v += Math.exp(-d / 6) * (0.6 + 0.4 * Math.sin(d * 0.9 - t * 5));
      }
      const horizon = Math.pow(depth, 1.6);
      const level = Math.min(ramp.length - 1, Math.max(0, Math.floor(v * horizon * ramp.length * 1.15)));
      out += ramp[level];
    }
    out += "\n";
  }
  return out;
}

export default function AsciiField() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, on: false };
    let cols = 80;
    let charWidth = 6.6;
    let lineHeight = 13;
    let raf = 0;
    let visible = false;
    let last = 0;

    const measure = () => {
      const probe = document.createElement("span");
      probe.textContent = "M".repeat(20);
      pre.appendChild(probe);
      charWidth = probe.getBoundingClientRect().width / 20;
      probe.remove();
      lineHeight = parseFloat(getComputedStyle(pre).lineHeight) || 13;
      cols = Math.max(20, Math.floor(pre.clientWidth / charWidth));
    };

    const draw = (time: number) => {
      pre.textContent = frame(cols, time / 1000, pointer);
    };

    const loop = (time: number) => {
      if (time - last > 33) {
        draw(time);
        last = time;
      }
      if (visible) raf = requestAnimationFrame(loop);
    };

    measure();
    draw(0);
    if (reduce) return;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    observer.observe(pre);

    const onMove = (event: PointerEvent) => {
      const rect = pre.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / charWidth;
      pointer.y = (event.clientY - rect.top) / lineHeight;
      pointer.on = true;
    };
    const onLeave = () => {
      pointer.on = false;
    };
    const onResize = () => measure();
    pre.addEventListener("pointermove", onMove);
    pre.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      pre.removeEventListener("pointermove", onMove);
      pre.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <pre
      ref={preRef}
      aria-hidden="true"
      className="w-full cursor-crosshair select-none overflow-hidden font-mono text-[11px] leading-[13px] text-foreground/45"
    />
  );
}
