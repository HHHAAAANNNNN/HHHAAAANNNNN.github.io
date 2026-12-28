"use client";

import { useEffect, useRef } from "react";
import type { CoverVideo as CoverVideoData } from "@/types";
import { asset } from "@/lib/asset";
import CoverOverlay from "./CoverOverlay";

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
        <CoverOverlay
          index={index}
          total={total}
          category={category}
          title={video.title}
          label={video.label}
        />
      ) : null}
    </div>
  );
}
