"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaSpotify } from "react-icons/fa6";

interface Track {
  live: boolean;
  title: string;
  artist: string;
  cover?: string;
  url: string;
}

export default function Listening() {
  const [track, setTrack] = useState<Track | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function update() {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/listening", { signal: controller.signal });
        const value = response.ok ? await response.json() : null;
        if (!controller.signal.aborted) setTrack(value);
      } catch {
        if (!controller.signal.aborted) setTrack(null);
      }
    }
    void update();
    const timer = window.setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  if (!track) return null;
  return (
    <a
      href={track.url}
      target="_blank"
      rel="noreferrer"
      className="group mt-5 flex w-fit max-w-full items-center gap-3 rounded-lg focus-visible:outline-offset-4"
    >
      {track.cover && (
        <Image unoptimized src={track.cover} alt="" width={44} height={44}
          className="shrink-0 rounded-md shadow-sm transition-transform motion-safe:group-hover:-rotate-3" />
      )}
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-xs text-foreground/65">
          <FaSpotify aria-hidden="true" className="text-[#16863e] dark:text-[#1ed760]" />
          {track.live ? "Now playing" : "Last played"} on Spotify
        </span>
        <span className="mt-0.5 block truncate text-sm">
          <span className="font-medium group-hover:underline">{track.title}</span>
          <span className="text-foreground/65"> · {track.artist}</span>
        </span>
      </span>
    </a>
  );
}
