/**
 * IQ Quest Academy website backend (Google Apps Script web app).
 * - Sends and checks email and WhatsApp one-time codes for the online thinking-skills check
 * - Saves bookings and check results to a Google Sheet
 *
 * Set up (in the sales@iqquestacademy.com Google account, so codes are emailed from it):
 * 1. script.google.com > New project > paste this file > Save.
 * 2. Run setup() once and approve the permissions. It creates the sheet and a secret.
 * 3. Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 *    Copy the web app URL into assets/js/config.js (backendUrl) on the website.
 * 4. When the WhatsApp number is ready, add these Script properties
 *    (Project Settings > Script properties): WA_TOKEN, WA_PHONE_ID, WA_TEMPLATE
 *    (the approved authentication template's name) and WA_LANG (e.g. en).
 */

var OTP_TTL_SECONDS = 600;          // a code lasts 10 minutes
var MAX_SENDS_PER_TARGET = 3;       // per 10 minutes
var MAX_VERIFY_TRIES = 5;
var PROOF_TTL_MS = 2 * 60 * 60 * 1000; // a verified contact is good for 2 hours

function props_() { return PropertiesService.getScriptProperties(); }
function prop_(k, d) { var v = props_().getProperty(k); return v === null || v === "" ? d : v; }

function setup() {
  var p = props_();
  if (!p.getProperty("HMAC_SECRET")) p.setProperty("HMAC_SECRET", Utilities.getUuid() + Utilities.getUuid());
  if (!p.getProperty("SHEET_ID")) {
    var ss = SpreadsheetApp.create("IQ Quest Academy website leads");
    var b = ss.getSheets()[0];
    b.setName("Bookings");
    b.appendRow(["Received", "Parent name", "Mobile", "Email", "Child's age", "Society / area", "Preferred time", "Note", "Offers opt-in", "Page"]);
    var a = ss.insertSheet("Online checks");
    a.appendRow(["Received", "Parent name", "Relation", "Child's first name", "Child's age", "Mobile (verified)", "Email (verified)", "Consent", "Offers opt-in", "Age group", "Score", "Out of", "Minutes", "By skill"]);
    [b, a].forEach(function (s) { s.setFrozenRows(1); s.getRange(1, 1, 1, s.getLastColumn()).setFontWeight("bold"); });
    p.setProperty("SHEET_ID", ss.getId());
  }
  p.setProperty("DAILY_EMAIL_CAP", prop_("DAILY_EMAIL_CAP", "300"));
  p.setProperty("DAILY_WA_CAP", prop_("DAILY_WA_CAP", "200"));
  Logger.log("Sheet: https://docs.google.com/spreadsheets/d/" + p.getProperty("SHEET_ID"));
}

function doGet() { return json_({ ok: true, service: "IQ Quest Academy" }); }

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    switch (d.action) {
      case "sendOtp": return json_(sendOtp_(d));
      case "verifyOtp": return json_(verifyOtp_(d));
      case "result": return json_(saveResult_(d));
      case "booking": return json_(saveBooking_(d));
      default: return json_({ ok: false, error: "bad_input" });
    }
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "server" });
  }
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function clean_(s, n) { return String(s || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, n || 120); }
// Stop spreadsheet formula injection
function cell_(s, n) { s = clean_(s, n); return /^[=+\-@]/.test(s) ? "'" + s : s; }

function normTarget_(channel, to) {
  to = String(to || "").trim().toLowerCase();
  if (channel === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) && to.length <= 120 ? to : null;
  if (channel === "whatsapp") { var m = to.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""); return /^[6-9]\d{9}$/.test(m) ? m : null; }
  return null;
}

function hash_(s) {
  var raw = Utilities.computeHmacSha256Signature(s, prop_("HMAC_SECRET", ""));
  return Utilities.base64EncodeWebSafe(raw);
}

function dailyCount_(channel) {
  var key = "COUNT_" + channel + "_" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd");
  var lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    var n = parseInt(prop_(key, "0"), 10) + 1;
    props_().setProperty(key, String(n));
    return n;
  } finally { lock.releaseLock(); }
}

function sendOtp_(d) {
  var channel = d.channel;
  var to = normTarget_(channel, d.to);
  if (!to) return { ok: false, error: "bad_input" };
  if (channel === "whatsapp" && !(prop_("WA_TOKEN") && prop_("WA_PHONE_ID") && prop_("WA_TEMPLATE"))) return { ok: false, error: "whatsapp_not_ready" };

  var cache = CacheService.getScriptCache();
  var sendsKey = "sends:" + channel + ":" + to;
  var sends = parseInt(cache.get(sendsKey) || "0", 10);
  if (sends >= MAX_SENDS_PER_TARGET) return { ok: false, error: "too_many" };
  var cap = parseInt(prop_(channel === "email" ? "DAILY_EMAIL_CAP" : "DAILY_WA_CAP", "200"), 10);
  if (dailyCount_(channel) > cap) return { ok: false, error: "daily_limit" };

  var code = String(100000 + parseInt(Utilities.getUuid().replace(/-/g, "").slice(0, 12), 16) % 900000);
  cache.put("otp:" + channel + ":" + to, JSON.stringify({ h: hash_(channel + "|" + to + "|" + code), t: 0 }), OTP_TTL_SECONDS);
  cache.put(sendsKey, String(sends + 1), OTP_TTL_SECONDS);

  if (channel === "email") {
    var name = clean_(d.name, 60);
    MailApp.sendEmail({
      to: to,
      name: "IQ Quest Academy",
      subject: code + " is your IQ Quest Academy code",
      body: "Hello" + (name ? " " + name : "") + ",\n\nYour code for the free online thinking-skills check is " + code +
        ".\nIt works for 10 minutes. If you didn't ask for it, you can ignore this email.\n\nIQ Quest Academy\nwww.iqquestacademy.com",
      htmlBody: "<p>Hello" + (name ? " " + name.replace(/[<>&]/g, "") : "") + ",</p><p>Your code for the free online thinking-skills check is</p>" +
        "<p style=\"font-size:28px;font-weight:bold;letter-spacing:6px;color:#0F1B3D\">" + code + "</p>" +
        "<p>It works for 10 minutes. If you didn't ask for it, you can ignore this email.</p><p>IQ Quest Academy<br>www.iqquestacademy.com</p>"
    });
  } else {
    var res = UrlFetchApp.fetch("https://graph.facebook.com/" + prop_("WA_API_VERSION", "v21.0") + "/" + prop_("WA_PHONE_ID") + "/messages", {
      method: "post",
      contentType: "application/json",
      headers: { Authorization: "Bearer " + prop_("WA_TOKEN") },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        messaging_product: "whatsapp",
        to: "91" + to,
        type: "template",
        template: {
          name: prop_("WA_TEMPLATE"),
          language: { code: prop_("WA_LANG", "en") },
          components: [
            { type: "body", parameters: [{ type: "text", text: code }] },
            { type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: code }] }
          ]
        }
      })
    });
    if (res.getResponseCode() >= 300) { console.error(res.getContentText()); return { ok: false, error: "server" }; }
  }
  return { ok: true };
}

function verifyOtp_(d) {
  var channel = d.channel;
  var to = normTarget_(channel, d.to);
  var code = String(d.code || "").replace(/\D/g, "");
  if (!to || code.length !== 6) return { ok: false, error: "bad_input" };
  var cache = CacheService.getScriptCache();
  var key = "otp:" + channel + ":" + to;
  var raw = cache.get(key);
  if (!raw) return { ok: false, error: "expired" };
  var rec = JSON.parse(raw);
  if (rec.t >= MAX_VERIFY_TRIES) { cache.remove(key); return { ok: false, error: "too_many" }; }
  if (rec.h !== hash_(channel + "|" + to + "|" + code)) {
    rec.t++; cache.put(key, JSON.stringify(rec), OTP_TTL_SECONDS);
    return { ok: false, error: "bad_code" };
  }
  cache.remove(key);
  var exp = String(Date.now() + PROOF_TTL_MS);
  return { ok: true, proof: exp + "." + hash_("proof|" + channel + "|" + to + "|" + exp) };
}

function proofOk_(channel, to, proof) {
  if (!to || !proof) return false;
  var parts = String(proof).split(".");
  if (parts.length !== 2 || Number(parts[0]) < Date.now()) return false;
  return parts[1] === hash_("proof|" + channel + "|" + to + "|" + parts[0]);
}

function sheet_(name) { return SpreadsheetApp.openById(prop_("SHEET_ID")).getSheetByName(name); }
function now_() { return Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm"); }

function saveResult_(d) {
  var email = normTarget_("email", d.email), mobile = normTarget_("whatsapp", d.mobile);
  var proofs = d.proofs || {};
  if (!proofOk_("email", email, proofs.email) || !proofOk_("whatsapp", mobile, proofs.whatsapp)) return { ok: false, error: "not_verified" };
  if (!d.consent) return { ok: false, error: "bad_input" };
  sheet_("Online checks").appendRow([
    now_(), cell_(d.parentName, 80), cell_(d.relation, 20), cell_(d.childName, 40), Number(d.childAge) || "",
    "'" + mobile, email, "yes", d.offers ? "yes" : "no", cell_(d.band, 10),
    Number(d.score) || 0, Number(d.total) || 0, Math.round((Number(d.seconds) || 0) / 60), cell_(d.skills, 300)
  ]);
  return { ok: true };
}

function saveBooking_(d) {
  var mobile = normTarget_("whatsapp", d.mobile);
  if (!mobile || !clean_(d.parentName)) return { ok: false, error: "bad_input" };
  sheet_("Bookings").appendRow([
    now_(), cell_(d.parentName, 80), "'" + mobile, cell_(d.email, 120), cell_(d.childAge, 5), cell_(d.area, 80),
    cell_(d.preferredTime, 40), cell_(d.message, 500), d.offers === "yes" ? "yes" : "no", cell_(d.page, 40)
  ]);
  return { ok: true };
}
