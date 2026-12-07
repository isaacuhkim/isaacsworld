#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-3000}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js is required to run dev.sh." >&2
  exit 1
fi

exec node - "$ROOT_DIR" "$PORT" <<'NODE'
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(process.argv[2]);
const port = Number(process.argv[3]) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
};

const LIVE_RELOAD_SNIPPET = `
<script>
(() => {
  const es = new EventSource("/__live-reload");
  es.onmessage = (event) => {
    if (event.data === "reload") window.location.reload();
  };
  es.onerror = () => {
    // EventSource reconnects automatically if the dev server restarts
  };
})();
</script>
`;

const clients = new Set();

function broadcastReload(changedFile) {
  const timestamp = new Date().toLocaleTimeString("en-GB", { hour12: false });
  console.log(`[${timestamp}] Changed: ${changedFile} -> reloading (${clients.size} client${clients.size === 1 ? "" : "s"})`);
  for (const res of clients) {
    res.write("data: reload\n\n");
  }
}

function sendNotFound(res) {
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
  res.end("404 Not Found");
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/__live-reload") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-store",
      Connection: "keep-alive",
    });
    res.write(": connected\n\n");
    clients.add(res);

    const heartbeat = setInterval(() => {
      res.write(": ping\n\n");
    }, 25000);

    req.on("close", () => {
      clearInterval(heartbeat);
      clients.delete(res);
    });
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("400 Bad Request");
    return;
  }

  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const filePath = path.resolve(rootDir, relativePath);

  if (filePath !== rootDir && !filePath.startsWith(rootDir + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr) return sendNotFound(res);

    const targetPath = stats.isDirectory() ? path.join(filePath, "index.html") : filePath;

    fs.readFile(targetPath, (readErr, data) => {
      if (readErr) return sendNotFound(res);

      const ext = path.extname(targetPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";

      if (ext === ".html") {
        let html = data.toString("utf8");
        if (html.includes("</body>")) {
          html = html.replace("</body>", `${LIVE_RELOAD_SNIPPET}</body>`);
        } else {
          html += LIVE_RELOAD_SNIPPET;
        }
        res.writeHead(200, {
          "Content-Type": contentType,
          "Cache-Control": "no-store",
        });
        res.end(html);
        return;
      }

      res.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
      });
      res.end(data);
    });
  });
});

// Watch project files recursively and debounce rapid editor saves
let debounceTimer = null;
const watcher = fs.watch(rootDir, { recursive: true }, (_eventType, filename) => {
  if (!filename) return;
  const normalized = filename.replace(/\\/g, "/");
  const base = path.basename(normalized);

  if (
    base.startsWith(".") ||
    normalized.startsWith(".git/") ||
    normalized.includes("/.") ||
    base === "dev.sh" ||
    base.endsWith("~") ||
    base.endsWith(".swp")
  ) {
    return;
  }

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => broadcastReload(normalized), 80);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the existing process or run: PORT=3001 ./dev.sh`);
  } else {
    console.error(err);
  }
  process.exit(1);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Live-reload server running at http://localhost:${port}`);
  console.log(`Watching ${rootDir} for changes... (Ctrl+C to stop)`);
});

function shutdown() {
  watcher.close();
  for (const res of clients) {
    res.end();
  }
  clients.clear();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 500).unref();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
NODE
