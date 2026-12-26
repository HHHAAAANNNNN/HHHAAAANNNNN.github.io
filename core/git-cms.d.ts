export interface GitaraOptions {
  owner?: string;
  repo?: string;
  branch?: string;
  pat?: string;
  liveUrl?: string;
}

export interface GitHubWorkflow {
  id?: number;
  name?: string;
  path?: string;
  state?: string;
}

export class GitCMS {
  owner: string;
  repo: string;
  branch: string;
  pat: string;
  liveUrl: string;
  apiBase: string;
  shaCache: Map<string, string>;

  constructor(options?: GitaraOptions);
  setWorkspace(options: GitaraOptions): void;
  resolveAssetUrl(path: string): string;
  verifyConnection(): Promise<Record<string, unknown>>;
  getOwners(): Promise<Array<{ login: string; type: string; avatar: string }>>;
  getRepos(owner: string): Promise<Array<Record<string, unknown>>>;
  getJSON<T = unknown>(path: string, isPublic?: boolean): Promise<T | null>;
  getText(path: string, isPublic?: boolean): Promise<string | null>;
  saveJSON(
    path: string,
    jsonData: unknown,
    commitMessage?: string,
    options?: { createOnly?: boolean },
  ): Promise<Record<string, unknown>>;
  saveText(
    path: string,
    text: string,
    commitMessage?: string,
    options?: { createOnly?: boolean },
  ): Promise<Record<string, unknown>>;
  uploadMedia(
    file: File,
    folder?: string,
    fileName?: string,
  ): Promise<string>;
  deleteFile(path: string, commitMessage?: string): Promise<boolean>;
  getWorkflows(): Promise<GitHubWorkflow[]>;
  triggerWorkflow(
    workflowId: number | string,
    inputs?: Record<string, unknown>,
  ): Promise<boolean>;
}

export { GitCMS as Gitara };
