export function enableGitaraPreview(studio?: string): void;
export function attachPreview(
  form: HTMLFormElement,
  collection: { key?: string; id?: string; preview?: boolean; fields: Array<{ key: string; type?: string }> },
  liveUrl?: string,
): void;
