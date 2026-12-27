/**
 * Public GitHub stats reader. Uses the unauthenticated GitHub REST API only:
 * no token, PAT, or other credential is read or sent by the browser.
 */

export type RepoStats = {
  owner: string;
  repo: string;
  stars: number;
  forks: number;
  language: string;
  updatedAt: string;
  htmlUrl: string;
};

export type RepoStatsResult =
  | { status: "ok"; stats: RepoStats }
  | { status: "rate-limited" }
  | { status: "error" };

export const REPO_STATS_CACHE_TTL = 5 * 60 * 1000;

export function parseRepoUrl(value: string): { owner: string; repo: string } | null {
  const match =
    /^(?:https?:\/\/)?(?:www\.)?github\.com\/([^/\s]+)\/([^/\s?#]+?)(?:\.git)?\/?$/i.exec(
      value.trim(),
    );
  if (!match) return null;
  const owner = match[1];
  const repo = match[2];
  if (!owner || !repo) return null;
  return { owner, repo };
}

export function repoStatsCacheKey(owner: string, repo: string): string {
  return `gitara:gh:${owner}/${repo}`.toLowerCase();
}

type CachedStats = { time: number; stats: RepoStats };

export function readCachedStats(
  key: string,
  now = Date.now(),
): RepoStats | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedStats;
    if (!parsed || typeof parsed.time !== "number" || !parsed.stats) return null;
    if (now - parsed.time > REPO_STATS_CACHE_TTL) return null;
    return parsed.stats;
  } catch {
    return null;
  }
}

function writeCachedStats(key: string, stats: RepoStats): void {
  try {
    window.sessionStorage.setItem(
      key,
      JSON.stringify({ time: Date.now(), stats } satisfies CachedStats),
    );
  } catch {
    // Private mode or a full quota: the request still worked, so keep going.
  }
}

export async function fetchRepoStats(
  repoUrl: string,
  signal?: AbortSignal,
): Promise<RepoStatsResult> {
  const target = parseRepoUrl(repoUrl);
  if (!target) return { status: "error" };

  const key = repoStatsCacheKey(target.owner, target.repo);
  const cached = readCachedStats(key);
  if (cached) return { status: "ok", stats: cached };

  try {
    const response = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(target.owner)}/${encodeURIComponent(target.repo)}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal,
      },
    );

    if (response.status === 403 || response.status === 429) {
      const remaining = response.headers.get("x-ratelimit-remaining");
      return {
        status: remaining === "0" ? "rate-limited" : "error",
      };
    }
    if (!response.ok) return { status: "error" };

    const data = (await response.json()) as Record<string, unknown>;
    const stats: RepoStats = {
      owner: target.owner,
      repo: target.repo,
      stars: Number(data.stargazers_count) || 0,
      forks: Number(data.forks_count) || 0,
      language: typeof data.language === "string" ? data.language : "",
      updatedAt: typeof data.pushed_at === "string" ? data.pushed_at : "",
      htmlUrl:
        typeof data.html_url === "string"
          ? data.html_url
          : `https://github.com/${target.owner}/${target.repo}`,
    };

    writeCachedStats(key, stats);
    return { status: "ok", stats };
  } catch {
    return { status: "error" };
  }
}

export function formatRepoDate(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
