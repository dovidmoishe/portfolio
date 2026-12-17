import Image from "next/image";
import type { ReactNode } from "react";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
}

export default function PhoneFrame({ src, alt, className = "", sizes = "240px", priority, children }: PhoneFrameProps) {
  return (
    <div className={`rounded-[2.4rem] bg-neutral-950 p-[6px] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.35),inset_0_0_0_1px_rgba(255,255,255,0.08)] dark:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7),inset_0_0_0_1px_rgba(255,255,255,0.12)] ${className}`}>
      <div className="relative aspect-[840/1826] overflow-hidden rounded-[2.05rem] bg-white">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        <div aria-hidden="true" className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-neutral-950" />
        {children}
      </div>
    </div>
  );
}
