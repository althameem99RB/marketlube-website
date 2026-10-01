/**
 * Marketlube lead register (PENDING #30, Phase B N1).
 *
 * A Google Apps Script web app behind LEAD_WEBHOOK_URL. The site's contact route
 * (src/app/api/contact/route.ts) POSTs one JSON object per accepted lead; this
 * script appends it as one row. Setup: docs/launch/lead-register.md (5 steps).
 *
 * Columns A to M are the route's fields, in the route's order:
 *   id, time, market, services, budget, attribution, name, email, phone,
 *   emailed, market_from, reply_on, form
 * Then the attribution fields one per column (easier to filter than the JSON
 * in column F), a derived "source" (the same rule the lead email uses), the
 * time in IST, and three columns for people to fill in (status, owner, notes).
 * A field the route adds later lands in a new column at the end, so nothing
 * breaks when the form changes.
 *
 * Safety:
 *  - Optional shared token: set Script property LEAD_TOKEN and append
 *    ?token=<same value> to the URL in LEAD_WEBHOOK_URL. Wrong or missing
 *    token: nothing is written.
 *  - Every value is written as text, so a visitor who types "=IMPORTXML(...)"
 *    as their name can't plant a formula in the sheet.
 *  - A lead id that is already in column A is not written twice.
 *  - The message is never sent here (the email carries it), and nothing is
 *    logged with personal data.
 * Apps Script always answers HTTP 200, so the route can't see a refusal: test
 * with one real lead after setup (step 5) and check the row appears.
 */

var SHEET_NAME = 'Leads';
var CORE = ['id', 'time', 'market', 'services', 'budget', 'attribution', 'name', 'email', 'phone', 'emailed', 'market_from', 'reply_on', 'form'];
var ATTRIBUTION = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'referrer', 'landing', 'page'];
var DERIVED = ['source', 'received_ist'];
var MANUAL = ['status', 'owner', 'notes'];
var MAX_CELL = 1000;
var KEEP_MONTHS = 24; // privacy policy: enquiries are kept up to 24 months

function doPost(e) {
  var expected = PropertiesService.getScriptProperties().getProperty('LEAD_TOKEN');
  var given = (e && e.parameter && e.parameter.token) || '';
  if (expected && given !== expected) return json_({ ok: false, error: 'forbidden' });

  var lead;
  try {
    lead = JSON.parse((e && e.postData && e.postData.contents) || '');
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }
  if (!lead || typeof lead !== 'object' || !lead.id) return json_({ ok: false, error: 'no id' });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = sheet_();
    var headers = headers_(sheet, lead);
    var found = sheet.getRange('A:A').createTextFinder(String(lead.id)).matchEntireCell(true).findNext();
    if (found) return json_({ ok: true, id: lead.id, duplicate: true });

    var attribution = lead.attribution && typeof lead.attribution === 'object' ? lead.attribution : {};
    var row = headers.map(function (h) {
      if (h === 'services') return safe_(Array.isArray(lead.services) ? lead.services.join(', ') : lead.services);
      if (h === 'attribution') return safe_(JSON.stringify(attribution));
      if (h === 'emailed') return lead.emailed === true ? 'yes' : 'no';
      if (ATTRIBUTION.indexOf(h) >= 0) return safe_(attribution[h]);
      if (h === 'source') return safe_(source_(attribution));
      if (h === 'received_ist') return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
      if (MANUAL.indexOf(h) >= 0) return '';
      return safe_(lead[h]);
    });
    sheet.appendRow(row);
    return json_({ ok: true, id: lead.id });
  } finally {
    lock.releaseLock();
  }
}

/** Health check for a browser: says the register runs, shows no data */
function doGet() {
  return json_({ ok: true, service: 'marketlube-lead-register' });
}

/**
 * Optional clean-up to match the privacy policy (enquiries kept up to 24 months).
 * Add a monthly time-driven trigger for it (Triggers → Add trigger → purgeOld →
 * Time-driven → Month timer). Deletes rows whose "time" is older than KEEP_MONTHS.
 */
function purgeOld() {
  var sheet = sheet_();
  var last = sheet.getLastRow();
  if (last < 2) return;
  var cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - KEEP_MONTHS);
  var times = sheet.getRange(2, 2, last - 1, 1).getValues();
  for (var i = times.length - 1; i >= 0; i--) {
    var t = new Date(times[i][0]);
    if (!isNaN(t.getTime()) && t < cutoff) sheet.deleteRow(i + 2);
  }
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    var headers = CORE.concat(ATTRIBUTION, DERIVED, MANUAL);
    ensureCols_(sheet, headers.length);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    // plain text everywhere: phones keep their +, ids and dates stay as sent
    sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns()).setNumberFormat('@');
  }
  return sheet;
}

/** A new sheet has 26 columns; the register needs more */
function ensureCols_(sheet, n) {
  var have = sheet.getMaxColumns();
  if (have < n) sheet.insertColumnsAfter(have, n - have);
}

/** The header row, extended with any new field the route starts sending */
function headers_(sheet, lead) {
  var width = Math.max(sheet.getLastColumn(), 1);
  var headers = sheet.getRange(1, 1, 1, width).getValues()[0].map(String);
  var added = false;
  Object.keys(lead).forEach(function (k) {
    if (headers.indexOf(k) < 0 && k !== 'message') {
      headers.push(k);
      added = true;
    }
  });
  if (added) {
    ensureCols_(sheet, headers.length);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
  }
  return headers;
}

/** Same order as the lead email: UTM source, then click ids, then the referrer's host, else direct */
function source_(a) {
  if (a.utm_source) return a.utm_source;
  if (a.gclid) return 'google (gclid)';
  if (a.fbclid) return 'meta (fbclid)';
  if (a.referrer) {
    var m = String(a.referrer).match(/^https?:\/\/([^\/?#]+)/i);
    return m ? m[1] : String(a.referrer).slice(0, 80);
  }
  return 'direct';
}

/** Text only: a leading = + - @ (or a control character) can't start a formula */
function safe_(v) {
  if (v === undefined || v === null) return '';
  var s = String(v).replace(/[\u0000-\u001f\u007f]+/g, ' ').slice(0, MAX_CELL);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
