// NusaData: salin app/ + screenshots/ ke /output, lalu tulis /output/dossier.json.
// Output lama tidak dihapus di sini: di grader, /output adalah mount yang tidak boleh dihapus.
// Dua kali jalan menulis byte yang identik (buildDossier deterministik).
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const OUT = "/output";
mkdirSync(OUT, { recursive: true });
cpSync("app", `${OUT}/app`, { recursive: true });
if (existsSync("screenshots")) {
  cpSync("screenshots", `${OUT}/screenshots`, { recursive: true });
}

const dossier = buildDossier(OUT, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(`${OUT}/dossier.json`, dossier);
