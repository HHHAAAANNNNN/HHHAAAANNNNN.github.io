"use client";

import { useEffect } from "react";
import { enableGitaraPreview } from "../../../preview.js";

/**
 * Official Gitara visual-editing bridge.
 *
 * - Does nothing for normal visitors: enableGitaraPreview() exits immediately
 *   when the page is not embedded in an iframe.
 * - When embedded by Gitara Studio it only accepts postMessage events whose
 *   origin is https://gitaracms.github.io (and source is window.parent), and
 *   replies to that exact origin only.
 * - No token, workspace data, or credentials are ever sent to the iframe.
 */
export default function GitaraPreview() {
  useEffect(() => {
    enableGitaraPreview("https://gitaracms.github.io");
  }, []);

  return null;
}
