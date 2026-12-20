/**
 * הדר וטל – קליטת תמונות, ברכות וטפסי "לרווקים" לגוגל דרייב.
 *
 * 1. (לא חובה) FOLDER_ID: מזהה של תיקייה קיימת. ריק = נוצרת תיקייה חדשה בדרייב.
 * 2. הריצו פעם אחת את הפונקציה setup ואשרו את ההרשאות.
 * 3. Deploy > New deployment > Web app
 *      Execute as: Me
 *      Who has access: Anyone
 *    והעתיקו את הכתובת שמסתיימת ב-/exec לקובץ app.js באתר.
 */
const FOLDER_ID = ''; // אפשר להשאיר ריק: התיקייה תיווצר לבד
const TZ = 'Asia/Jerusalem';
const HEADERS = { 'שאלון': ['שם', 'צד', 'ניקוד טל', 'ניקוד הדר', 'סה"כ נכונות', 'צוות'] };

function doGet() {
  return out({ ok: true, msg: 'wedding uploader is running' });
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.type === 'photo') return out(savePhoto(d));
    if (d.type === 'greeting') return out(addRow('ברכות', [d.name, d.text]));
    if (d.type === 'single') return out(addRow('לרווקים', [d.name, d.phone, d.who]));
    if (d.type === 'quiz') return out(addRow('שאלון', [d.name, d.guestSide, d.groomScore, d.brideScore, d.totalCorrect, d.team]));
    return out({ ok: false, error: 'unknown type' });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function savePhoto(d) {
  if (!d.data) throw new Error('no image');
  const bytes = Utilities.base64Decode(d.data);
  if (bytes.length > 25 * 1024 * 1024) throw new Error('too big');
  const who = clean(d.name) || 'אורח';
  const time = Utilities.formatDate(new Date(), TZ, 'HH-mm-ss');
  const name = time + ' ' + who + ' ' + Utilities.getUuid().slice(0, 5) + '.jpg';
  photosFolder().createFile(Utilities.newBlob(bytes, d.mime || 'image/jpeg', name));
  return { ok: true };
}

function addRow(tab, values) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = book();
    let sh = ss.getSheetByName(tab);
    if (!sh) {
      sh = ss.insertSheet(tab);
      sh.setRightToLeft(true);
      sh.setFrozenRows(1);
      sh.appendRow(['זמן'].concat(HEADERS[tab] || []));
      sh.getRange('1:1').setFontWeight('bold');
    }
    sh.appendRow([Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy HH:mm')].concat(values.map(cell)));
  } finally {
    lock.releaseLock();
  }
  return { ok: true };
}

function photosFolder() {
  if (FOLDER_ID) return DriveApp.getFolderById(FOLDER_ID);
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('FOLDER_ID');
  if (id) return DriveApp.getFolderById(id);
  const f = DriveApp.createFolder('תמונות מהחתונה – הדר וטל');
  props.setProperty('FOLDER_ID', f.getId());
  return f;
}

// a spreadsheet for greetings + singles, created inside the folder on first use
function book() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.create('ברכות ולרווקים – הדר וטל');
  const first = ss.getSheets()[0];
  first.setName('ברכות').appendRow(['זמן', 'שם', 'ברכה']);
  ss.insertSheet('לרווקים').appendRow(['זמן', 'שם', 'טלפון', 'את מי ראו']);
  ss.getSheets().forEach(s => { s.setRightToLeft(true); s.setFrozenRows(1); s.getRange('1:1').setFontWeight('bold'); });
  DriveApp.getFileById(ss.getId()).moveTo(photosFolder());
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

// run once from the editor to grant permissions and create the sheet
function setup() {
  Logger.log('תיקייה: ' + photosFolder().getUrl());
  Logger.log('גיליון: ' + book().getUrl());
}

// plain text in the sheet, never a formula
function cell(v) {
  const s = (v === undefined || v === null ? '' : String(v)).slice(0, 3000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function clean(v, max) {
  return String(v || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').trim().slice(0, max || 40);
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
