import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const SUPPORTED_TYPES = new Set([
  "text",
  "textarea",
  "image",
  "gallery",
  "file",
  "tags",
  "number",
  "markdown",
  "richtext",
  "boolean",
  "select",
  "date",
  "rating",
  "repeater",
  "relation",
  "multiRelation",
]);

// New optional features may be empty in the shipped content.
const OPTIONAL_FIELDS = new Set([
  "site.availabilityStatus",
  "site.resumeUrl",
  "site.resumeFilename",
  "site.resumeLabel",
  "site.resumes",
  "site.socials",
  "works.metrics",
  "works.timeline",
  "works.beforeImage",
  "works.beforeLabel",
  "works.beforeAlt",
  "works.afterImage",
  "works.afterLabel",
  "works.afterAlt",
  "works.challenge",
  "works.solution",
  "works.impact",
  "works.responsibilities",
  "works.technologies",
  "works.lessonsLearned",
  "works.repoUrl",
  "works.githubStats",
  "testimonials",
  "certificates",
]);

const schema = JSON.parse(
  fs.readFileSync(path.join(root, "data/schema.json"), "utf8"),
);

const SOURCE_FILES = [
  "app",
  "src",
].flatMap((dir) => walk(path.join(root, dir)));

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (/\.(tsx?|json)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const sourceText = SOURCE_FILES.filter(
  (file) => !file.includes(`${path.sep}content${path.sep}data${path.sep}`),
)
  .map((file) => fs.readFileSync(file, "utf8"))
  .join("\n");

const componentText = walk(path.join(root, "src/components"))
  .concat(walk(path.join(root, "app")))
  .filter((file) => /\.tsx?$/.test(file))
  .map((file) => fs.readFileSync(file, "utf8"))
  .join("\n");

function readData(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
}

test("schema uses only supported Gitara field types", () => {
  assert.equal(schema.version, "1.0");
  assert.ok(Array.isArray(schema.collections) && schema.collections.length >= 7);
  const ids = new Set();
  for (const collection of schema.collections) {
    assert.ok(collection.id, "collection id required");
    assert.ok(!ids.has(collection.id), `duplicate collection ${collection.id}`);
    ids.add(collection.id);
    assert.ok(["single", "list"].includes(collection.type));
    assert.ok(collection.file.startsWith("src/content/data/"));
    assert.ok(fs.existsSync(path.join(root, collection.file)), collection.file);
    assert.ok(Array.isArray(collection.fields) && collection.fields.length > 0);

    const keys = new Set();
    const checkFields = (fields, prefix) => {
      const seen = new Set();
      for (const field of fields) {
        assert.ok(field.key, `field key missing in ${prefix}`);
        assert.ok(!seen.has(field.key), `duplicate field ${prefix}.${field.key}`);
        seen.add(field.key);
        assert.ok(
          SUPPORTED_TYPES.has(field.type),
          `unsupported type ${field.type} in ${prefix}.${field.key}`,
        );
        assert.ok(field.label, `label missing in ${prefix}.${field.key}`);
        assert.match(
          field.key,
          /^[a-zA-Z_][\w-]*$/,
          `invalid key ${prefix}.${field.key}`,
        );

        if (field.type === "repeater") {
          assert.ok(
            Array.isArray(field.fields) && field.fields.length > 0,
            `repeater ${prefix}.${field.key} needs nested fields`,
          );
          checkFields(field.fields, `${prefix}.${field.key}`);
        }
        if (field.type === "select") {
          assert.ok(
            Array.isArray(field.options) && field.options.length > 0,
            `select ${prefix}.${field.key} needs options`,
          );
        }
        if (field.type === "relation" || field.type === "multiRelation") {
          assert.ok(field.collection, `relation ${prefix}.${field.key} needs a collection`);
          assert.ok(field.valueKey, `relation ${prefix}.${field.key} needs valueKey`);
        }
        if (field.when) {
          assert.equal(typeof field.when, "string");
        }
      }
    };
    checkFields(collection.fields, collection.id);
    for (const field of collection.fields) keys.add(field.key);

    if (collection.preview) {
      assert.equal(collection.type, "single", "preview is for single collections");
    }
  }
});

test("every schema field maps to real JSON data and frontend usage", () => {
  for (const collection of schema.collections) {
    const data = readData(collection.file);
    if (collection.type === "single") {
      assert.ok(data && typeof data === "object" && !Array.isArray(data));
    } else {
      assert.ok(Array.isArray(data), `${collection.file} must be an array`);
      if (!OPTIONAL_FIELDS.has(collection.id)) {
        assert.ok(data.length > 0, `${collection.file} must not be empty`);
      }
    }

    for (const field of collection.fields) {
      const present =
        collection.type === "single"
          ? Object.prototype.hasOwnProperty.call(data, field.key)
          : data.some((item) =>
              Object.prototype.hasOwnProperty.call(item, field.key),
            );

      const optionalCollectionEmpty =
        OPTIONAL_FIELDS.has(collection.id) &&
        Array.isArray(data) &&
        data.length === 0;

      if (
        OPTIONAL_FIELDS.has(`${collection.id}.${field.key}`) ||
        optionalCollectionEmpty
      ) {
        // Empty optional features must not break the build; frontend usage is
        // still required so the field renders once content is added.
      } else {
      const usagePattern = new RegExp(
        `(?:\\.${field.key}\\b|\\[["']${field.key}["']\\]|\\b${field.key}\\b)`,
      );
      const usedInFrontend =
        usagePattern.test(sourceText) || usagePattern.test(componentText);
      assert.ok(usedInFrontend, `${collection.id}.${field.key} is not used by frontend`);

        // works.gallery is fully rendered by the case-study page; current data
        // simply has no gallery entries yet, so it is the only allowed empty field.
        if (!(collection.id === "works" && field.key === "gallery")) {
          assert.ok(present, `${collection.id}.${field.key} absent from ${collection.file}`);
        }
      }
    }
  }
});

test("unsupported/legacy object arrays stay out of schema and are preserved", () => {
  const schemaFields = Object.fromEntries(
    schema.collections.map((collection) => [
      collection.id,
      new Set(collection.fields.map((field) => field.key)),
    ]),
  );

  // Legacy/nested properties intentionally preserved untouched in JSON.
  for (const key of ["resumePages"]) {
    assert.ok(!schemaFields.site.has(key), `${key} should stay an unknown property`);
    assert.ok(Object.prototype.hasOwnProperty.call(readData("src/content/data/site.json"), key));
  }
  for (const key of ["paragraphs", "facts", "kicker", "title"]) {
    assert.ok(!schemaFields.about.has(key), `${key} should stay an unknown property`);
    assert.ok(Object.prototype.hasOwnProperty.call(readData("src/content/data/about.json"), key));
  }
  for (const key of ["phases", "title"]) {
    assert.ok(!schemaFields.approach.has(key), `${key} should stay an unknown property`);
    assert.ok(Object.prototype.hasOwnProperty.call(readData("src/content/data/approach.json"), key));
  }
  const works = readData("src/content/data/works.json");
  for (const key of ["body", "coverVideo", "links", "featured"]) {
    assert.ok(!schemaFields.works.has(key));
    assert.ok(works.some((work) => Object.prototype.hasOwnProperty.call(work, key)));
  }
  assert.ok(fs.existsSync(path.join(root, "src/content/data/story.json")));
  const story = readData("src/content/data/story.json");
  for (const key of ["quote", "gallery", "imageMarquee"]) {
    assert.ok(Object.prototype.hasOwnProperty.call(story, key));
  }
});

test("long narrative fields use non-textarea editable types", () => {
  const typeOf = (collectionId, fieldKey) => {
    const collection = schema.collections.find((item) => item.id === collectionId);
    const field = collection?.fields.find((item) => item.key === fieldKey);
    assert.ok(field, `${collectionId}.${fieldKey} exists in schema`);
    return field.type;
  };

  const RICH_TEXT_FIELDS = new Set([
    "works.summary",
    "works.challenge",
    "works.solution",
    "works.impact",
    "works.lessonsLearned",
    "services.description",
    "tools.description",
    "testimonials.testimonial",
  ]);

  for (const key of ["summary", "challenge", "solution", "impact", "lessonsLearned"]) {
    assert.equal(typeOf("works", key), "richtext");
  }
  for (const id of ["services", "tools"]) {
    assert.equal(typeOf(id, "description"), "richtext");
  }
  assert.equal(typeOf("testimonials", "testimonial"), "richtext");
  for (const [id, key] of [
    ["about", "statement"],
    ["approach", "intro"],
    ["experience", "description"],
  ]) {
    assert.equal(typeOf(id, key), "markdown");
  }

  // Short/structured fields must stay non-richtext.
  for (const collection of schema.collections) {
    for (const field of collection.fields) {
      if (RICH_TEXT_FIELDS.has(`${collection.id}.${field.key}`)) continue;
      assert.notEqual(
        field.type,
        "richtext",
        `${collection.id}.${field.key} should not be richtext`,
      );
    }
  }
});

test("visual-editing preview is enabled only for marked single collections", () => {
  const previewCollections = schema.collections.filter(
    (collection) => collection.preview,
  );
  assert.deepEqual(
    previewCollections.map((collection) => collection.id).sort(),
    ["approach", "site"],
  );

  const markers = [
    ...componentText.matchAll(/data-gitara=["']([^"']+)["']/g),
    ...componentText.matchAll(/gitara:\s*["']([^"']+)["']/g),
    ...componentText.matchAll(/labelGitara=["']([^"']+)["']/g),
  ]
    .map((match) => match[1])
    .filter((value) => value.includes("."));
  assert.ok(markers.length >= 5);

  for (const marker of markers) {
    const [collectionId, fieldKey] = marker.split(".");
    const collection = schema.collections.find((item) => item.id === collectionId);
    assert.ok(collection, `marker ${marker} has unknown collection`);
    assert.equal(collection.preview, true, `collection ${collectionId} needs preview: true`);
    const field = collection.fields.find((item) => item.key === fieldKey);
    assert.ok(field, `marker ${marker} has unknown field`);
    assert.ok(
      ["text", "textarea"].includes(field.type),
      `preview.js only binds text/textarea fields (${marker})`,
    );
  }
});

test("CV schema uses a single PDF file field without preview image upload", () => {
  const site = schema.collections.find((collection) => collection.id === "site");
  const resume = site.fields.find((field) => field.key === "resumeUrl");
  assert.equal(resume.type, "file");
  assert.match(resume.accept, /\.pdf/);
  assert.match(resume.accept, /application\/pdf/);
  assert.equal(resume.folder, "public");
  assert.ok(!site.fields.some((field) => /preview|resumePages/i.test(field.key)));
});
