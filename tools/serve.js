#!/usr/bin/env node
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT) || 3002;
const HOST = "0.0.0.0";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  const hostHeader = req.headers.host || `localhost:${PORT}`;
  let reqPath = "";
  try {
    reqPath = decodeURIComponent(new URL(req.url, `http://${hostHeader}`).pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("400 Bad Request");
    return;
  }

  // Rewrite rules for static app
  if (reqPath === "/" || reqPath === "/marketplace" || reqPath === "/web") {
    reqPath = "/web/index.html";
  } else if (reqPath.startsWith("/web/templates/")) {
    reqPath = reqPath.slice(4); // map /web/templates/... to /templates/...
  } else if (
    reqPath.startsWith("/assets/") ||
    reqPath === "/app.css" ||
    reqPath === "/tokens.css" ||
    reqPath === "/app.js" ||
    reqPath === "/catalog.js" ||
    reqPath === "/engine.js"
  ) {
    reqPath = `/web${reqPath}`;
  }

  const filePath = path.join(root, reqPath);

  // Security: prevent directory traversal outside repository root
  if (!filePath.startsWith(root)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("403 Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end(`404 Not Found: ${reqPath}`);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache",
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    process.stderr.write(`\n❌ Erreur: Le port ${PORT} est déjà utilisé par un autre processus.\n`);
    process.stderr.write(`Définissez un autre port avec PORT=3001 node tools/serve.js\n`);
  } else {
    process.stderr.write(`\n❌ Erreur serveur: ${err.message}\n`);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  process.stdout.write(`\n============================================================\n`);
  process.stdout.write(`🚀 ReadMy Web Marketplace actif et accessible sur :\n`);
  process.stdout.write(`👉 http://localhost:${PORT}/\n`);
  process.stdout.write(`👉 http://127.0.0.1:${PORT}/\n`);
  process.stdout.write(`============================================================\n\n`);
});
