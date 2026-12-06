import type { IncomingMessage, ServerResponse } from "http";

interface ContactPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
  website?: string; // Honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ORIGINS = new Set([
  "https://designsplan.com",
  "https://www.designsplan.com",
  "https://designsplan-v2.vercel.app",
]);

// Best-effort per-instance rate limiter (5 requests per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Prevent unbounded memory growth on warm serverless instances
  if (ipHits.size > 1000) {
    for (const [key, entry] of ipHits) {
      if (entry.resetAt <= now) ipHits.delete(key);
    }
  }
  const entry = ipHits.get(ip);
  if (!entry || entry.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function isAllowedOrigin(origin: string | undefined, host: string | undefined): boolean {
  if (!origin) return true; // Same-origin or non-browser client without Origin header
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (host && (origin === `https://${host}` || origin === `http://${host}`)) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.end(JSON.stringify(body));
}

async function readJsonBody(req: IncomingMessage): Promise<ContactPayload> {
  // Vercel may pre-parse req.body
  const preParsed = (req as IncomingMessage & { body?: unknown }).body;
  if (preParsed && typeof preParsed === "object") {
    return preParsed as ContactPayload;
  }
  if (typeof preParsed === "string") {
    return JSON.parse(preParsed) as ContactPayload;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  const MAX_BYTES = 16 * 1024; // 16 KB limit

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BYTES) {
      throw new Error("PAYLOAD_TOO_LARGE");
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString("utf-8").trim();
  return raw ? (JSON.parse(raw) as ContactPayload) : {};
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!isAllowedOrigin(origin, host)) {
    return sendJson(res, 403, { error: "Forbidden origin." });
  }

  const contentType = (req.headers["content-type"] || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return sendJson(res, 415, { error: "Content-Type must be application/json." });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    res.setHeader("Retry-After", "600");
    return sendJson(res, 429, {
      error: "Too many messages sent. Please wait a few minutes and try again.",
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "dipan@designsplan.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "DesignsPlan <onboarding@resend.dev>";

  if (!apiKey) {
    return sendJson(res, 500, { error: "Email service is not configured." });
  }

  let payload: ContactPayload;
  try {
    payload = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === "PAYLOAD_TOO_LARGE") {
      return sendJson(res, 413, { error: "Message payload is too large." });
    }
    return sendJson(res, 400, { error: "Invalid JSON payload." });
  }

  // Honeypot check: silently succeed for bots without sending email
  if (payload.website && payload.website.trim().length > 0) {
    return sendJson(res, 200, { ok: true });
  }

  const firstName = stripLineBreaks(payload.firstName || "");
  const lastName = stripLineBreaks(payload.lastName || "");
  const email = stripLineBreaks(payload.email || "");
  const message = (payload.message || "").trim();

  if (!firstName || !lastName || !email || !message) {
    return sendJson(res, 400, { error: "All fields are required." });
  }

  if (firstName.length > 100 || lastName.length > 100 || message.length > 5000) {
    return sendJson(res, 400, { error: "One or more fields exceed the maximum length." });
  }

  if (!EMAIL_REGEX.test(email)) {
    return sendJson(res, 400, { error: "Please enter a valid email address." });
  }

  const fullName = `${firstName} ${lastName}`;
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18181b; max-width: 600px; margin: 0 auto; line-height: 1.6;">
      <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #71717a; margin-bottom: 8px;">
        DesignsPlan · New Contact Inquiry
      </p>
      <h2 style="font-weight: 400; font-size: 22px; margin: 0 0 20px; border-bottom: 1px solid #e4e4e7; padding-bottom: 12px;">
        Message from ${escapeHtml(fullName)}
      </h2>
      <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(fullName)}</p>
      <p style="margin: 0 0 20px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #18181b;">${escapeHtml(email)}</a></p>
      <div style="background: #f5f5ff; padding: 16px 20px; border-radius: 4px; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  const text = `New Contact Inquiry — DesignsPlan\n\nName: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`;

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New inquiry from ${fullName} — DesignsPlan`,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      const errorData = await resendRes.json().catch(() => ({}));
      console.error("Resend API error:", resendRes.status, errorData);
      return sendJson(res, 502, {
        error: "Failed to send message. Please try again or email us directly.",
      });
    }

    return sendJson(res, 200, { ok: true });
  } catch (err) {
    console.error("Contact handler error:", err);
    return sendJson(res, 500, {
      error: "Unable to send message right now. Please try again later.",
    });
  }
}
