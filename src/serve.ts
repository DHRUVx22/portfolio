import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { extname } from "node:path";

const files = new Set(readdirSync("dist"));
const mime: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain",
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
};
const port = Number(process.env.PORT ?? 3000);
createServer((req, res) => {
  const path = req.url?.split("?")[0];
  const file = path === "/" ? "index.html" : path?.slice(1);
  if (!file || !files.has(file)) {
    res.writeHead(404).end("Not found");
    return;
  }
  res.writeHead(200, {
    "Content-Type": mime[extname(file)] ?? "application/octet-stream",
    "Cache-Control": "no-store",
  });
  res.end(readFileSync("dist/" + file));
}).listen(port, "127.0.0.1", () =>
  console.log("Portfolio at http://127.0.0.1:" + port)
);
