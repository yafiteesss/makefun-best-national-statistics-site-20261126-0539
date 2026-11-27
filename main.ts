// StatNusa hand-in (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files, no build
// step, nothing loaded over the network. This program hands it in: it copies
// app/ and screenshots/ into the output directory and writes dossier.json,
// the summary the judge reads (screenshots, first-load bytes, and source),
// using the vendored make.fun dossier library. Leave
// vendor/makefun-frontend.ts untouched: the scorer rebuilds the dossier with
// its own copy and requires the two to match byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL("./", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's own caps (from the kit's gate): the text cap shapes the
// dossier's bytes; the others refuse an entry the scorer would refuse —
// more than 4 screenshots or one over 256 KiB, more than 993 entries in
// app/ or 16 MiB of app files. app/, screenshots/ and dossier.json share
// the platform's 1,000-entry / 64 MiB output cap, so app/ leaves room.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(outDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), shotsDir, { recursive: true });
}

writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, DOSSIER_OPTIONS));
