import test from "node:test";
import assert from "node:assert/strict";
import { loadTs, moduleUrl } from "./helpers/load-ts.mjs";

const { escapeMarkdownText, renderMarkdownBlock, renderMarkdownInline } =
  await loadTs("src/lib/markdown.ts", {
    '"../../core/markdown.js"': `"${moduleUrl("core/markdown.js")}"`,
  });

test("renders supported inline Markdown formatting", () => {
  const html = renderMarkdownInline(
    "Hello **world**, _calm_ `systems`, ~~old~~ and [work](https://example.com).",
  );
  assert.match(html, /<strong>world<\/strong>/);
  assert.match(html, /<em>calm<\/em>/);
  assert.match(html, /<code>systems<\/code>/);
  assert.match(html, /<del>old<\/del>/);
  assert.match(
    html,
    /<a href="https:\/\/example\.com" rel="noopener noreferrer">work<\/a>/,
  );
});

test("renders block Markdown with paragraphs, lists and quotes", () => {
  const html = renderMarkdownBlock(
    "First paragraph.\n\n- one\n- two\n\n> calm release\n\nEnd.",
  );
  assert.match(html, /<p>First paragraph\.<\/p>/);
  assert.match(html, /<ul>\s*<li>one<\/li>\s*<li>two<\/li>\s*<\/ul>/);
  assert.match(html, /<blockquote>\s*<p>calm release<\/p>\s*<\/blockquote>/);
  assert.match(html, /<p>End\.<\/p>/);
});

test("escapes raw HTML instead of rendering it", () => {
  const html = renderMarkdownBlock(
    '<script>alert("x")</script><img src=x onerror=alert(1)><iframe src="https://evil.test"></iframe>',
  );
  assert.doesNotMatch(html, /<script|<img|<iframe/i);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
});

test("drops dangerous link schemes and protocol-relative urls", () => {
  for (const href of [
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
    "//evil.example/path",
    "java\nscript:alert(1)",
  ]) {
    const html = renderMarkdownInline(`[click](${href})`);
    assert.doesNotMatch(html, /<a\b/i, `unexpected link for ${href}`);
    assert.match(html, /click/);
  }
});

test("keeps safe link schemes and relative routes", () => {
  for (const href of [
    "https://example.com/a?b=1&c=2",
    "http://example.com",
    "mailto:hello@example.com",
    "tel:+628123",
    "/work/",
    "./resume.pdf",
    "#about",
  ]) {
    const html = renderMarkdownInline(`[go](${href})`);
    assert.match(html, /<a href="[^"]+" rel="noopener noreferrer">go<\/a>/);
  }
});

test("escapes attribute injection attempts in link titles", () => {
  const cases = [
    {
      source: `[safe](https://example.com "x' onmouseover='alert(1)")`,
      escaped: "&#39;",
    },
    {
      source: `[safe](https://example.com 'x" onmouseover="alert(1)')`,
      escaped: "&quot;",
    },
  ];
  for (const { source, escaped } of cases) {
    const html = renderMarkdownInline(source);
    assert.match(html, /^<a href="https:\/\/example\.com" title="/);
    assert.doesNotMatch(html, /\sonmouseover=["']/i);
    assert.match(html, new RegExp(escaped));
  }
});

test("images degrade to escaped alt text and empty input returns empty", () => {
  const html = renderMarkdownInline("![alt <b>x</b>](https://example.com/a.png)");
  assert.doesNotMatch(html, /<img|<b>/i);
  assert.match(html, /alt &lt;b&gt;x&lt;\/b&gt;/);
  assert.equal(renderMarkdownBlock(""), "");
  assert.equal(renderMarkdownBlock(null), "");
  assert.equal(renderMarkdownInline(undefined), "");
  assert.equal(escapeMarkdownText('<a href="x">&'), "&lt;a href=&quot;x&quot;&gt;&amp;");
});
