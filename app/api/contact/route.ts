// app/api/contact/route.ts
//
// Receives the contact form (and the blog newsletter sign-up) and forwards it
// by email through Gmail SMTP.
//
// Required environment variables (set them in .env.local and on Vercel):
//   EMAIL_USER  – the Gmail address that SENDS the message
//   EMAIL_PASS  – a Gmail *App Password* for that account (not the normal password)
// Optional:
//   CONTACT_TO  – where messages are delivered (defaults to CONTACT_EMAIL)

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

// Nodemailer needs Node APIs (net/tls), so this route must not run on the Edge
export const runtime = "nodejs";

// ---------------------------------------------------------------------------
// Limits — generous for real people, but they stop someone posting megabytes
// of text into our inbox.
// ---------------------------------------------------------------------------
const MAX_NAME = 120;
const MAX_EMAIL = 254; // the longest valid address allowed by the RFCs
const MAX_SHORT = 200; // organisation / subject
const MAX_MESSAGE = 5000;

// A deliberately simple check: something@something.tld, with no spaces.
// Full RFC validation is not worth it; the reply itself proves the address.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Escape text before it goes into the HTML email body.
 * Without this, a visitor could type <script> or <a href> into the form and it
 * would be rendered inside our own inbox (HTML injection).
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Read a field as a trimmed string, whatever the client actually sent. */
function field(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
}

/** Subject lines must be a single line — strip any line breaks a visitor typed. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

// Created lazily so a missing env variable is reported clearly per request
// instead of crashing the whole route at import time.
function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

export async function POST(request: Request) {
  // -------------------------------------------------------------------------
  // 1. Parse the body. Malformed JSON is the visitor's (or a bot's) mistake,
  //    so it is a 400 — it used to fall through to the catch and return 500.
  // -------------------------------------------------------------------------
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("Body is not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  // "newsletter" comes from the blog sign-up boxes; anything else is the contact form
  const type = field(body, "type") === "newsletter" ? "newsletter" : "contact";

  // Honeypot: a hidden field real visitors never see or fill in. Bots fill every
  // input, so pretend it worked and quietly drop the message.
  if (field(body, "website")) {
    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
  }

  const email = field(body, "email");
  const name = type === "newsletter" ? "Newsletter subscriber" : field(body, "name");
  const organisation = field(body, "organisation");
  const subject = field(body, "subject");
  const message =
    type === "newsletter"
      ? "Please add this address to the LO Platforms insights newsletter."
      : field(body, "message");

  // -------------------------------------------------------------------------
  // 2. Validate
  // -------------------------------------------------------------------------
  if (!name || !email || !message) {
    return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
  }

  if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  if (
    name.length > MAX_NAME ||
    organisation.length > MAX_SHORT ||
    subject.length > MAX_SHORT ||
    message.length > MAX_MESSAGE
  ) {
    return NextResponse.json({ message: "One or more fields are too long." }, { status: 400 });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    // Logged for the developer; the visitor only sees a generic error
    console.error("Contact form: EMAIL_USER / EMAIL_PASS are not set.");
    return NextResponse.json(
      { message: "Our mail service is not available right now. Please email us directly." },
      { status: 500 }
    );
  }

  // -------------------------------------------------------------------------
  // 3. Build the email. Every visitor value is escaped before it touches HTML.
  // -------------------------------------------------------------------------
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    organisation: escapeHtml(organisation || "—"),
    subject: escapeHtml(subject || "—"),
    message: escapeHtml(message).replace(/\n/g, "<br>"),
  };

  const heading = type === "newsletter" ? "New Newsletter Sign-up" : `New ${SITE_NAME} Inquiry`;

  const mailOptions = {
    from: `"${SITE_NAME} Website" <${process.env.EMAIL_USER}>`,
    to: process.env.CONTACT_TO || CONTACT_EMAIL,
    // Pressing "Reply" in Gmail now answers the visitor directly
    replyTo: email,
    subject:
      type === "newsletter"
        ? `Newsletter sign-up from the ${SITE_NAME} website: ${oneLine(email)}`
        : `New contact form submission from the ${SITE_NAME} website: ${oneLine(name)}`,
    // Plain-text copy for mail clients that do not render HTML
    text: [
      heading,
      `Name: ${name}`,
      `Email: ${email}`,
      `Organization: ${organisation || "—"}`,
      `Subject: ${subject || "—"}`,
      "",
      message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #2563EB;">${heading}</h2>
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Organization:</strong> ${safe.organisation}</p>
        <p><strong>Subject:</strong> ${safe.subject}</p>
        <p><strong>Message:</strong></p>
        <div style="border: 1px solid #ccc; padding: 15px; border-radius: 5px; background-color: #f9f9f9;">
          ${safe.message}
        </div>
        <p style="margin-top: 20px; font-size: 0.9em; color: #666;">
          This message was sent from the ${SITE_NAME} website.
        </p>
      </div>
    `,
  };

  // -------------------------------------------------------------------------
  // 4. Send. The real error goes to the server log only — it used to be
  //    returned to the browser, which exposed internal details.
  // -------------------------------------------------------------------------
  try {
    await createTransporter().sendMail(mailOptions);
    return NextResponse.json({ message: "Email sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { message: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
