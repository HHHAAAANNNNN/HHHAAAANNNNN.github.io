"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

export default function Clock({ className }: { className?: string }) {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={className}
      aria-label={site.clock.ariaLabel}
      suppressHydrationWarning
    >
      <span className="hidden sm:inline">{site.clock.prefix} </span>
      <span className="tabular-nums">{time}</span>
    </span>
  );
}
