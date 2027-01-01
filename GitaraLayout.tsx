"use client";

import { Fragment, useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import saved from "./data/layout.json";

type LayoutWindow = Window & {
  applyPortfolioOrder?: (order: { sections: string[] }) => void;
};

function valid(ids: unknown, base: string[]): ids is string[] {
  return (
    Array.isArray(ids) &&
    ids.length === base.length &&
    ids[0] === "profile" &&
    ids[ids.length - 1] === "cta" &&
    new Set(ids).size === base.length &&
    ids.every((id) => base.includes(id))
  );
}

// Server components stay server-rendered. Keyed fragments add no DOM wrappers.
export default function GitaraLayout({
  slots,
}: {
  slots: Record<string, ReactNode>;
}) {
  const [order, setOrder] = useState(() => {
    const base = Object.keys(slots);
    return valid(saved.sections, base) ? saved.sections : base;
  });

  useLayoutEffect(() => {
    if (window.parent === window) return;
    const host = window as LayoutWindow;
    host.applyPortfolioOrder = ({ sections }) => {
      if (!valid(sections, Object.keys(slots))) {
        throw new Error("Susunan tidak cocok dengan halaman beranda.");
      }
      flushSync(() => setOrder(sections));
      window.dispatchEvent(new Event("resize"));
    };
    return () => {
      delete host.applyPortfolioOrder;
    };
  }, [slots]);

  return order.map((id) => <Fragment key={id}>{slots[id]}</Fragment>);
}
