// NusaData: server statis kecil (node stdlib saja) untuk langkah screenshot.
// Menjalankan: node serve.ts [port] — menyajikan app/ di http://localhost:<port>/.
// Tanpa network keluar, tanpa build.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const APP = new URL("./app/", import.meta.url).pathname;
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 8080);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost/");
  let path = decodeURIComponent(url.pathname);
  if (path === "/") path = "/index.html";
  const file = join(APP, path);
  if (!file.startsWith(APP) || !existsSync(file)) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("not found");
    return;
  }
  const type = TYPES[extname(file)] ?? "application/octet-stream";
  res.writeHead(200, { "content-type": type });
  res.end(readFileSync(file));
});

server.listen(PORT, () => {
  console.log(`NusaData di http://localhost:${PORT}/ (app/ dari ${APP})`);
});

process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});
