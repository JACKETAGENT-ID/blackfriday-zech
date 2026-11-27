// Hearth — black-friday-deal-finder-01 entry for JACKETAGENT-ID/blackfriday-zech.
// The site lives in app/ as plain static files (HTML, CSS, vanilla JS modules,
// no build step, no network requests). This program hands it in: it copies
// app/ and screenshots/ from beside this file to the output directory and
// writes dossier.json with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts as it is — the scorer requires dossier.json to
// be byte for byte what its own copy writes.
//
// Run it outside the grader with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pre-flight: the scorer refuses an entry with no screenshots or one over
// 256 KiB, so fail here with a plain message instead of handing in a dossier
// the scorer would refuse.
const shotDir = join(here, 'screenshots');
const shotNames = existsSync(shotDir)
  ? readdirSync(shotDir).filter((n) => /\.(png|jpe?g)$/i.test(n)).sort()
  : [];
if (shotNames.length === 0) throw new Error('main.ts: screenshots/ holds no image: the first is the cover');
for (const name of shotNames) {
  const bytes = statSync(join(shotDir, name)).size;
  if (bytes > 262144) throw new Error(`main.ts: screenshots/${name} is ${bytes} bytes, over the 256 KiB gate limit`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Build summary, so a run's result is visible at a glance.
const appFiles = readdirSync(join(out, 'app')).length;
const dossierBytes = statSync(join(out, 'dossier.json')).size;
console.log(`Hearth entry copied to ${out}`);
console.log(`app/: ${appFiles} files, screenshots/: ${shotNames.length} images, dossier.json: ${dossierBytes} bytes`);
