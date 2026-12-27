"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "iconoir-react";
import { workFeatureCopy } from "@/content/home";
import {
  fetchRepoStats,
  formatRepoDate,
  parseRepoUrl,
  type RepoStats,
} from "@/lib/github";

type StatsState =
  | { status: "loading" }
  | { status: "ready"; stats: RepoStats }
  | { status: "rate-limited" }
  | { status: "error" };

const copy = workFeatureCopy.github;

export default function GithubRepoStats({ repoUrl }: { repoUrl: string }) {
  const [state, setState] = useState<StatsState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    void fetchRepoStats(repoUrl, controller.signal).then((result) => {
      if (!active) return;
      if (result.status === "ok") {
        setState({ status: "ready", stats: result.stats });
      } else {
        setState({ status: result.status });
      }
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, [repoUrl]);

  const target = parseRepoUrl(repoUrl);
  if (!target) return null;

  const href = `https://github.com/${target.owner}/${target.repo}`;

  return (
    <section
      aria-label={copy.label}
      className="container-page mt-12 sm:mt-16"
      data-github-repo={`${target.owner}/${target.repo}`}
    >
      <div className="mx-auto max-w-[880px] border-t border-line pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="micro">
            {copy.label} /{" "}
            <span className="text-white normal-case">
              {target.owner}/{target.repo}
            </span>
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow text-[11px]"
          >
            {copy.openRepo}
            <ArrowUpRight width={14} height={14} aria-hidden="true" />
          </a>
        </div>

        {state.status === "loading" ? (
          <p role="status" className="micro mt-5 normal-case text-muted">
            {copy.loading}
          </p>
        ) : state.status === "ready" ? (
          <dl className="mt-5 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {[
              { label: copy.stars, value: state.stats.stars.toLocaleString("en-US") },
              { label: copy.forks, value: state.stats.forks.toLocaleString("en-US") },
              { label: copy.language, value: state.stats.language || "—" },
              {
                label: copy.updated,
                value: formatRepoDate(state.stats.updatedAt) || "—",
              },
            ].map((item) => (
              <div key={item.label} className="bg-background p-4">
                <dd className="text-[22px] leading-none font-semibold tracking-[-0.02em] text-white tabular-nums">
                  {item.value}
                </dd>
                <dt className="micro mt-2 normal-case">{item.label}</dt>
              </div>
            ))}
          </dl>
        ) : (
          <p role="status" className="body-copy mt-5 text-[14px] text-muted">
            {state.status === "rate-limited" ? copy.rateLimited : copy.error}
          </p>
        )}
      </div>
    </section>
  );
}
