import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { z } from "zod";
import { put } from "@vercel/blob";
import { SITE } from "@/lib/site";

/**
 * Project brief → discovery call.
 *
 * kind "brief": a completed 5-step brief. Stored first (private Vercel Blob,
 * when a store is connected), then emailed to the team, then an auto-reply
 * goes to the visitor. Returns ok only if the lead was stored OR emailed, so a
 * visitor is never told "received" for a lead that went nowhere.
 * kind "slot": the visitor's preferred call time for an existing brief ref.
 */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASS },
});

const RATE_LIMIT = 6;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, { count: number; resetAt: number }>();
function rateLimit(ip: string): boolean {
  const now = Date.now();
  const e = hits.get(ip);
  if (!e || now > e.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (e.count >= RATE_LIMIT) return false;
  e.count += 1;
  return true;
}

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

const brief = z.object({
  kind: z.literal("brief"),
  type: z.enum(["website", "web-app", "mobile-app", "brand", "seo"]),
  details: z.string().trim().min(10).max(4000),
  currentSite: z.string().trim().max(300).optional().or(z.literal("")),
  market: z.enum(["MY", "IN", "OTHER"]),
  budget: z.string().trim().min(1).max(60),
  timeline: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
  org: z.string().trim().max(120).optional().or(z.literal("")),
  from: z.string().trim().max(40).optional(),
});

const slot = z.object({
  kind: z.literal("slot"),
  ref: z.string().regex(/^DV-[A-Z0-9]{6,10}$/),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  day: z.string().trim().min(1).max(40),
  window: z.string().trim().min(1).max(60),
});

const TYPE_LABEL: Record<string, string> = {
  website: "Website",
  "web-app": "Web app",
  "mobile-app": "Mobile app",
  brand: "Brand identity",
  seo: "SEO & AEO",
};

function makeRef() {
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `DV-${t}${r}`;
}

const blobConfigured = () => !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

async function store(path: string, data: unknown): Promise<boolean> {
  if (!blobConfigured()) return false;
  try {
    await put(path, JSON.stringify(data, null, 2), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return true;
  } catch (err) {
    console.error("[brief] blob store failed", err);
    return false;
  }
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 12px 6px 0;color:#55595f;font-size:12px;text-transform:uppercase;letter-spacing:.06em;vertical-align:top">${label}</td><td style="padding:6px 0;font-size:15px">${value}</td></tr>`;
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Try again in an hour, or WhatsApp us." }, { status: 429 });
  }

  const raw = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  // Honeypot: real visitors never see or fill this field.
  if (typeof raw.website_url === "string" && raw.website_url.trim() !== "") {
    return NextResponse.json({ ok: true, ref: makeRef() });
  }

  const team = process.env.BOOKING_NOTIFICATION_EMAIL || SITE.email;
  const now = new Date();
  const ym = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}`;

  if (raw.kind === "slot") {
    const p = slot.safeParse(raw);
    if (!p.success) return NextResponse.json({ error: "Invalid call request" }, { status: 400 });
    const d = p.data;
    const stored = await store(`leads/${ym}/${d.ref}-call.json`, { ...d, receivedAt: now.toISOString() });
    let mailed = false;
    try {
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: team,
        replyTo: d.email,
        subject: oneLine(`Call request ${d.ref}: ${d.day}, ${d.window} (${d.name})`),
        html: `<div style="font-family:Arial,sans-serif;max-width:600px"><h2 style="margin:0 0 12px">Call request · ${esc(d.ref)}</h2><table>${row("Name", esc(d.name))}${row("Email", esc(d.email))}${row("Day", esc(d.day))}${row("Window", esc(d.window))}</table><p style="color:#55595f;font-size:13px">Confirm the exact time with ${esc(d.email)}.</p></div>`,
      });
      mailed = true;
    } catch (err) {
      console.error("[brief] slot email failed", err);
    }
    if (!stored && !mailed) {
      return NextResponse.json({ error: "We couldn't save your call request." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  const p = brief.safeParse(raw);
  if (!p.success) return NextResponse.json({ error: "Some answers are missing or too long." }, { status: 400 });
  const d = p.data;
  const ref = makeRef();
  const lead = { ref, ...d, receivedAt: now.toISOString(), ua: req.headers.get("user-agent") ?? "" };

  const stored = await store(`leads/${ym}/${ref}.json`, lead);

  const table = [
    row("Ref", esc(ref)),
    row("Building", esc(TYPE_LABEL[d.type])),
    row("Details", esc(d.details).replace(/\n/g, "<br>")),
    d.currentSite ? row("Current site", esc(d.currentSite)) : "",
    row("Market", esc(d.market)),
    row("Budget", esc(d.budget)),
    row("Timeline", esc(d.timeline)),
    row("Name", esc(d.name)),
    row("Email", esc(d.email)),
    d.whatsapp ? row("WhatsApp", esc(d.whatsapp)) : "",
    d.org ? row("Organisation", esc(d.org)) : "",
    d.from ? row("Entry point", esc(d.from)) : "",
  ].join("");

  let mailed = false;
  try {
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: team,
      replyTo: d.email,
      subject: oneLine(`Brief ${ref}: ${TYPE_LABEL[d.type]} · ${d.budget} · ${d.name}`),
      html: `<div style="font-family:Arial,sans-serif;max-width:640px"><h2 style="margin:0 0 4px">New project brief</h2><p style="margin:0 0 16px;color:#55595f">Reply within 24 hours. Reply-to is set to the visitor.</p><table>${table}</table></div>`,
    });
    mailed = true;
  } catch (err) {
    console.error("[brief] team email failed", err);
  }

  if (!stored && !mailed) {
    return NextResponse.json(
      { error: "We couldn't send your brief. Please WhatsApp or email us instead." },
      { status: 502 }
    );
  }

  if (process.env.SEND_CUSTOMER_CONFIRMATION !== "false") {
    try {
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: d.email,
        subject: `We have your brief (${ref})`,
        html: `<div style="font-family:Arial,sans-serif;max-width:600px;line-height:1.55"><p>Hi ${esc(d.name)},</p><p>Thanks for the brief for your ${esc(TYPE_LABEL[d.type].toLowerCase())}. Your reference is <strong>${esc(ref)}</strong>.</p><p>What happens next: we read it today, and within 24 hours you get a reply with questions or a plan and quote for your project. If you picked a call time, we'll confirm it by email.</p><table>${row("Building", esc(TYPE_LABEL[d.type]))}${row("Budget", esc(d.budget))}${row("Timeline", esc(d.timeline))}</table><p>Something to add? Reply to this email.</p><p>DevIt International<br>${esc(SITE.email)}</p></div>`,
      });
    } catch (err) {
      console.error("[brief] auto-reply failed", err);
    }
  }

  return NextResponse.json({ ok: true, ref });
}
