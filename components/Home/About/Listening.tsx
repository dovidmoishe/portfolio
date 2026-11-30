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
    const timer = window.setInterval(update, 60000);
    document.addEventListener("visibilitychange", update);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  if (!track) return null;
  return (
    <a href={track.url} target="_blank" rel="noreferrer"
      className="mx-auto mt-8 flex w-fit max-w-full items-center gap-3 rounded-md p-2 hover:bg-surface-muted focus-visible:outline-2">
      {track.cover && <Image unoptimized src={track.cover} alt="" width={48} height={48} />}
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-xs text-foreground/65">
          <FaSpotify aria-hidden="true" />{track.live ? "Now playing" : "Last played"} on Spotify
        </span>
        <span className="block truncate text-sm font-medium">{track.title} · {track.artist}</span>
      </span>
    </a>
  );
}
