import nodemailer from "nodemailer";

const host = process.env["EMAIL_HOST"];
const port = Number(process.env["EMAIL_PORT"] ?? 587);
const user = process.env["EMAIL_USER"];
const pass = process.env["EMAIL_PASS"];
const from = process.env["EMAIL_FROM"];

const transporter =
  host && user && pass
    ? nodemailer.createTransport({
        host,
        port,
        secure: false,
        auth: { user, pass }
      })
    : null;

export function isEmailConfigured(): boolean {
  return Boolean(transporter && from);
}

/** Returns true if the message was handed off to SMTP; false if skipped or failed. */
export async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  if (!transporter || !from) {
    console.warn("[email] Not configured (set EMAIL_HOST, EMAIL_USER, EMAIL_PASS, EMAIL_FROM); message not sent to:", to);
    return false;
  }

  try {
    await transporter.sendMail({
      from,
      to,
      subject,
      html
    });
    console.info("[email] Sent:", subject, "→", to);
    return true;
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("[email] Failed to send to", to, "—", msg);
    return false;
  }
}

