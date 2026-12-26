import { GitCMS, Gitara } from "../../core/git-cms.js";

export { GitCMS, Gitara };

/**
 * Public reader instance (no PAT). The portfolio itself is statically rendered
 * from the JSON files under src/content/data at build time; this instance is
 * available for client-side/runtime reads that need the official Gitara core.
 */
export const publicCMS = new Gitara({
  owner: "HHHAAAANNNNN",
  repo: "HHHAAAANNNNN.github.io",
  branch: "main",
  liveUrl: "https://hhhaaaannnnn.github.io",
});
