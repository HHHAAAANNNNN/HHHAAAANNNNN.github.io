import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "porto-test-ts-"));

/**
 * Load a small TypeScript helper in Node >=20.19 without relying on Node's
 * experimental TypeScript stripping. Uses the existing `typescript` devDependency.
 */
export function loadTs(relativePath, replacements = {}) {
  const sourcePath = path.join(root, relativePath);
  const source = fs.readFileSync(sourcePath, "utf8");
  let output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  for (const [from, to] of Object.entries(replacements)) {
    output = output.replaceAll(from, to);
  }

  const outFile = path.join(
    tempDir,
    `${relativePath.replace(/[\\/]/g, "_").replace(/\.ts$/, "")}.mjs`,
  );
  fs.writeFileSync(outFile, output);
  return import(pathToFileURL(outFile).href);
}

export function moduleUrl(relativePath) {
  return pathToFileURL(path.join(root, relativePath)).href;
}
