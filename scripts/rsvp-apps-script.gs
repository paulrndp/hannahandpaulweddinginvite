/**
 * Google Apps Script — Hannah & Paul Wedding RSVP Receiver
 *
 * Setup:
 * 1. Open Google Sheets and create a new spreadsheet (e.g. "Hannah & Paul Wedding RSVPs").
 * 2. Go to Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize and copy the Web App URL.
 * 6. Paste that URL into RSVP_SCRIPT_URL in app.js.
 */

const SHEET_NAME = "RSVPs";
const HEADERS = [
  "Timestamp",
  "Full Name",
  "Email / Contact",
  "Attendance",
  "Number of Guests",
  "Message",
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const fullName = String(data.fullName || "").trim();
    const contact = String(data.contact || "").trim();
    const attendance = String(data.attendance || "").trim();
    const guestsCount = attendance === "Joyfully Accepts" ? Number(data.guestsCount || 1) : 0;
    const message = String(data.message || "").trim();

    if (!fullName || !contact || !attendance) {
      return jsonResponse_({ ok: false, error: "Missing required RSVP fields." });
    }

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      new Date(),
      fullName,
      contact,
      attendance,
      guestsCount,
      message,
    ]);

    return jsonResponse_({ ok: true });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || "Unexpected error" });
  }
}

function doGet() {
  return jsonResponse_({ ok: true, service: "Hannah & Paul Wedding RSVP" });
}
