"use client";

import { useEffect, useRef, useState } from "react";
import type { ContributionDay } from "@/features/opensource/contributions";

const notes = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const label = (day: ContributionDay) => date.format(new Date(day.date));
const describe = (day: ContributionDay) => `${label(day)} · ${day.count} contribution${day.count === 1 ? "" : "s"}`;

function pluck(audio: AudioContext, pitch: number) {
  const now = audio.currentTime;
  const frequency = 165 * 2 ** (notes[pitch] / 12);
  for (const harmonic of [1, 2, 3]) {
    const wave = audio.createOscillator();
    const envelope = audio.createGain();
    wave.frequency.value = frequency * harmonic;
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(.14 / harmonic ** 2, now + .008);
    envelope.gain.exponentialRampToValueAtTime(.0001, now + 1.4 / harmonic);
    wave.connect(envelope).connect(audio.destination);
    wave.start(now);
    wave.stop(now + 1.5 / harmonic);
  }
}

export default function CodeMelody({ days }: { days: ContributionDay[] }) {
  const [offset, setOffset] = useState(0);
  const [step, setStep] = useState(-1);
  const [hover, setHover] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const end = days.length - offset;
  const phrase = days.slice(end - 16, end);
  const peak = Math.max(1, ...phrase.map(day => day.count));
  const selected = phrase[hover >= 0 ? hover : step];

  function stop() {
    window.clearTimeout(timer.current);
    setPlaying(false);
    setStep(-1);
  }

  useEffect(() => {
    function onVisibility() {
      if (document.hidden) stop();
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(timer.current);
      void audio.current?.close();
      audio.current = null;
    };
  }, []);

  function play(start: number, sequence: boolean) {
    stop();
    const context = audio.current ??= new AudioContext();
    void context.resume();
    setPlaying(sequence);
    function tick(index: number) {
      setStep(index);
      const count = phrase[index].count;
      if (count) pluck(context, Math.round(count / peak * (notes.length - 1)));
      timer.current = window.setTimeout(
        sequence && index < 15 ? () => tick(index + 1) : stop,
        sequence ? 265 : 950,
      );
    }
    tick(start);
  }

  return (
    <figure className="mt-9 max-w-[420px]">
      <figcaption className="flex items-center justify-between gap-2 text-sm">
        What my code sounds like
        <button type="button" onClick={() => {
          stop();
          setOffset(offset + 32 <= days.length ? offset + 16 : 0);
        }} className="cursor-pointer py-2 text-xs text-foreground/65 hover:text-foreground disabled:hidden"
          disabled={days.length < 32} aria-label="Switch to another 16 days of GitHub activity">
          {label(phrase[0])} – {label(phrase[15])} <span aria-hidden="true">↻</span>
        </button>
      </figcaption>
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => playing ? stop() : play(0, true)}
          aria-label={playing ? "Stop melody" : "Play GitHub activity"}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95">
          <svg width="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M3 3h10v10H3z" : "M4 2L14 8 4 14Z"} />
          </svg>
        </button>
        <div className="flex h-14 flex-1" onPointerLeave={() => setHover(-1)}>
          {phrase.map((day, index) => (
            <button key={day.date} type="button" aria-label={describe(day)}
              onPointerEnter={() => setHover(index)} onFocus={() => setHover(index)}
              onBlur={() => setHover(-1)} onClick={() => play(index, false)}
              className="group flex flex-1 cursor-pointer items-center justify-center">
              <span style={{ height: 4 + 44 * day.count / peak }}
                className={`w-[65%] max-w-3 rounded-[3px] transition-all duration-150 group-hover:scale-y-110 group-hover:bg-emerald-600 dark:group-hover:bg-emerald-400 ${index === step ? "scale-y-110 bg-emerald-600 dark:bg-emerald-400" : "bg-foreground/35"}`} />
            </button>
          ))}
        </div>
      </div>
      <p className="mt-1 font-mono text-[11px] text-foreground/65">
        {selected ? describe(selected) : "16 days on GitHub. Tap a bar to hear a day."}
      </p>
    </figure>
  );
}
