import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { loadTs } from "./helpers/load-ts.mjs";
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const works = read("src/content/data/works.json");
test("revision case studies have corrected duration, flow, documentation and supplied assets", () => {
  const requirements = [
    ["yolo-v4-plothole-detection", "Mar 2025 – Jan 2026", 4, 2],
    ["kominfo-meeting-room", "Apr – Nov 2025", 4, 2],
    ["go-commerce", "Feb – Mar 2026", 4, 0],
    ["nourish-hub", "Oct – Nov 2025", 3, 3],
    ["whatsapp-financial-tracker", "Dec 2027", 3, 0],
  ];
  for (const [slug, duration, steps, docs] of requirements) {
    const work = works.find((item) => item.slug === slug);
    assert.equal(work.duration, duration);
    assert.equal(work.howItWorks.length, steps);
    assert.equal(work.documentation.length, docs);
    assert.equal(work.body.at(-1).heading, "CONCLUSION");
    assert.equal(
      work.body.some((b) => b.type === "image"),
      false,
    );
    for (const image of [...(work.headerImages || []), ...work.documentation]) {
      assert.ok(existsSync("public" + image.src), image.src);
    }
    if (work.coverVideo?.src.startsWith("/"))
      assert.ok(existsSync("public" + work.coverVideo.src));
  }
  assert.equal(read("src/content/data/certificates.json").length, 18);
  assert.equal(read("src/content/data/story.json").gallery.length, 6);
});

test("Spendly commands are isolated, deterministic, and reset on fresh state", async () => {
  const { initialSpendlyState, runSpendlyCommand } = await loadTs(
    "src/lib/spendlyDemo.ts",
  );
  const untouched = runSpendlyCommand(initialSpendlyState, "/history");
  assert.equal(untouched.reply, "");
  const registered = runSpendlyCommand(initialSpendlyState, "/register");
  assert.equal(registered.state.registered, true);
  assert.match(registered.reply, /whitelist/);
  assert.match(
    runSpendlyCommand(registered.state, "/history").reply,
    /No recent history/,
  );
  const added = runSpendlyCommand(registered.state, "/add makan 10rb qris");
  assert.deepEqual(added.state.entries, [
    { category: "Makan", amount: 10000, method: "QRIS" },
  ]);
  assert.match(
    runSpendlyCommand(added.state, "/history").reply,
    /Makan.*10\.000.*QRIS/,
  );
  assert.match(runSpendlyCommand(added.state, "/info").reply, /15 permintaan/);
  assert.equal(initialSpendlyState.entries.length, 0);
  assert.equal(initialSpendlyState.registered, false);
});

test("portfolio covers share the editorial overlay and restore the original Spendly artwork", () => {
  const [first, kominfo, pelindo, go, nourish, spendly] = works;
  assert.equal(first.coverVideo.title, "AITUNANETRA");
  for (const project of [kominfo, go, nourish]) {
    assert.ok(project.coverVideo.title);
    assert.ok(project.headerImages.length);
    assert.ok(existsSync("public" + project.cover));
  }
  assert.equal(pelindo.cardTitle, "PELINDO");
  assert.ok(existsSync("public" + pelindo.cardCover));
  assert.equal(
    spendly.cover,
    "/images/works/whatsapp-financial-tracker-cover.svg",
  );
  assert.ok(existsSync("public" + spendly.cover));
  assert.equal(spendly.demoEnabled, true);
  assert.equal(spendly.headerImages.length, 2);
});
