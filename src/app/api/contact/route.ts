import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { z } from "zod";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS,
  },
});

/**
 * Best-effort in-memory rate limiter keyed by client IP.
 * Note: on serverless this is per-instance only. For strong, shared limits
 * across instances use a store like Upstash Redis.
 */
const RATE_LIMIT = 5; // max submissions
const WINDOW_MS = 60 * 60 * 1000; // per hour
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count += 1;
  return true;
}

/** Escape user-supplied text before interpolating into email HTML. */
function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip CR/LF so user input can't inject email headers (e.g. in the subject). */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

const schema = z
  .object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(200),
    type: z.string().max(50).optional(),
    projectType: z.string().max(200).optional(),
    message: z.string().max(5000).optional(),
    slot: z.string().max(200).optional(),
    about: z.string().max(5000).optional(),
  })
  .refine(
    (d) =>
      d.type === "consultation"
        ? !!d.about && d.about.trim().length > 0
        : !!d.message && d.message.trim().length > 0,
    { message: "Message is required" },
  );

export async function POST(req: Request) {
  try {
    const ip = (req.headers.get("x-forwarded-for") || "unknown")
      .split(",")[0]
      .trim();

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const raw = await req.json().catch(() => null);
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // Honeypot: a hidden field real users never fill. If it's set, it's a bot.
    // Return a fake success so we don't reveal the trap.
    if (typeof raw.company === "string" && raw.company.trim() !== "") {
      return NextResponse.json({ success: true });
    }

    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data" },
        { status: 400 },
      );
    }
    const { name, email, projectType, message, slot, about, type } =
      parsed.data;

    const notificationEmail =
      process.env.BOOKING_NOTIFICATION_EMAIL || "tech@devitinternational.com";
    const sendCustomerConfirmation =
      process.env.SEND_CUSTOMER_CONFIRMATION === "true";

    // Handle booking consultation
    if (type === "consultation") {
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #fcbd1c;">New Booking Request</h2>
          <p><strong>Name:</strong> ${esc(name)}</p>
          <p><strong>Email:</strong> ${esc(email)}</p>
          <p><strong>Preferred Time Slot:</strong> ${esc(slot)}</p>
          <p><strong>Project Overview:</strong></p>
          <p style="background: #f5f5f5; padding: 10px; border-radius: 5px;">${esc(about)}</p>
          <p><strong>Reply to:</strong> ${esc(email)}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #666; font-size: 12px;">This is an automated booking request. Please respond directly to ${esc(email)}</p>
        </div>
      `;

      // Send to admin
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: notificationEmail,
        replyTo: email,
        subject: `New Booking Request from ${singleLine(name)}`,
        html,
      });

      // Send confirmation to customer if enabled
      if (sendCustomerConfirmation) {
        const customerHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #fcbd1c;">Booking Request Confirmed</h2>
            <p>Hi ${esc(name)},</p>
            <p>Thank you for booking a demo with DevIt International. We've received your request for a <strong>${esc(slot)}</strong> consultation.</p>
            <p><strong>Your Details:</strong></p>
            <ul>
              <li><strong>Time Slot:</strong> ${esc(slot)}</li>
              <li><strong>Project:</strong> ${esc(about)}</li>
            </ul>
            <p>Our team will review your request and send you a confirmation within a few hours with the exact meeting time and link.</p>
            <p>If you have any questions in the meantime, feel free to reply to this email.</p>
            <p style="margin-top: 30px; color: #666;">
              Best regards,<br>
              <strong>DevIt International</strong><br>
              tech@devitinternational.com
            </p>
          </div>
        `;

        await transporter.sendMail({
          from: process.env.GMAIL_USER,
          to: email,
          subject: "Your Booking Request Has Been Received",
          html: customerHtml,
        });
      }

      return NextResponse.json({
        success: true,
        message: "Booking request received",
      });
    }

    // Handle regular contact form
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #fcbd1c;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Project Type:</strong> ${projectType ? esc(projectType) : "Not specified"}</p>
        <p><strong>Message:</strong></p>
        <p style="background: #f5f5f5; padding: 10px; border-radius: 5px; white-space: pre-wrap;">${esc(message)}</p>
        <p><strong>Reply to:</strong> ${esc(email)}</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">This is an automated message. Please respond directly to ${esc(email)}</p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: notificationEmail,
      replyTo: email,
      subject: `New inquiry from ${singleLine(name)}`,
      html,
    });

    // Send confirmation to customer if enabled
    if (sendCustomerConfirmation) {
      const customerHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #fcbd1c;">Message Received</h2>
          <p>Hi ${esc(name)},</p>
          <p>Thank you for reaching out to DevIt International. We've received your message and will get back to you within 24 hours.</p>
          <p style="margin-top: 30px; color: #666;">
            Best regards,<br>
            <strong>DevIt International</strong><br>
            tech@devitinternational.com
          </p>
        </div>
      `;

      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: email,
        subject: "We Received Your Message",
        html: customerHtml,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
