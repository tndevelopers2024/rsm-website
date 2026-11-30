/**
 * Hostinger Node.js entry point.
 * Wraps the Vercel-style fetch-handler API and serves the Vite SPA static files.
 *
 * Run (after build):  node dist-server/server.js
 * Or set this as the entry point in Hostinger hPanel → Node.js.
 */
import { readFileSync } from "node:fs";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Load .env file manually so it works with both `tsx watch` and compiled `node`
try {
  const envFile = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(envFile)) {
    const lines = readFileSync(envFile, "utf8").split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 0) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      process.env[key] = val; // overwrite to ensure updated values take effect immediately
    }
  }
} catch { /* no .env file — env vars must be set externally (production) */ }

import handler from "./api/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In production, server is at dist-server/server.js and static files are at dist/ or ../dist/
const resolveStaticDir = () => {
  const p1 = path.resolve(process.cwd(), "dist");
  if (fs.existsSync(p1)) return p1;
  const p2 = path.resolve(__dirname, "../dist");
  if (fs.existsSync(p2)) return p2;
  const p3 = path.resolve(__dirname, "dist");
  return p3;
};

const STATIC_DIR = resolveStaticDir();

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js":   "application/javascript",
  ".mjs":  "application/javascript",
  ".css":  "text/css",
  ".json": "application/json",
  ".png":  "image/png",
  ".jpg":  "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg":  "image/svg+xml",
  ".ico":  "image/x-icon",
  ".woff": "font/woff",
  ".woff2":"font/woff2",
  ".ttf":  "font/ttf",
  ".webp": "image/webp",
  ".txt":  "text/plain",
};

const PORT = Number(process.env.PORT || 3001);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
  const pathname = url.pathname;

  // ── API routes → forward to the Vercel-style fetch handler ──────────────
  if (pathname.startsWith("/api/")) {
    // Collect body
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = Buffer.concat(chunks);

    // Build a Web API Request for the handler
    const webReq = new Request(`http://localhost:${PORT}${req.url}`, {
      method: req.method ?? "GET",
      headers: req.headers as HeadersInit,
      body: req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS" ? body : undefined,
    });

    try {
      const webRes = await handler.fetch(webReq);
      res.writeHead(webRes.status, Object.fromEntries(webRes.headers.entries()));
      const buf = await webRes.arrayBuffer();
      res.end(Buffer.from(buf));
    } catch (err) {
      console.error("API error:", err);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Internal server error" }));
    }
    return;
  }

  // ── Static file serving ──────────────────────────────────────────────────
  // Strip leading slash and resolve inside STATIC_DIR
  const relPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.join(STATIC_DIR, relPath);

  // Security: prevent path traversal
  if (!filePath.startsWith(STATIC_DIR)) {
    res.writeHead(403); res.end("Forbidden"); return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] ?? "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  } else {
    // SPA fallback — serve index.html if it exists, otherwise show helpful message in dev
    const index = path.join(STATIC_DIR, "index.html");
    if (fs.existsSync(index)) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      fs.createReadStream(index).pipe(res);
    } else {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(`
        <!DOCTYPE html>
        <html>
          <body style="font-family:sans-serif;padding:32px;line-height:1.6;color:#1e293b;background:#f8fafc">
            <h2 style="color:#0f172a">RSM API Server Running (Port ${PORT})</h2>
            <p>API endpoints are active and ready at <code>/api/*</code>.</p>
            <p style="color:#64748b">In development, frontend runs separately via Vite on <code>http://localhost:5173</code>.</p>
          </body>
        </html>
      `);
    }
  }
});

server.listen(PORT, () => {
  console.log(`RSM Portal running on port ${PORT}`);
});
