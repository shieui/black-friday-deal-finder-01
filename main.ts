// Deal Radar — the Black Friday deal finder, handed in.
// Node 22, standard library only. This program copies the static site in
// app/ (and screenshots/, when the maker has added them) into the output
// directory and writes dossier.json there with the vendored make.fun
// library, using the same options the kit ships. It reads nothing outside
// this repository, makes no network calls, and writes the same bytes on
// every run, so the grader's two runs agree.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });

const outShots = join(outputDir, "screenshots");
mkdirSync(outShots, { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, outShots, { recursive: true });
}

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
const dossierPath = join(outputDir, "dossier.json");
writeFileSync(dossierPath, dossier);

// Second-pass verification: read the dossier back from disk and confirm
// it is well-formed before reporting success. Any failure exits non-zero
// with a clear message instead of silently finishing.
const fail = (message: string): never => {
  console.error(`verify: ${message}`);
  process.exit(1);
};

if (!existsSync(join(outputDir, "app", "index.html"))) {
  fail("app/index.html is missing from the output");
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(dossierPath, "utf8"));
} catch (err) {
  fail(`dossier.json does not parse as JSON (${(err as Error).message})`);
}
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("dossier.json is not a JSON object");
}
const doc = parsed as Record<string, unknown>;
if (typeof doc.schema !== "string" || doc.schema.length === 0) {
  fail("dossier.json has no schema string");
}
if (!Array.isArray(doc.images) || doc.images.length === 0) {
  fail("dossier.json has no images array");
}
if (
  typeof doc.cover !== "number" ||
  !Number.isInteger(doc.cover) ||
  doc.cover < 0 ||
  doc.cover >= (doc.images as unknown[]).length
) {
  fail("dossier.json cover is not a valid index into images");
}
if (typeof doc.text !== "string" || doc.text.length === 0) {
  fail("dossier.json has no text");
}

const outShotNames = existsSync(outShots) ? readdirSync(outShots) : [];
if (existsSync(shotsDir)) {
  if (outShotNames.length < 1 || outShotNames.length > 4) {
    fail(`screenshots/ holds ${outShotNames.length} images, expected 1-4`);
  }
} else if (outShotNames.length !== 0) {
  fail(`screenshots/ holds ${outShotNames.length} images but no source screenshots/ exists`);
}
