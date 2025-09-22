// pages/api/contact.js
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// --- Rate limit sencillo en memoria ---
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minuto
const RATE_LIMIT_MAX = 5; // máx. 5 envíos por IP/min
const ipHits = new Map();

function rateLimit(req) {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket.remoteAddress ||
    "unknown";
  const now = Date.now();
  const hits = ipHits.get(ip) || [];
  // limpiar ventana
  const recent = hits.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  ipHits.set(ip, recent);
  return recent.length <= RATE_LIMIT_MAX;
}

export default async function handler(req, res) {
  //   if (!rateLimit(req)) {
  //   return res.status(429).json({ ok: false, error: "Too many requests" });
  // }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const { name, email, message, _hp } = req.body || {};

    // Honeypot anti-bots
    if (_hp) return res.status(200).json({ ok: true });

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: "Missing fields" });
    }

    const result = await resend.emails.send({
      from: "Contact <contact@valentinruiz.com>", // usa remitente de dominio verificado en Resend
      to: ["contact@valentinruiz.com"],
      subject: `New message from ${name}`,
      reply_to: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return res.status(200).json({ ok: true, id: result.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, error: "Email error" });
  }
}
