// NusaData — the entry program for the make.fun national-statistics bounty.
//
// It hands the site in: copies app/ and screenshots/ from beside this file
// into the output directory and writes /output/dossier.json with the vendored
// make.fun library (vendor/makefun-frontend.ts, untouched). Node 22, standard
// library only, no network, no environment reads beyond MAKEFUN_OUTPUT_DIR.
//
// Run it locally to check the hand-in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice and compare the two outputs: both runs must write the same bytes.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory holding this file; the output directory
// is /output inside the grader, or MAKEFUN_OUTPUT_DIR outside it.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Every output must be readable by every user: the scorer collects the
// outputs as another user than the one this program runs as, so files get
// mode 0644 and directories 0755 after the copy.
function makeReadable(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) {
      chmodSync(path, 0o755);
      makeReadable(path);
    } else {
      chmodSync(path, 0o644);
    }
  }
}

mkdirSync(outDir, { recursive: true });

// The site itself: plain static files, no build step.
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

// The screenshots of the site running, first by name is the cover.
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

makeReadable(outDir);

// The dossier the judge reads: the screenshots, the first load's files and
// bytes, and the site's source, as the vendored library writes them. The
// caps below are the scorer's own limits for this bounty.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
