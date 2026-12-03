/**
 * SocialWebCanvas — contact form email endpoint
 * Paste this into https://script.google.com (signed in as socialwebcanvas@gmail.com),
 * then: Deploy → New deployment → Web app → Execute as "Me", Access "Anyone".
 * The deployment gives you a URL ending in /exec — that's your APPS_SCRIPT_URL.
 */

function doPost(e) {
  var data = JSON.parse(e.postData.contents);

  // Honeypot: bots fill the hidden field — pretend success, send nothing.
  if (data.botcheck) {
    return respond({ success: true });
  }

  var subject = "New project enquiry — " + (data.project || "General") + " — from " + data.name;

  var plain =
    "Name: " + data.name +
    "\nEmail: " + data.email +
    "\nLooking for: " + (data.project || "Not specified") +
    "\n\nMessage:\n" + data.message;

  var html =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;color:#19221d">' +
    '<h2 style="margin:0 0 16px;font-size:20px">✳ New project enquiry</h2>' +
    '<table cellpadding="9" cellspacing="0" style="border-collapse:collapse;font-size:14px">' +
    '<tr><td style="background:#eef1e4;font-weight:bold;border-radius:6px 0 0 6px">Name</td><td>' + escapeHtml(data.name) + '</td></tr>' +
    '<tr><td style="background:#eef1e4;font-weight:bold">Email</td><td>' + escapeHtml(data.email) + '</td></tr>' +
    '<tr><td style="background:#eef1e4;font-weight:bold;border-radius:0 0 0 6px">Looking for</td><td>' + escapeHtml(data.project || "Not specified") + '</td></tr>' +
    '</table>' +
    '<p style="white-space:pre-wrap;background:#f8f8f3;padding:14px 16px;border-radius:8px;font-size:14px;line-height:1.6">' + escapeHtml(data.message) + '</p>' +
    '<p style="color:#9aa29a;font-size:12px">Reply to this email to answer ' + escapeHtml(data.name) + ' directly.</p>' +
    '</div>';

  MailApp.sendEmail({
    body: plain,
    htmlBody: html,
    replyTo: data.email,
    subject: subject,
    to: "socialwebcanvas@gmail.com",
  });

  return respond({ success: true });
}

function respond(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
