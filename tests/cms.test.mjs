import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GitCMS, Gitara } from "../core/git-cms.js";
import { loadTs } from "./helpers/load-ts.mjs";

const { asset } = await loadTs("src/lib/asset.ts");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OWNER = "HHHAAAANNNNN";
const REPO = "HHHAAAANNNNN.github.io";
const BRANCH = "main";

// Minimal FileReader used by GitCMS.uploadMedia; Node has File/Blob but no FileReader.
globalThis.FileReader ??= class FileReader {
  readAsDataURL(file) {
    file
      .arrayBuffer()
      .then((buffer) => {
        const base64 = Buffer.from(buffer).toString("base64");
        this.result = `data:${file.type || "application/octet-stream"};base64,${base64}`;
        this.onload?.();
      })
      .catch((error) => this.onerror?.(error));
  }
};

function b64(value) {
  return Buffer.from(value, "utf8").toString("base64");
}

function createGitHubMock(initialFiles = {}) {
  const store = new Map();
  const requests = [];
  let shaCounter = 0;
  const nextSha = () => `sha-${++shaCounter}`;

  for (const [file, content] of Object.entries(initialFiles)) {
    store.set(file, { content, sha: nextSha() });
  }

  const fetchMock = async (input, init = {}) => {
    const url = new URL(String(input), "https://mock.local");
    const method = (init.method || "GET").toUpperCase();
    requests.push({ url: url.toString(), method, headers: init.headers || {}, body: init.body });

    const match = url.pathname.match(/\/repos\/[^/]+\/[^/]+\/contents\/(.+)$/);
    if (!match) return new Response("not found", { status: 404 });
    const file = decodeURIComponent(match[1]);

    if (method === "GET") {
      const entry = store.get(file);
      if (!entry) return new Response(JSON.stringify({ message: "Not Found" }), { status: 404 });
      return new Response(
        JSON.stringify({
          sha: entry.sha,
          encoding: "base64",
          content: b64(entry.content),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }

    if (method === "PUT") {
      const body = JSON.parse(init.body);
      const existing = store.get(file);
      if (existing && !body.sha) {
        return new Response(JSON.stringify({ message: "sha required" }), { status: 422 });
      }
      if (existing && body.sha !== existing.sha) {
        return new Response(JSON.stringify({ message: "sha mismatch" }), { status: 409 });
      }
      if (!existing && body.sha) {
        return new Response(JSON.stringify({ message: "unexpected sha" }), { status: 422 });
      }
      const content = Buffer.from(body.content, "base64").toString("utf8");
      const sha = nextSha();
      store.set(file, { content, sha });
      return new Response(
        JSON.stringify({ content: { sha, path: file }, commit: { message: body.message } }),
        { status: existing ? 200 : 201 },
      );
    }

    if (method === "DELETE") {
      const body = JSON.parse(init.body);
      const existing = store.get(file);
      if (!existing || existing.sha !== body.sha) {
        return new Response(JSON.stringify({ message: "sha mismatch" }), { status: 409 });
      }
      store.delete(file);
      return new Response(JSON.stringify({ commit: { message: body.message } }), { status: 200 });
    }

    return new Response("method not allowed", { status: 405 });
  };

  return { store, requests, fetchMock };
}

function readFixture(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

test("latest core exports GitCMS and Gitara alias", () => {
  assert.equal(typeof GitCMS, "function");
  assert.equal(Gitara, GitCMS);
  const cms = new Gitara({ owner: OWNER, repo: REPO, branch: BRANCH });
  assert.equal(cms.owner, OWNER);
  assert.equal(cms.repo, REPO);
  assert.equal(cms.branch, BRANCH);
  assert.equal(typeof cms.getText, "function");
  assert.equal(typeof cms.saveText, "function");
  assert.equal(typeof cms.getJSON, "function");
});

test("public reader works without PAT and caches-busts relative URL", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (input, init = {}) => {
    calls.push({ input: String(input), init });
    if (String(input).startsWith("./src/content/data/site.json")) {
      return new Response(readFixture("src/content/data/site.json"), { status: 200 });
    }
    return new Response("missing", { status: 404 });
  };

  try {
    const cms = new Gitara({ owner: OWNER, repo: REPO, branch: BRANCH });
    const site = await cms.getJSON("src/content/data/site.json", true);
    assert.equal(site.name, "Farhan Nugraha");
    assert.equal(calls.length, 1);
    assert.match(calls[0].input, /^\.\/src\/content\/data\/site\.json\?t=\d+$/);
    assert.equal(calls[0].init.headers, undefined, "public reader sends no Authorization header");

    const missing = await cms.getJSON("src/content/data/missing.json", true);
    assert.equal(missing, null);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("mock CRUD add/edit/delete preserves unknown JSON properties", async () => {
  const originalFetch = globalThis.fetch;
  const mock = createGitHubMock({
    "src/content/data/site.json": readFixture("src/content/data/site.json"),
    "src/content/data/works.json": readFixture("src/content/data/works.json"),
    "src/content/data/experience.json": readFixture("src/content/data/experience.json"),
  });
  globalThis.fetch = mock.fetchMock;

  try {
    const cms = new GitCMS({ owner: OWNER, repo: REPO, branch: BRANCH, pat: "mock-token" });

    // Edit nested single collection (site) without dropping legacy keys.
    const site = await cms.getJSON("src/content/data/site.json");
    const originalSite = structuredClone(site);
    site.tagline = "Updated via mock Gitara";
    await cms.saveJSON("src/content/data/site.json", site, "test: edit site");
    const savedSite = JSON.parse(mock.store.get("src/content/data/site.json").content);
    assert.equal(savedSite.tagline, "Updated via mock Gitara");
    assert.deepEqual(savedSite.socials, originalSite.socials);
    assert.deepEqual(savedSite.resumePages, originalSite.resumePages);
    assert.equal(savedSite.resumeUrl, originalSite.resumeUrl);

    // Edit list item while preserving nested body/coverVideo/links/featured.
    const works = await cms.getJSON("src/content/data/works.json");
    const originalWork = structuredClone(works[0]);
    works[0].summary = "Edited summary";
    await cms.saveJSON("src/content/data/works.json", works, "test: edit work");
    const savedWorks = JSON.parse(mock.store.get("src/content/data/works.json").content);
    assert.equal(savedWorks[0].summary, "Edited summary");
    assert.deepEqual(savedWorks[0].body, originalWork.body);
    assert.deepEqual(savedWorks[0].coverVideo, originalWork.coverVideo);
    assert.deepEqual(savedWorks[0].links, originalWork.links);
    assert.equal(savedWorks[0].featured, originalWork.featured);

    // Add list item + verify existing nested records are untouched.
    const experience = await cms.getJSON("src/content/data/experience.json");
    experience.push({ id: "mock-new", role: "QA Engineer", company: "Test", description: "Temporary" });
    await cms.saveJSON("src/content/data/experience.json", experience, "test: add experience");
    const savedExperience = JSON.parse(mock.store.get("src/content/data/experience.json").content);
    assert.equal(savedExperience.length, experience.length);
    assert.equal(savedExperience.at(-1).role, "QA Engineer");

    // Add new file with createOnly: true must not send sha.
    const created = await cms.saveText(
      "src/content/data/mock-created.json",
      JSON.stringify({ title: "New collection item" }, null, 2),
      "test: create file",
      { createOnly: true },
    );
    assert.ok(mock.store.has("src/content/data/mock-created.json"));
    assert.ok(created.content.sha);
    const createPut = mock.requests.find(
      (request) =>
        request.method === "PUT" &&
        request.url.includes("mock-created.json"),
    );
    assert.equal(JSON.parse(createPut.body).sha, undefined);

    // createOnly on existing file is rejected by mock (same as GitHub).
    await assert.rejects(() =>
      cms.saveText("src/content/data/mock-created.json", "{}", "dup", { createOnly: true }),
    );

    // Delete created file; second delete returns false.
    assert.equal(await cms.deleteFile("src/content/data/mock-created.json"), true);
    assert.equal(mock.store.has("src/content/data/mock-created.json"), false);
    assert.equal(await cms.deleteFile("src/content/data/mock-created.json"), false);

    // Delete an item from a list.
    experience.pop();
    await cms.saveJSON("src/content/data/experience.json", experience, "test: delete item");
    assert.equal(JSON.parse(mock.store.get("src/content/data/experience.json").content).length, experience.length);

    assert.ok(mock.requests.every((request) => request.url.startsWith("https://api.github.com/")));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("mock PDF upload stores a single public/resume.pdf and validates path mapping", async () => {
  const originalFetch = globalThis.fetch;
  const mock = createGitHubMock({
    "src/content/data/site.json": readFixture("src/content/data/site.json"),
  });
  globalThis.fetch = mock.fetchMock;

  try {
    const cms = new GitCMS({ owner: OWNER, repo: REPO, branch: BRANCH, pat: "mock-token" });
    const pdfBytes = fs.readFileSync(path.join(root, "public/resume.pdf"));
    const file = new File([pdfBytes], "resume.pdf", { type: "application/pdf" });

    const uploadedPath = await cms.uploadMedia(file, "public", "resume.pdf");
    assert.equal(uploadedPath, "public/resume.pdf");
    assert.ok(mock.store.has("public/resume.pdf"));

    const uploadPut = mock.requests.find(
      (request) => request.method === "PUT" && request.url.endsWith("/contents/public/resume.pdf"),
    );
    const uploadBody = JSON.parse(uploadPut.body);
    assert.equal(uploadBody.branch, BRANCH);
    assert.equal(Buffer.from(uploadBody.content, "base64").subarray(0, 5).toString(), "%PDF-");
    assert.equal(Buffer.from(uploadBody.content, "base64").length, pdfBytes.length);

    // Studio stores the uploaded path in the site.file field; asset() resolves it.
    const site = await cms.getJSON("src/content/data/site.json");
    site.resumeUrl = uploadedPath;
    await cms.saveJSON("src/content/data/site.json", site, "test: replace CV");
    assert.equal(asset(site.resumeUrl), "/resume.pdf");
    assert.equal(asset(JSON.parse(mock.store.get("src/content/data/site.json").content).resumeUrl), "/resume.pdf");
    assert.ok(!mock.store.has("public/resumePages"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("source and built output do not contain credentials or real tokens", () => {
  const secretPatterns = [
    /ghp_[A-Za-z0-9]{20,}/,
    /github_pat_[A-Za-z0-9_]{20,}/,
    /gho_[A-Za-z0-9]{20,}/,
    /AKIA[0-9A-Z]{16}/,
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  ];
  const files = [
    "core/git-cms.js",
    "preview.js",
    "src/lib/gitara.ts",
    "src/lib/pdfPreview.ts",
    "src/lib/markdown.ts",
    ...walk(path.join(root, "app")),
    ...walk(path.join(root, "src")),
    ...walk(path.join(root, "public")).filter((file) =>
      /\.(?:js|mjs|json|html|txt)$/.test(file),
    ),
  ];
  for (const file of new Set(files)) {
    if (!fs.existsSync(file)) continue;
    const content = fs.readFileSync(file, "utf8");
    for (const pattern of secretPatterns) {
      assert.doesNotMatch(content, pattern, `possible credential in ${file}`);
    }
  }

  const gitaraSource = fs.readFileSync(path.join(root, "src/lib/gitara.ts"), "utf8");
  assert.doesNotMatch(gitaraSource, /pat\s*:\s*["'`][^"'`]+["'`]/);

  const outDir = path.join(root, "out");
  if (fs.existsSync(outDir)) {
    for (const file of walk(outDir)) {
      if (!/\.(?:js|mjs|html|json|txt)$/.test(file)) continue;
      const content = fs.readFileSync(file, "utf8");
      for (const pattern of secretPatterns) {
        assert.doesNotMatch(content, pattern, `possible credential in ${path.relative(root, file)}`);
      }
    }
  }
});

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}
