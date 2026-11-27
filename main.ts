// Hearth entrypoint: hands the site in. Copies app/ and screenshots/ from
// this repository into the output directory and writes dossier.json with
// buildDossier from the kit's vendor/makefun-frontend.ts (unchanged).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const repoDir = new URL(".", import.meta.url).pathname;

// Fail loudly instead of handing in an empty site.
for (const need of ["app/index.html", "app/deals.js", "app/main.js"]) {
  if (!existsSync(join(repoDir, need))) {
    throw new Error(`missing required entry file: ${need}`);
  }
}
const shotDir = join(repoDir, "screenshots");
if (!existsSync(shotDir)) throw new Error("missing screenshots/ directory");

// /output may be a mount point in the grading sandbox: never remove it
// itself. Create it if needed and clear every stale entry inside it, so a
// rerun never leaves files from an older version behind.
mkdirSync(outDir, { recursive: true });
for (const stale of readdirSync(outDir)) {
  rmSync(join(outDir, stale), { recursive: true, force: true });
}

for (const dir of ["app", "screenshots"]) {
  const src = join(repoDir, dir);
  if (existsSync(src)) cpSync(src, join(outDir, dir), { recursive: true });
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

// Self-verify: the dossier must be exactly what buildDossier writes from
// the finished output directory, or the gate's dossier_matches row fails.
const rebuilt = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
if (!Buffer.from(dossier).equals(Buffer.from(rebuilt))) {
  throw new Error("dossier self-check failed: rebuild does not match");
}
console.log(`wrote ${outDir}/dossier.json (${dossier.length} bytes)`);
