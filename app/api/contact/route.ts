import nodemailer from "nodemailer";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  let body: { name?: string; email?: string; project?: string; message?: string; botcheck?: string };

  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const { name, email, project, message, botcheck } = body;

  // Spam honeypot: real users never fill this hidden field.
  if (botcheck) {
    return Response.json({ success: true });
  }

  if (!name || !email || !message) {
    return Response.json({ success: false, error: "Missing required fields" }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return Response.json(
      { success: false, error: "SMTP is not configured — set SMTP_HOST, SMTP_USER and SMTP_PASS in .env.local" },
      { status: 500 },
    );
  }

  const port = Number(process.env.SMTP_PORT ?? 587);

  const transporter = nodemailer.createTransport({
    auth: { pass, user },
    host,
    port,
    secure: port === 465,
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeProject = project ? escapeHtml(project) : "Not specified";
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br />");

  try {
    await transporter.sendMail({
      from: `"SocialWebCanvas Website" <${user}>`,
      html: `
        <h2 style="margin:0 0 16px">New project enquiry</h2>
        <p style="margin:0 0 8px"><strong>Name:</strong> ${safeName}</p>
        <p style="margin:0 0 8px"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin:0 0 8px"><strong>Looking for:</strong> ${safeProject}</p>
        <p style="margin:16px 0 8px"><strong>Message:</strong></p>
        <p style="margin:0;white-space:normal">${safeMessage}</p>
      `,
      replyTo: `${safeName} <${email}>`,
      subject: `New project enquiry — ${project || "General"} — from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nLooking for: ${project || "Not specified"}\n\nMessage:\n${message}`,
      to: process.env.CONTACT_TO ?? user,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form SMTP error:", error);
    return Response.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
