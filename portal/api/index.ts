/* Registration API for the Rheumatology Society, Mauritius participant portal.
   Routes: POST /api/register, POST /api/session
   Phase 2: registrations persisted to MongoDB Atlas. */
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { connectDB } from "./db.js";
import { Registration, AdminUser } from "./models.js";

const SECRET = process.env.TOKEN_SECRET || "rsm-demo-secret-change-before-launch";

/* ── Password helpers ───────────────────────────────────────────────────── */
/* Readable password derived from the registration ID, e.g. "Rsm-K7pX-4mQd" */
function passwordFor(id: string) {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const h = createHmac("sha256", SECRET).update(`pw:${id}`).digest();
  const chars = Array.from(h.subarray(0, 8), (x) => alphabet[x % alphabet.length]).join("");
  return `Rsm-${chars.slice(0, 4)}-${chars.slice(4)}`;
}
function checkPassword(id: string, given: string) {
  const a = Buffer.from(passwordFor(id)), b = Buffer.from(given.trim());
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ── Token helpers (still used for the magic sign-in link in emails) ─────── */
const b64   = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const unb64 = (s: string) => Buffer.from(s, "base64url").toString("utf8");
const sign  = (s: string) => createHmac("sha256", SECRET).update(s).digest("base64url");
function makeToken(p: object) { const body = b64(JSON.stringify(p)); return `${body}.${sign(body)}`; }
function readToken(token: string): Record<string, unknown> | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(sign(body));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try { return JSON.parse(unb64(body)) as Record<string, unknown>; } catch { return null; }
}

/* ── Misc helpers ────────────────────────────────────────────────────────── */
function newId() { return `RSM27-${randomInt(2000, 9999)}`; }
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const DAY = { fri: "Friday 7 May · Pre-congress workshops · Artemis Cascavelle Hospital", sat: "Saturday 8 May · Main congress, day 1 · Hilton Mauritius", sun: "Sunday 9 May · Main congress, day 2 · Hilton Mauritius" };
const mur = (n: number) => `MUR ${n.toLocaleString("en-GB")}`;
const clean = (s: unknown, max = 120) => String(s ?? "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, max);

/* ── Fees (server is source of truth) ───────────────────────────────────── */
const EARLY_BIRD_ENDS = "2027-02-01T00:00:00+04:00";
const LOCAL_DAY_FEE   = 4000;
const CATEGORIES = {
  intl:   { title: "International delegate",       early: { usd: 300, mur: 14400 }, normal: { usd: 400, mur: 19100 } },
  member: { title: "PAFLAR member",                early: { usd: 250, mur: 12000 }, normal: { usd: 350, mur: 16800 } },
  allied: { title: "Allied health professional",   early: { usd: 250, mur: 12000 }, normal: { usd: 350, mur: 16800 } },
} as const;

/* ── Confirmation email ──────────────────────────────────────────────────── */
function confirmationEmail(p: { id: string; title: string; first: string; last: string; email: string; category: string; days: string[]; amount: number; usd?: number; txn: string }, password: string, link: string, origin: string) {
  const name  = `${p.title} ${p.first} ${p.last}`.trim();
  const total = p.usd ? `USD ${p.usd} (${mur(p.amount)})` : mur(p.amount);
  const subject = `Registration confirmed · 7th PAFLAR Congress, Mauritius · ${p.id}`;
  const row = (k: string, v: string) => `<tr><td style="padding:8px 0;color:#607286;font-size:13px;width:150px;vertical-align:top">${k}</td><td style="padding:8px 0;color:#0f2a44;font-size:14px;font-weight:600">${v}</td></tr>`;
  const logoUrl = "https://rheumatologysociety.org/brand/rsm-logo-full.png";
  const html = `<!doctype html><html><body style="margin:0;background:#f3f7f9;font-family:Helvetica,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f7f9;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e3eaef">
<tr><td style="padding:26px 32px 18px"><img src="${logoUrl}" alt="Rheumatology Society, Mauritius" height="46" style="display:block;height:46px;max-height:46px;width:auto;border:0;"></td></tr>
<tr><td style="height:5px;line-height:5px;font-size:0;background:linear-gradient(90deg,#e42320 0 25%,#142d46 25% 50%,#f6c400 50% 75%,#5bb431 75%)">&nbsp;</td></tr>
<tr><td style="background:#0b2034;padding:30px 32px;color:#ffffff">
<div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#c7a65a">7th PAFLAR Congress · Mauritius · 7–9 May 2027</div>
<div style="font-size:26px;line-height:1.25;margin-top:10px">You're registered, ${esc(name)}.</div>
<div style="font-size:14px;color:#c9d6e2;margin-top:8px">Thank you for registering with the Rheumatology Society, Mauritius. Your place is confirmed.</div>
</td></tr>
<tr><td style="padding:26px 32px 6px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row("Registration ID", esc(p.id))}${row("Category", esc(p.category))}${row("Days", (p.days as ("fri"|"sat"|"sun")[]).map((d) => DAY[d]).join("<br>"))}${row("Amount paid", esc(total))}${row("Payment reference", esc(p.txn))}
</table></td></tr>
<tr><td style="padding:14px 32px 4px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f7f9;border-radius:14px;border:1px solid #e3eaef"><tr><td style="padding:20px 22px">
<div style="font-size:15px;font-weight:700;color:#0f2a44">Your participant area</div>
<div style="font-size:13px;color:#607286;margin-top:4px">Sign in to see your registration, download your receipt and QR badge, submit an abstract and, after the congress, your certificate.</div>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:14px">
<tr><td style="font-size:13px;color:#607286;padding:3px 14px 3px 0">Email</td><td style="font-size:14px;color:#0f2a44;font-weight:600">${esc(p.email)}</td></tr>
<tr><td style="font-size:13px;color:#607286;padding:3px 14px 3px 0">Password</td><td style="font-size:16px;color:#0f2a44;font-weight:700;font-family:Menlo,Consolas,monospace;letter-spacing:1px">${esc(password)}</td></tr>
</table>
<a href="${link}" style="display:inline-block;margin-top:18px;background:#14868c;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:13px 24px;border-radius:999px">Sign in to your participant area →</a>
<div style="font-size:12px;color:#607286;margin-top:12px">Please keep this password private. You can change it after signing in.</div>
</td></tr></table></td></tr>
<tr><td style="padding:22px 32px 28px;font-size:12px;line-height:1.6;color:#607286">
Payment is received directly by the Rheumatology Society, Mauritius. Registration fees are non-refundable and non-transferable.<br>
Questions? Write to the PAFLAR Secretariat at <a href="mailto:paflar2020@gmail.com" style="color:#14868c">paflar2020@gmail.com</a>.
</td></tr>
</table>
<div style="font-size:11px;color:#9aabb9;margin-top:14px">Rheumatology Society, Mauritius · This is an automated message.</div>
</td></tr></table></body></html>`;
  const text = `You're registered, ${name}.\n\nRegistration ID: ${p.id}\nCategory: ${p.category}\nAmount paid: ${total}\nPayment reference: ${p.txn}\n\nYour participant area\nEmail: ${p.email}\nPassword: ${password}\nSign in: ${link}\n\nRheumatology Society, Mauritius · paflar2020@gmail.com`;
  return { subject, html, text };
}

function adminNotificationEmail(p: { id: string; title: string; first: string; last: string; email: string; phone: string; country: string; city: string; category: string; days: string[]; amount: number; usd?: number; txn: string; workplace?: string; registeredAt: string }) {
  const name = `${p.title} ${p.first} ${p.last}`.trim();
  const total = p.usd ? `USD ${p.usd} (${mur(p.amount)})` : mur(p.amount);
  const subject = `[New Registration] ${p.id} · ${name} (${p.category})`;
  const row = (k: string, v: string) => `<tr><td style="padding:6px 0;color:#607286;font-size:13px;width:160px;vertical-align:top">${k}</td><td style="padding:6px 0;color:#0f2a44;font-size:14px;font-weight:600">${v}</td></tr>`;
  const html = `<!doctype html><html><body style="margin:0;background:#f3f7f9;font-family:Helvetica,Arial,sans-serif;padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;border:1px solid #e3eaef;overflow:hidden">
<tr><td style="background:#0b2034;padding:20px 28px;color:#ffffff">
  <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#c7a65a">PAFLAR 2027 Admin Alert</div>
  <div style="font-size:20px;font-weight:bold;margin-top:6px">New Delegate Registered</div>
</td></tr>
<tr><td style="padding:24px 28px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${row("Registration ID", esc(p.id))}
    ${row("Delegate Name", esc(name))}
    ${row("Email Address", `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`)}
    ${row("Phone", esc(p.phone || "N/A"))}
    ${row("Country / City", `${esc(p.country)} / ${esc(p.city)}`)}
    ${row("Workplace", esc(p.workplace || "N/A"))}
    ${row("Category", esc(p.category))}
    ${row("Days", (p.days as ("fri"|"sat"|"sun")[]).map((d) => DAY[d]).join("<br>"))}
    ${row("Amount Paid", esc(total))}
    ${row("Txn Reference", esc(p.txn))}
    ${row("Registered At", esc(p.registeredAt))}
  </table>
</td></tr>
</table></body></html>`;
  const text = `New Registration for PAFLAR 2027\n\nID: ${p.id}\nName: ${name}\nEmail: ${p.email}\nPhone: ${p.phone}\nCountry: ${p.country}\nCategory: ${p.category}\nAmount: ${total}\nTxn: ${p.txn}\nDate: ${p.registeredAt}`;
  return { subject, html, text };
}

/* ── Email sending ───────────────────────────────────────────────────────── */
async function sendMail(to: string, mail: { subject: string; html: string; text: string }): Promise<{ sent: boolean; via?: string; error?: string }> {
  const from = process.env.MAIL_FROM || "admin@rheumatologysociety.org";
  try {
    if (process.env.RESEND_API_KEY) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, subject: mail.subject, html: mail.html, text: mail.text }),
      });
      if (!r.ok) return { sent: false, error: `Resend ${r.status}` };
      return { sent: true, via: "resend" };
    }
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const nodemailer = (await import("nodemailer")).default;
      const port = Number(process.env.SMTP_PORT || 465);
      const t = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      const res = await t.sendMail({ from, to, subject: mail.subject, html: mail.html, text: mail.text });
      console.log(`[SMTP] Mail sent successfully to ${to}, ID: ${res.messageId}`);
      return { sent: true, via: "smtp" };
    }
    console.warn("[SMTP] Not configured: missing SMTP_HOST, SMTP_USER, or SMTP_PASS");
    return { sent: false, error: "not-configured" };
  } catch (e) {
    console.error(`[SMTP] Failed to send email to ${to}:`, e);
    return { sent: false, error: e instanceof Error ? e.message : "send-failed" };
  }
}

/* ── CORS ────────────────────────────────────────────────────────────────── */
const ALLOWED = [
  /^https?:\/\/rsm-website[a-z0-9-]*\.vercel\.app$/,
  /^https?:\/\/([a-z0-9-]+\.)?rheumatologysociety\.(org|mu|com)$/,
  /^https?:\/\/localhost(:\d+)?$/,
  /^http:\/\/127\.0\.0\.1(:\d+)?$/
];
function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  const ok = !o || ALLOWED.some((r) => r.test(o));
  return {
    "Access-Control-Allow-Origin": ok ? (o || "*") : "*",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
const json = (req: Request, body: unknown, status = 200) => Response.json(body, { status, headers: cors(req) });

/* ── Route: POST /api/register ───────────────────────────────────────────── */
async function register(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return json(req, { error: "Invalid request" }, 400); }

  const email = clean(b.email, 160).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(req, { error: "Enter a valid email address" }, 400);
  if (!clean(b.first) || !clean(b.last) || !b.terms) return json(req, { error: "Missing details" }, 400);

  const early = Date.now() < new Date(EARLY_BIRD_ENDS).getTime();
  let days: ("fri" | "sat" | "sun")[], amount: number, usd: number | undefined, category: string;
  if (b.path === "mu") {
    const want = Array.isArray(b.days) ? (b.days as string[]) : [];
    days = (["fri", "sat", "sun"] as const).filter((d) => want.includes(d));
    if (!days.length) return json(req, { error: "Choose at least one day" }, 400);
    amount = days.length * LOCAL_DAY_FEE; category = "Mauritian resident";
  } else {
    const c = CATEGORIES[String(b.category) as keyof typeof CATEGORIES];
    if (!c) return json(req, { error: "Choose a category" }, 400);
    const p = early ? c.early : c.normal;
    days = ["fri", "sat", "sun"]; amount = p.mur; usd = p.usd; category = c.title;
  }

  // ── Check for duplicate email ──────────────────────────────────────────
  await connectDB();
  const existing = await Registration.findOne({ email });
  if (existing) return json(req, { error: "An registration already exists for this email address. Please sign in instead." }, 409);

  const now = new Date().toISOString();
  const id   = newId();
  const password     = passwordFor(id);
  const passwordHash = password; // HMAC-derived; re-derive on verify — stored for auditing

  const reg = await Registration.create({
    id, title: "", first: clean(b.first, 60), last: clean(b.last, 60), email,
    phone: clean(b.phone, 40), country: clean(b.country, 60), city: clean(b.city, 60),
    type: b.path === "mu" ? "mu" : "intl", category, days, amount, usd,
    workplace: clean(b.workplace), mcr: clean(b.mcr, 40),
    dietary: clean(b.diet, 80) || "None", hotel: !!b.hotel,
    registeredAt: now, paidAt: now,
    txn: `SBM-DEMO-${Date.now().toString().slice(-8)}`,
    status: "paid", passwordHash, attendance: {}, notes: "",
  });

  const envPortal = process.env.PUBLIC_PORTAL_URL || process.env.NEXT_PUBLIC_PORTAL_URL;
  const origin = (envPortal || "https://app.rheumatologysociety.org").replace(/\/$/, "");
  // Magic link carries just the ID + email (no sensitive data) signed with HMAC
  const token  = makeToken({ id: reg.id, email: reg.email, first: reg.first, last: reg.last });
  const link   = `${origin}/#/login?t=${encodeURIComponent(token)}`;
  const mail   = confirmationEmail({ id: reg.id, title: reg.title, first: reg.first, last: reg.last, email: reg.email, category: reg.category, days: reg.days, amount: reg.amount, usd: reg.usd, txn: reg.txn }, password, link, origin);
  const result = await sendMail(email, mail);

  // Send admin notification email
  const adminRecipient = process.env.ADMIN_EMAIL || process.env.SMTP_USER || "admin@rheumatologysociety.org";
  const adminMail = adminNotificationEmail({
    id: reg.id,
    title: reg.title,
    first: reg.first,
    last: reg.last,
    email: reg.email,
    phone: reg.phone,
    country: reg.country,
    city: reg.city,
    category: reg.category,
    days: reg.days,
    amount: reg.amount,
    usd: reg.usd,
    txn: reg.txn,
    workplace: reg.workplace,
    registeredAt: reg.registeredAt,
  });
  sendMail(adminRecipient, adminMail).catch((e) => console.error("Admin alert email failed:", e));

  return json(req, {
    id: reg.id, link, emailSent: result.sent,
    emailError: result.sent ? undefined : result.error,
    preview: result.sent ? undefined : { subject: mail.subject, html: mail.html, password },
  });
}

function otpEmail(otpCode: string, name: string) {
  const subject = `Your PAFLAR 2027 Verification Code: ${otpCode}`;
  const html = `<!doctype html><html><body style="margin:0;background:#f3f7f9;font-family:Helvetica,Arial,sans-serif;padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e3eaef;overflow:hidden">
<tr><td style="background:#0b2034;padding:26px 32px;color:#ffffff">
  <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#c7a65a">7th PAFLAR Congress · Security Verification</div>
  <div style="font-size:22px;font-weight:600;margin-top:6px">Two-Step Verification Code</div>
</td></tr>
<tr><td style="padding:28px 32px">
  <p style="font-size:15px;color:#0f2a44;margin:0 0 16px">Hello ${esc(name)},</p>
  <p style="font-size:14px;color:#607286;line-height:1.6;margin:0 0 24px">Use the verification code below to complete your sign-in to the PAFLAR Congress portal. This code expires in 10 minutes.</p>
  <div style="text-align:center;background:#f3f7f9;border:1px solid #e3eaef;border-radius:12px;padding:20px;margin:0 0 24px">
    <div style="font-size:32px;font-weight:700;letter-spacing:6px;color:#14868c;font-family:Menlo,Consolas,monospace">${otpCode}</div>
  </div>
  <p style="font-size:12px;color:#9aabb9;margin:0">If you did not request this code, you can safely ignore this email.</p>
</td></tr>
</table></body></html>`;
  const text = `Your PAFLAR 2027 verification code is: ${otpCode}\n\nThis code expires in 10 minutes.`;
  return { subject, html, text };
}

/* ── Route: POST /api/session ────────────────────────────────────────────── */
async function session(req: Request) {
  let b: { token?: string; email?: string; password?: string; role?: "delegate" | "admin"; otp?: string };
  try { b = await req.json(); } catch { return json(req, { error: "Invalid request" }, 400); }

  const em = String(b.email ?? "").trim().toLowerCase();
  const role = b.role || "delegate";
  await connectDB();

  // ── OTP Verification Step ──────────────────────────────────────────────
  if (b.otp) {
    const code = String(b.otp).trim();
    const now = new Date();

    if (role === "admin") {
      const admin = await AdminUser.findOne({ email: em });
      if (!admin || !admin.otp || admin.otp !== code || (admin.otpExpiresAt && admin.otpExpiresAt < now)) {
        return json(req, { error: "Verification code is invalid or has expired." }, 401);
      }
      admin.otp = undefined;
      admin.otpExpiresAt = undefined;
      await admin.save();
      return json(req, {
        admin: {
          role: "admin",
          name: admin.name || "Secretariat",
          title: admin.title || "Super admin",
          email: admin.email
        }
      });
    } else {
      const reg = await Registration.findOne({ email: em });
      if (!reg || !reg.otp || reg.otp !== code || (reg.otpExpiresAt && reg.otpExpiresAt < now)) {
        return json(req, { error: "Verification code is invalid or has expired." }, 401);
      }
      reg.otp = undefined;
      reg.otpExpiresAt = undefined;
      await reg.save();
      return json(req, { registration: reg.toObject() });
    }
  }

  // ── Admin session verification ─────────────────────────────────────────
  if (role === "admin") {
    const admin = await AdminUser.findOne({ email: em });
    if (!admin || admin.password !== String(b.password ?? "").trim()) {
      await new Promise((r) => setTimeout(r, 600));
      return json(req, { error: "Admin email or password is incorrect" }, 401);
    }

    // Generate 6-digit OTP and send to admin email
    const code = String(randomInt(100000, 999999));
    admin.otp = code;
    admin.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await admin.save();

    const mail = otpEmail(code, admin.name || "Secretariat");
    sendMail(admin.email, mail).catch((e) => console.error("Failed sending OTP to admin:", e));

    return json(req, { requiresOtp: true, email: admin.email, role: "admin" });
  }

  // Magic-link token path (first sign-in from email link)
  if (b.token) {
    const payload = readToken(b.token);
    if (!payload || (payload.email as string) !== em) {
      await new Promise((r) => setTimeout(r, 600));
      return json(req, { error: "Sign-in link is invalid or expired" }, 401);
    }
    const reg = await Registration.findOne({ id: String(payload.id), email: em }).lean();
    if (!reg) { await new Promise((r) => setTimeout(r, 600)); return json(req, { error: "Registration not found" }, 401); }
    return json(req, { registration: reg });
  }

  // ── Delegate Email + password path ─────────────────────────────────────
  const reg = await Registration.findOne({ email: em });
  const givenPw = String(b.password ?? "").trim();
  const isValid = reg && (
    checkPassword(reg.id, givenPw) ||
    reg.passwordHash === givenPw
  );
  if (!reg || !isValid) {
    await new Promise((r) => setTimeout(r, 600));
    return json(req, { error: "Email or password is incorrect" }, 401);
  }

  // If twofa is required on the participant account, generate and send OTP
  if (reg.twofa) {
    const code = String(randomInt(100000, 999999));
    reg.otp = code;
    reg.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins
    await reg.save();

    const mail = otpEmail(code, `${reg.title} ${reg.first} ${reg.last}`.trim() || "Participant");
    sendMail(reg.email, mail).catch((e) => console.error("Failed sending OTP to participant:", e));

    return json(req, { requiresOtp: true, email: reg.email, regId: reg.id, role: "delegate" });
  }

  return json(req, { registration: reg.toObject() });
}

/* ── Route: PATCH /api/registration ──────────────────────────────────────── */
async function updateRegistration(req: Request) {
  let b: { id?: string; patch?: Record<string, unknown> };
  try { b = await req.json(); } catch { return json(req, { error: "Invalid request" }, 400); }
  if (!b.id || !b.patch) return json(req, { error: "Missing id or patch" }, 400);
  await connectDB();
  const updated = await Registration.findOneAndUpdate({ id: b.id }, { $set: b.patch }, { new: true }).lean();
  return json(req, { ok: true, registration: updated });
}

/* ── Route: GET /api/health ──────────────────────────────────────────────── */
async function health(req: Request) {
  try { await connectDB(); return json(req, { ok: true, db: "connected" }); }
  catch (e) { return json(req, { ok: false, db: String(e) }, 500); }
}

/* ── Entry point ─────────────────────────────────────────────────────────── */
export default {
  async fetch(req: Request) {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req) });
    const path = new URL(req.url).pathname.replace(/\/+$/, "");
    if (req.method === "POST"  && path.endsWith("/register"))     return register(req);
    if (req.method === "POST"  && path.endsWith("/session"))      return session(req);
    if (req.method === "PATCH" && path.endsWith("/registration")) return updateRegistration(req);
    if (req.method === "GET"   && path.endsWith("/health"))       return health(req);
    return json(req, { error: "Not found" }, 404);
  },
};
