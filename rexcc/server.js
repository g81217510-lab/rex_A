const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const http = require("http");
const { URL } = require("url");

const PORT = Number(process.env.PORT || 8000);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const UPLOADS_DIR = path.join(ROOT, "uploads");
const MAX_JSON_BODY = 2 * 1024 * 1024;

function ensureDirs() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
}

function pbkdf2Hash(passcode, saltBase64) {
  const salt = saltBase64 ? Buffer.from(saltBase64, "base64") : crypto.randomBytes(16);
  const hash = crypto.pbkdf2Sync(passcode, salt, 210000, 32, "sha256");
  return { salt: salt.toString("base64"), hash: hash.toString("base64") };
}

function timingSafeEqual(a, b) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

const AUTH_PATH = path.join(DATA_DIR, "auth.json");
const SITE_PATH = path.join(DATA_DIR, "site.json");

function loadAuth() {
  const auth = readJson(AUTH_PATH);
  if (auth && typeof auth.salt === "string" && typeof auth.hash === "string") return auth;
  const initialPasscode = String(process.env.REX_INITIAL_PASSCODE || "REX2026");
  const initial = pbkdf2Hash(initialPasscode);
  writeJson(AUTH_PATH, initial);
  return initial;
}

function verifyPasscode(passcode) {
  const auth = loadAuth();
  const computed = pbkdf2Hash(passcode, auth.salt);
  return timingSafeEqual(Buffer.from(computed.hash, "base64"), Buffer.from(auth.hash, "base64"));
}

function changePasscode(newPasscode) {
  const next = pbkdf2Hash(newPasscode);
  writeJson(AUTH_PATH, next);
}

function loadSite() {
  const site = readJson(SITE_PATH);
  if (site) return site;
  const initial = {
    contact: { email: "hello@rex.dev", phone: "+966500000000" },
    services: [
      {
        id: "s1",
        title: { ar: "تصميم واجهات بهوية خاصة", en: "Brand-led UI design" },
        desc: { ar: "واجهة متناسقة مع هويتك وتفاصيل ترفع حضورك.", en: "A UI aligned with your identity and crafted details." }
      },
      {
        id: "s2",
        title: { ar: "برمجة خفيفة وسريعة", en: "Fast & clean development" },
        desc: { ar: "تنفيذ بدون تعقيد مع اهتمام بالأداء.", en: "A simple build that stays fast and reliable." }
      },
      {
        id: "s3",
        title: { ar: "تخصيص كامل للأقسام", en: "Section customization" },
        desc: { ar: "أقسام مرنة حسب احتياجك وهدفك.", en: "Flexible sections based on your goals." }
      },
      {
        id: "s4",
        title: { ar: "صفحة أعمال قابلة للتحديث", en: "Update-friendly work section" },
        desc: { ar: "تنظيم المعروضات بطريقة سهلة وواضحة.", en: "A clear layout for showcasing projects." }
      }
    ],
    work: [
      {
        id: "w1",
        tag: { ar: "صورة", en: "Image" },
        title: { ar: "صفحة مشروع مخصص", en: "Custom project page" },
        desc: { ar: "يمكن تحويل هذا العنصر إلى فيديو مباشرةً عند إضافة رابط صالح.", en: "This tile can be switched to video later by adding a valid URL." },
        imageUrl: "/rex_log.png"
      }
    ]
  };
  writeJson(SITE_PATH, initial);
  return initial;
}

function sanitizeSite(site) {
  return {
    contact: site.contact,
    services: site.services,
    work: site.work
  };
}

const sessions = new Map();
const SESSION_COOKIE = "rex_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  header.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (!k) return;
    out[k] = decodeURIComponent(v);
  });
  return out;
}

function setCookie(res, name, value, opts) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  if (opts?.httpOnly) parts.push("HttpOnly");
  if (opts?.sameSite) parts.push(`SameSite=${opts.sameSite}`);
  if (opts?.secure) parts.push("Secure");
  if (opts?.path) parts.push(`Path=${opts.path}`);
  if (typeof opts?.maxAge === "number") parts.push(`Max-Age=${opts.maxAge}`);
  res.setHeader("Set-Cookie", parts.join("; "));
}

function createSession(res) {
  const token = crypto.randomBytes(24).toString("hex");
  sessions.set(token, { expiresAt: Date.now() + SESSION_TTL_MS });
  setCookie(res, SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "Strict",
    secure: process.env.REX_SECURE_COOKIES === "1",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000)
  });
}

function clearSession(res) {
  setCookie(res, SESSION_COOKIE, "", { httpOnly: true, sameSite: "Strict", secure: process.env.REX_SECURE_COOKIES === "1", path: "/", maxAge: 0 });
}

function getSession(req) {
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;
  const session = sessions.get(token);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return { token };
}

function originGuard(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = req.headers.host;
  try {
    const url = new URL(origin);
    if (url.host !== host) return false;
  } catch {
    return false;
  }
  return true;
}

ensureDirs();
loadAuth();
loadSite();

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(body);
}

function sendText(res, status, text) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(text);
}

function safeJoin(root, urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const clean = decoded.replaceAll("\\", "/");
  const joined = path.join(root, clean);
  const resolved = path.resolve(joined);
  const rootResolved = path.resolve(root);
  if (!resolved.startsWith(rootResolved)) return null;
  return resolved;
}

function getMime(ext) {
  const map = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".svg": "image/svg+xml"
  };
  return map[ext.toLowerCase()] || "application/octet-stream";
}

function serveFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) return sendText(res, 404, "Not found");
    res.statusCode = 200;
    res.setHeader("Content-Type", getMime(path.extname(filePath)));
    if (filePath.endsWith(".html")) res.setHeader("Cache-Control", "no-store");
    res.end(data);
  });
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("too_large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function parseJsonBody(req) {
  return readBody(req, MAX_JSON_BODY).then((buf) => {
    if (!buf.length) return {};
    return JSON.parse(buf.toString("utf8"));
  });
}

function requireAuth(req, res) {
  const session = getSession(req);
  if (!session) {
    sendJson(res, 401, { error: "unauthorized" });
    return null;
  }
  return session;
}

function isAllowedImageMime(mime) {
  return ["image/png", "image/jpeg", "image/webp", "image/gif"].includes(mime);
}

function extFromMime(mime) {
  if (mime === "image/png") return ".png";
  if (mime === "image/webp") return ".webp";
  if (mime === "image/gif") return ".gif";
  return ".jpg";
}

function saveDataUrl(dataUrl) {
  const m = /^data:([^;]+);base64,(.+)$/.exec(String(dataUrl || ""));
  if (!m) return null;
  const mime = m[1];
  if (!isAllowedImageMime(mime)) return null;
  const bin = Buffer.from(m[2], "base64");
  if (!bin.length || bin.length > 6 * 1024 * 1024) return null;
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${extFromMime(mime)}`;
  const full = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(full, bin);
  return `/uploads/${filename}`;
}

function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/api/public") {
    return sendJson(res, 200, sanitizeSite(loadSite()));
  }

  if (req.method === "POST" && pathname === "/api/login") {
    if (!originGuard(req)) return sendJson(res, 403, { error: "forbidden" });
    return parseJsonBody(req)
      .then((body) => {
        const passcode = String(body?.passcode || "");
        if (!passcode || passcode.length < 6) return sendJson(res, 400, { error: "invalid" });
        if (!verifyPasscode(passcode)) return sendJson(res, 401, { error: "unauthorized" });
        createSession(res);
        return sendJson(res, 200, { ok: true });
      })
      .catch(() => sendJson(res, 400, { error: "invalid" }));
  }

  if (req.method === "POST" && pathname === "/api/logout") {
    if (!originGuard(req)) return sendJson(res, 403, { error: "forbidden" });
    const cookies = parseCookies(req);
    const token = cookies[SESSION_COOKIE];
    if (token) sessions.delete(token);
    clearSession(res);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST" && pathname === "/api/passcode") {
    if (!originGuard(req)) return sendJson(res, 403, { error: "forbidden" });
    const session = requireAuth(req, res);
    if (!session) return;
    return parseJsonBody(req)
      .then((body) => {
        const current = String(body?.current || "");
        const next = String(body?.next || "");
        if (!current || !next || next.length < 8) return sendJson(res, 400, { error: "invalid" });
        if (!verifyPasscode(current)) return sendJson(res, 401, { error: "unauthorized" });
        changePasscode(next);
        sessions.delete(session.token);
        clearSession(res);
        return sendJson(res, 200, { ok: true });
      })
      .catch(() => sendJson(res, 400, { error: "invalid" }));
  }

  if (req.method === "GET" && pathname === "/api/admin/site") {
    const session = requireAuth(req, res);
    if (!session) return;
    return sendJson(res, 200, loadSite());
  }

  if (req.method === "PUT" && pathname === "/api/admin/site") {
    if (!originGuard(req)) return sendJson(res, 403, { error: "forbidden" });
    const session = requireAuth(req, res);
    if (!session) return;
    return parseJsonBody(req)
      .then((body) => {
        const site = body;
        if (!site || typeof site !== "object") return sendJson(res, 400, { error: "invalid" });
        if (!site.contact || typeof site.contact.email !== "string" || typeof site.contact.phone !== "string") return sendJson(res, 400, { error: "invalid" });
        if (!Array.isArray(site.services) || !Array.isArray(site.work)) return sendJson(res, 400, { error: "invalid" });
        writeJson(SITE_PATH, site);
        return sendJson(res, 200, { ok: true });
      })
      .catch(() => sendJson(res, 400, { error: "invalid" }));
  }

  if (req.method === "POST" && pathname === "/api/admin/upload") {
    if (!originGuard(req)) return sendJson(res, 403, { error: "forbidden" });
    const session = requireAuth(req, res);
    if (!session) return;
    return parseJsonBody(req)
      .then((body) => {
        const url = saveDataUrl(body?.dataUrl);
        if (!url) return sendJson(res, 400, { error: "invalid" });
        return sendJson(res, 200, { url });
      })
      .catch(() => sendJson(res, 400, { error: "invalid" }));
  }

  sendJson(res, 404, { error: "not_found" });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

server.listen(PORT, "0.0.0.0", () => {
  process.stdout.write(`REX server listening on http://localhost:${PORT}\n`);
});
