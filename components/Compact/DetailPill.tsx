"use client";

import { useId, useRef, type ReactNode } from "react";
import { FiX } from "react-icons/fi";

export default function DetailPill({ name, icon, children }: {
  name: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <span className="inline-block">
      <button ref={trigger} type="button" popoverTarget={id} aria-label={`${name} details`}
        className="detail-pill group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-foreground/[.065] py-1 pr-2.5 pl-2 align-middle text-[.93em] leading-tight whitespace-nowrap text-foreground transition hover:bg-foreground/[.12] active:scale-95">
        <span className="transition-transform group-hover:-rotate-8 group-hover:scale-110">{icon}</span>
        {name}
      </button>
      <span id={id} popover="auto" role="group" aria-label={name}
        onToggle={event => {
          const panel = event.currentTarget;
          if (!panel.matches(":popover-open") || !trigger.current) return;
          const rect = trigger.current.getBoundingClientRect();
          const margin = 12;
          const left = rect.left + (rect.width - panel.offsetWidth) / 2;
          const below = rect.bottom + 8;
          const top = below + panel.offsetHeight < window.innerHeight - margin
            ? below : rect.top - panel.offsetHeight - 8;
          panel.style.left = Math.max(margin, Math.min(left, document.documentElement.clientWidth - panel.offsetWidth - margin)) + "px";
          panel.style.top = window.scrollY + Math.max(margin, top) + "px";
          panel.style.visibility = "visible";
        }}
        onBeforeToggle={event => {
          if (event.newState === "closed") event.currentTarget.style.visibility = "hidden";
        }}
        onClick={event => {
          if ((event.target as Element).closest("a")) event.currentTarget.hidePopover();
        }}
        className="detail-panel invisible absolute inset-auto m-0 max-h-[calc(100dvh-24px)] w-[min(310px,calc(100vw-32px))] overflow-auto rounded-2xl border border-border bg-surface p-4 text-left font-sans text-sm leading-relaxed text-foreground shadow-xl">
        <span className="mb-2 flex items-center gap-2 text-base font-semibold">
          {icon}{name}
          <button type="button" aria-label="Close details" popoverTarget={id} popoverTargetAction="hide"
            className="ml-auto grid size-8 cursor-pointer place-items-center rounded-full bg-foreground/5 transition hover:bg-foreground/10 active:scale-90"><FiX /></button>
        </span>
        {children}
      </span>
    </span>
  );
}
