// NusaData R4 navy — entry program untuk bounty statistik nasional.
//
// Menyerahkan situs: menyalin app/ dan screenshots/ dari samping file ini
// ke direktori output dan menulis /output/dossier.json dengan library make.fun
// yang di-vendor (vendor/makefun-frontend.ts, tidak disentuh). Node 22,
// standard library saja, tanpa network, tanpa membaca environment selain
// MAKEFUN_OUTPUT_DIR.
//
// Root repo diambil dari lokasi file ini (bukan dari working directory),
// karena grader menjalankan `node /bot/main.ts` dari working directory lain.
// Setiap output dibuat readable (0644/0755) agar scorer yang berjalan
// sebagai user lain bisa membacanya.
//
// Cek lokal:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Jalankan dua kali dan bandingkan outputnya: kedua run harus menulis
// byte yang sama persis.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Root repo adalah direktori yang memegang file ini; direktori output adalah
// /output di grader, atau MAKEFUN_OUTPUT_DIR di luar grader.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Setiap output harus bisa dibaca semua user: scorer mengumpulkan output
// sebagai user lain, jadi file mendapat mode 0644 dan direktori 0755
// setelah disalin.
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

// Output lama tidak dihapus di sini: di grader, /output adalah mount yang
// tidak boleh dihapus (rmSync di mount point gagal); di grader /output
// selalu kosong, jadi tidak ada file basi. Lokal, hapus out dir manual
// sebelum menjalankan bila perlu.
mkdirSync(outDir, { recursive: true });

// Situsnya sendiri: file statis biasa, tanpa build step.
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

// Screenshot situs yang sedang berjalan; yang pertama menurut nama adalah cover.
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

makeReadable(outDir);

// Dossier yang dibaca judge: screenshot, file dan byte first load, dan
// source situs, seperti yang ditulis library yang di-vendor. Caps di bawah
// adalah batas scorer sendiri untuk bounty ini.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
