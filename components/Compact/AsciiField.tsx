"use client";

import { useEffect, useRef } from "react";

const words = "reactnative·swift·rust·solana·nextjs·nestjs·agents·mcp·expo·typescript·postgres·shipit·";
const glitch = "01{}<>/=;:*+";
const rows = 30;
const line = 10;

type Particle = { x: number; y: number; vx: number; vy: number; hx: number; hy: number; char: string };

function buildMask(cols: number, charWidth: number, lineHeight: number) {
  const width = Math.round(cols * charWidth);
  const height = Math.round(rows * lineHeight);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  let size = height * 1.15;
  ctx.font = `italic ${size}px "Instrument Serif", Georgia, serif`;
  const measured = ctx.measureText("Dave").width;
  if (measured > width * 0.9) {
    size *= (width * 0.9) / measured;
    ctx.font = `italic ${size}px "Instrument Serif", Georgia, serif`;
  }
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = size * 0.045;
  ctx.lineJoin = "round";
  ctx.fillText("Dave", width / 2, height * 0.56);
  ctx.strokeText("Dave", width / 2, height * 0.56);
  const data = ctx.getImageData(0, 0, width, height).data;
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = Math.floor((x + 0.5) * charWidth);
      const py = Math.floor((y + 0.5) * lineHeight);
      if (data[(py * width + px) * 4 + 3] > 110) cells.push({ x, y });
    }
  }
  return cells;
}

export default function AsciiField() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999, on: false };
    let particles: Particle[] = [];
    let cols = 80;
    let charWidth = 6.6;
    let lineHeight = line;
    let raf = 0;
    let visible = false;
    let cancelled = false;

    const measure = () => {
      const probe = document.createElement("span");
      probe.textContent = "M".repeat(20);
      pre.appendChild(probe);
      charWidth = probe.getBoundingClientRect().width / 20;
      probe.remove();
      lineHeight = parseFloat(getComputedStyle(pre).lineHeight) || line;
      cols = Math.max(30, Math.floor(pre.clientWidth / charWidth));
    };

    const build = (scatter: boolean) => {
      measure();
      particles = buildMask(cols, charWidth, lineHeight).map((cell, index) => ({
        x: scatter ? Math.random() * cols : cell.x,
        y: scatter ? rows + Math.random() * rows : cell.y,
        vx: 0,
        vy: 0,
        hx: cell.x,
        hy: cell.y,
        char: words[index % words.length],
      }));
    };

    const draw = () => {
      const grid: string[] = new Array(cols * rows).fill(" ");
      for (const p of particles) {
        const x = Math.round(p.x);
        const y = Math.round(p.y);
        if (x < 0 || x >= cols || y < 0 || y >= rows) continue;
        const moving = Math.abs(p.vx) + Math.abs(p.vy) > 0.6;
        grid[y * cols + x] = moving ? glitch[(x * 7 + y * 3) % glitch.length] : p.char;
      }
      let out = "";
      for (let y = 0; y < rows; y++) out += grid.slice(y * cols, (y + 1) * cols).join("") + "\n";
      pre.textContent = out;
    };

    const step = () => {
      for (const p of particles) {
        p.vx += (p.hx - p.x) * 0.06;
        p.vy += (p.hy - p.y) * 0.06;
        if (pointer.on) {
          const dx = (p.x - pointer.x) * 0.5;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 45) {
            const force = (45 - d2) / 45;
            const d = Math.sqrt(d2) || 1;
            p.vx += (dx / d) * force * 2.4;
            p.vy += (dy / d) * force * 1.2;
          }
        }
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;
      }
    };

    const loop = () => {
      step();
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    document.fonts.load('italic 100px "Instrument Serif"').finally(() => {
      if (cancelled) return;
      build(!reduce);
      draw();
      if (reduce) return;
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(loop);
      });
      observer.observe(pre);
      cleanups.push(() => observer.disconnect());
    });

    const cleanups: (() => void)[] = [];
    const onMove = (event: PointerEvent) => {
      const rect = pre.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / charWidth;
      pointer.y = (event.clientY - rect.top) / lineHeight;
      pointer.on = true;
    };
    const onLeave = () => {
      pointer.on = false;
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build(false);
        draw();
      }, 150);
    };
    pre.addEventListener("pointermove", onMove);
    pre.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      pre.removeEventListener("pointermove", onMove);
      pre.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <pre
      ref={preRef}
      aria-label="Dave, written in the languages and tools I use"
      role="img"
      className="w-full cursor-crosshair touch-pan-y select-none overflow-hidden font-mono text-[9px] leading-[10px] text-foreground/70"
      style={{ height: rows * line }}
    />
  );
}
