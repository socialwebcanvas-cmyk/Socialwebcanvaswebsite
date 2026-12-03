// Relay to the Google Apps Script web app (your own Gmail — no third-party service).
// The script URL ends in /exec and is set via APPS_SCRIPT_URL.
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

  const scriptUrl = process.env.APPS_SCRIPT_URL;

  if (!scriptUrl || scriptUrl === "PASTE-YOUR-APPS-SCRIPT-URL-HERE") {
    return Response.json(
      { error: "Apps Script URL is not configured yet.", success: false },
      { status: 500 },
    );
  }

  try {
    // text/plain avoids CORS preflight chatter; Apps Script reads the raw body either way.
    const response = await fetch(scriptUrl, {
      body: JSON.stringify({ botcheck: "", email, message, name, project }),
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      method: "POST",
      redirect: "follow",
    });

    const result = await response.json();

    if (response.ok && result.success) {
      return Response.json({ success: true });
    }

    console.error("Contact form Apps Script error:", result);
    return Response.json({ success: false, error: "Failed to send email" }, { status: 500 });
  } catch (error) {
    console.error("Contact form network error:", error);
    return Response.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
