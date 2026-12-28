/**
 * Saves contact form messages in this Google Sheet and emails you about each one.
 *
 * 1. Open the sheet, then Extensions > Apps Script. Replace everything there with this file and save.
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. In Vercel, set GOOGLE_SHEET_WEB_APP_URL to the web app address (it ends in /exec), then redeploy.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(8000);
    const d = JSON.parse(e.postData.contents);
    // A leading quote keeps text such as "=1+1" or "+92..." from running as a formula.
    const safe = (v) => String(v || "").replace(/^(?=[=+\-@])/, "'");
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received", "Name", "Email", "Business", "Service", "Budget", "Message"]);
    }
    sheet.appendRow([new Date()].concat([d.name, d.email, d.company, d.service, d.budget, d.message].map(safe)));
    // The message is already saved, so a failed email must not look like a failed form.
    try {
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        replyTo: d.email,
        subject: "New website enquiry from " + d.name,
        body: [d.message, "", "Name: " + d.name, "Email: " + d.email, "Business: " + d.company, "Service: " + d.service, "Budget: " + d.budget].join("\n"),
      });
    } catch (err) {
      console.error(err);
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
