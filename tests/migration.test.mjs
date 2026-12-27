import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadTsModule, readJson, readText, root } from "./helpers/transpile.mjs";

const schema = readJson("data/schema.json");
const works = readJson("src/content/data/works.json");
const siteData = readJson("src/content/data/site.json");
const testimonialsData = readJson("src/content/data/testimonials.json");
const certificatesData = readJson("src/content/data/certificates.json");

const collection = (id) => schema.collections.find((item) => item.id === id);
const field = (collectionId, key) =>
  collection(collectionId)?.fields.find((item) => item.key === key);

/** Minimal copy of Gitara's `when` rules (`=`, `!=`, `&&`, `||`). */
function matchesWhen(rule, data) {
  if (!rule) return true;
  return rule.split("||").some((group) =>
    group.split("&&").every((raw) => {
      const test = raw.trim();
      const match = /^([A-Za-z_]\w*)\s*(!=|==|=)?\s*(.*)$/.exec(test);
      if (!match) return false;
      const [, name, operator, right = ""] = match;
      const value = data[name];
      if (!operator) return Boolean(value);
      const rightValue = right.replace(/^['"]|['"]$/g, "");
      if (operator === "!=") return String(value ?? "") !== rightValue;
      return String(value ?? "") === rightValue;
    }),
  );
}

test("all eight original collections are preserved with the same files", () => {
  for (const id of [
    "site",
    "about",
    "approach",
    "works",
    "experience",
    "services",
    "clients",
    "tools",
  ]) {
    assert.ok(collection(id), `${id} collection is missing`);
    assert.ok(fs.existsSync(path.join(root, collection(id).file)));
  }

  assert.equal(collection("site").type, "single");
  assert.equal(collection("works").type, "list");
  assert.equal(collection("works").file, "src/content/data/works.json");
});

test("legacy site and works keys are still present and outside the schema", () => {
  for (const key of [
    "socials",
    "resumePages",
    "resumeUrl",
    "resumeFilename",
  ]) {
    assert.ok(Object.hasOwn(siteData, key), `site.${key} was removed`);
  }
  assert.ok(Array.isArray(siteData.resumePages) && siteData.resumePages.length > 0);

  const worksKeys = new Set(collection("works").fields.map((item) => item.key));
  for (const key of ["body", "coverVideo", "links", "featured"]) {
    assert.ok(!worksKeys.has(key), `works.${key} should stay outside the schema`);
    assert.ok(
      works.some((item) => Object.hasOwn(item, key)),
      `works.${key} data was removed`,
    );
  }
  assert.ok(!new Set(collection("site").fields.map((item) => item.key)).has("resumePages"));

  assert.equal(works.length, 6, "six case studies must stay published");
  const slugs = works.map((item) => item.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(fs.existsSync(path.join(root, collection("works").file)));
  }
});

test("features block only uses booleans and known collection paths", () => {
  assert.ok(schema.features && typeof schema.features === "object");
  const ids = new Set(schema.collections.map((item) => item.id));
  for (const [key, value] of Object.entries(schema.features)) {
    assert.equal(typeof value, "boolean", `features.${key} must be boolean`);
    const head = key.split(".")[0];
    const known =
      ids.has(head) ||
      schema.collections.some((item) => item.fields.some((f) => f.key === head));
    assert.ok(known, `features.${key} does not match a collection or field`);
  }
});

test("conditional fields reference a real sibling and stay hidden when empty", () => {
  const worksFields = collection("works").fields;
  const keys = new Set(worksFields.map((item) => item.key));
  const rules = worksFields.filter((item) => item.when);

  assert.ok(rules.length >= 3, "expected conditional before/after and GitHub fields");
  for (const rule of rules) {
    for (const token of rule.when.split(/&&|\|\|/)) {
      const name = token.trim().split(/\s*(?:!=|==|=)\s*/)[0];
      assert.ok(keys.has(name), `${rule.key} when references unknown field ${name}`);
    }
  }

  const afterRule = worksFields.find((item) => item.key === "afterImage").when;
  assert.equal(matchesWhen(afterRule, {}), false);
  assert.equal(matchesWhen(afterRule, { beforeImage: "/images/a.png" }), true);

  const githubRule = worksFields.find((item) => item.key === "githubStats").when;
  assert.equal(matchesWhen(githubRule, {}), false);
  assert.equal(
    matchesWhen(githubRule, { repoUrl: "https://github.com/o/r" }),
    true,
  );
});

test("nested repeaters keep their inner fields", () => {
  const metrics = field("works", "metrics");
  assert.equal(metrics.type, "repeater");
  assert.deepEqual(
    metrics.fields.map((item) => [item.key, item.type]),
    [
      ["label", "text"],
      ["value", "text"],
      ["unit", "text"],
      ["description", "text"],
    ],
  );

  const timeline = field("works", "timeline");
  assert.equal(timeline.type, "repeater");
  const timelineKeys = timeline.fields.map((item) => item.key);
  assert.deepEqual(timelineKeys, ["date", "title", "description", "image"]);
  assert.equal(
    timeline.fields.find((item) => item.key === "description").type,
    "richtext",
  );
  assert.equal(timeline.fields.find((item) => item.key === "image").type, "image");
});

test("testimonials relate to published works by slug", () => {
  const relation = field("testimonials", "projectSlug");
  assert.equal(relation.type, "relation");
  assert.equal(relation.collection, "works");
  assert.equal(relation.valueKey, "slug");
  assert.ok(relation.labelKey);

  const slugs = new Set(works.map((item) => item.slug));
  for (const item of testimonialsData) {
    if (!item.projectSlug) continue;
    assert.ok(slugs.has(item.projectSlug), `unknown project ${item.projectSlug}`);
  }
  assert.equal(field("testimonials", "rating").type, "rating");
  assert.equal(field("testimonials", "enabled").type, "boolean");
});

test("related works can be switched back to plain list order", () => {
  assert.equal(typeof schema.features["works.related"], "boolean");
  const source = readText("src/content/works.ts");
  assert.match(source, /featureEnabled\("works", "related"\)/);
});

test("multi-CV: main PDF kept, alternates added as PDF repeater", () => {
  const main = field("site", "resumeUrl");
  assert.equal(main.type, "file");
  assert.match(main.accept, /\.pdf/);
  assert.equal(main.folder, "public");

  const alternates = field("site", "resumes");
  assert.equal(alternates.type, "repeater");
  const keys = alternates.fields.map((item) => item.key);
  assert.deepEqual(keys, ["label", "file", "filename"]);
  const file = alternates.fields.find((item) => item.key === "file");
  assert.equal(file.type, "file");
  assert.match(file.accept, /application\/pdf/);
  assert.equal(file.folder, "public");

  assert.ok(field("site", "resumeLabel"), "main CV label must be editable");

  const siteSource = readText("src/content/site.ts");
  assert.match(siteSource, /resumeOptions/);
  assert.match(siteSource, /resumePages/);
  assert.match(siteSource, /isPdf/);

  const aboutStage = readText("src/components/home/AboutStage.tsx");
  assert.match(aboutStage, /resumeOptions/);
  assert.match(aboutStage, /showResumePicker/);
  assert.match(aboutStage, /loadPdfPreview\(resumeHref\)/);
  assert.match(aboutStage, /resumeDownloadName/);
});

test("list collections expose the labels Studio needs for item editing", () => {
  for (const item of schema.collections.filter((entry) => entry.type === "list")) {
    assert.ok(item.itemLabel, `${item.id} needs itemLabel`);
    assert.ok(
      item.fields.some((entry) => entry.key === item.itemLabel),
      `${item.id}.itemLabel must point to a field`,
    );
  }

  // Studio needs a stable unique key to duplicate, reorder and relate items.
  assert.ok(field("works", "slug"));
  assert.equal(field("testimonials", "featured").type, "boolean");
  assert.equal(field("certificates", "featured").type, "boolean");
  assert.equal(field("site", "socials").type, "repeater");
  assert.equal(field("site", "availabilityStatus").type, "select");
});

test("empty optional content keeps every new section hidden", () => {
  assert.ok(Array.isArray(testimonialsData));
  assert.ok(Array.isArray(certificatesData));
  // No invented testimonials, certificates, metrics or repo stats in content.
  for (const item of works) {
    for (const key of [
      "metrics",
      "timeline",
      "beforeImage",
      "afterImage",
      "challenge",
      "solution",
      "impact",
      "lessonsLearned",
      "repoUrl",
      "githubStats",
    ]) {
      assert.ok(!Object.hasOwn(item, key), `works.${key} must stay empty for ${item.slug}`);
    }
  }

  for (const file of [
    "src/components/home/Recognition.tsx",
    "src/components/work/ProjectMetrics.tsx",
    "src/components/work/ProjectTimeline.tsx",
    "src/components/work/WorkTestimonials.tsx",
    "src/components/work/BeforeAfterSlider.tsx",
  ]) {
    const source = readText(file);
    assert.match(source, /return null/, `${file} needs an empty guard`);
  }
});

test("GitHub stats handle success, rate limit and network failure", async () => {
  const github = await loadTsModule("src/lib/github.ts");
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () => ({
    ok: true,
    status: 200,
    headers: { get: () => null },
    json: async () => ({
      stargazers_count: 12,
      forks_count: 3,
      language: "TypeScript",
      pushed_at: "2026-01-02T03:04:05Z",
      html_url: "https://github.com/HHHAAAANNNNN/HHHAAAANNNNN.github.io",
    }),
  });
  const ok = await github.fetchRepoStats(
    "https://github.com/HHHAAAANNNNN/HHHAAAANNNNN.github.io",
  );
  assert.equal(ok.status, "ok");
  assert.equal(ok.stats.stars, 12);
  assert.equal(ok.stats.language, "TypeScript");

  globalThis.fetch = async () => ({
    ok: false,
    status: 403,
    headers: { get: () => "0" },
    json: async () => ({}),
  });
  const limited = await github.fetchRepoStats("https://github.com/o/rate-limited-repo");
  assert.equal(limited.status, "rate-limited");

  globalThis.fetch = async () => {
    throw new Error("offline");
  };
  const failed = await github.fetchRepoStats("https://github.com/o/offline-repo");
  assert.equal(failed.status, "error");

  const invalid = await github.fetchRepoStats("not a repository url");
  assert.equal(invalid.status, "error");

  globalThis.fetch = originalFetch;

  assert.deepEqual(github.parseRepoUrl("https://github.com/a/b.git"), {
    owner: "a",
    repo: "b",
  });
  assert.equal(github.parseRepoUrl("https://gitlab.com/a/b"), null);

  // Session cache prevents a second request for the same repository.
  const store = new Map();
  globalThis.window = {
    sessionStorage: {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
    },
  };
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return {
      ok: true,
      status: 200,
      headers: { get: () => null },
      json: async () => ({ stargazers_count: 1, forks_count: 0 }),
    };
  };
  await github.fetchRepoStats("https://github.com/cache/repo");
  const cached = await github.fetchRepoStats("https://github.com/cache/repo");
  assert.equal(calls, 1);
  assert.equal(cached.status, "ok");
  globalThis.fetch = originalFetch;
  delete globalThis.window;
});

test("static export settings and Pages workflow are unchanged", () => {
  const nextConfig = readText("next.config.ts");
  assert.match(nextConfig, /output:\s*"export"/);
  assert.match(nextConfig, /trailingSlash:\s*true/);
  assert.match(nextConfig, /unoptimized:\s*true/);
  assert.match(nextConfig, /NEXT_PUBLIC_BASE_PATH/);

  const workflow = readText(".github/workflows/deploy.yml");
  assert.match(workflow, /npm ci/);
  assert.match(workflow, /npm run build/);
  assert.match(workflow, /upload-pages-artifact/);
  assert.match(workflow, /deploy-pages/);
});

test("every work slug renders as a static page", () => {
  const page = readText("app/work/[slug]/page.tsx");
  assert.match(page, /generateStaticParams/);
  assert.match(page, /dynamicParams = false/);

  const outDir = path.join(root, "out");
  if (!fs.existsSync(outDir)) return;

  for (const item of works) {
    const file = path.join(outDir, "work", item.slug, "index.html");
    assert.ok(fs.existsSync(file), `missing static page ${file}`);
    const html = fs.readFileSync(file, "utf8");
    assert.ok(
      html.includes(item.title.slice(0, 24)),
      `${item.slug} html is missing its title`,
    );
    assert.ok(!/Testimonial test|fixture/i.test(html), "test fixture leaked into build");
  }
});
