"use client";

import { useEffect, useRef } from "react";
import type { CoverVideo as CoverVideoData } from "@/types";
import { asset } from "@/lib/asset";

type CoverVideoProps = {
  video: CoverVideoData;
  index: string;
  total: string;
  category: string;
  ariaLabel: string;
  /** Play the video (header background) instead of showing a still frame. */
  playing?: boolean;
  /** Draw the editorial title overlay on top of the frame. */
  overlay?: boolean;
  className?: string;
};

/**
 * Renders the AITUNANETRA web-app background video either as a paused still
 * (card / cover preview, with the editorial cover text on top) or as a muted
 * looping background.
 */
export default function CoverVideo({
  video,
  index,
  total,
  category,
  ariaLabel,
  playing = false,
  overlay = true,
  className = "",
}: CoverVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (playing && !reduce) {
      el.play().catch(() => {});
      return;
    }

    const seek = () => {
      try {
        el.currentTime = video.frame;
      } catch {
        /* metadata not ready yet */
      }
    };
    el.pause();
    if (el.readyState >= 1) seek();
    el.addEventListener("loadedmetadata", seek);
    return () => el.removeEventListener("loadedmetadata", seek);
  }, [playing, video.frame]);

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`@container relative h-full w-full overflow-hidden bg-[#080808] ${className}`}
    >
      <video
        ref={ref}
        src={asset(video.src)}
        muted
        loop
        playsInline
        autoPlay={playing}
        preload={playing ? "auto" : "metadata"}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {overlay ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
          <div className="absolute inset-[2.1cqw] border border-white/15" />
          <div className="absolute inset-0 flex flex-col px-[5cqw] py-[4.6cqw]">
            <div className="flex items-center justify-between border-b border-white/15 pb-[1.6cqw] font-mono text-[1.4cqw] tracking-[0.16em] text-white/60 uppercase">
              <span>
                {index} / {total}
              </span>
              <span>{category}</span>
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-[8.2cqw] leading-[0.95] font-bold tracking-[-0.04em] text-white">
                {video.title}
              </p>
              <span className="mt-[2.6cqw] block h-[0.6cqw] w-[4.4cqw] bg-[#22C55E]" />
              <p className="mt-[3cqw] font-mono text-[1.4cqw] tracking-[0.12em] text-white/60 uppercase">
                {video.label}
              </p>
              <p className="mt-[1.6cqw] font-mono text-[1.4cqw] tracking-[0.12em] text-white/50 uppercase">
                Farhan Nugraha
              </p>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
