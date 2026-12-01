/**
 * Receives Designer Performance Rating submissions and saves them to this Google Sheet.
 * Setup: open your Google Sheet > Extensions > Apps Script, paste this file,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */
const SHEET_NAME = 'Responses';
const CRITERIA = ['Work Quality','Communication','Team Collaboration','Reliability',
  'Punctuality','Initiative','Adaptability','Work Ethic'];
const HEADERS = ['Submitted at','Designer','Month','Project'].concat(CRITERIA,
  ['Score (of 3)','Overall','What went well','What could be better','Reviewer name','Reviewer role']);
const DESIGNERS = ['Abdul Khaleque','Dipu Paul','Sifat','Mohammad Aquib Ainan'];
const RATINGS = ['Doing Good','Needs Improvement','Falling Behind'];
const PTS = {'Doing Good': 3, 'Needs Improvement': 2, 'Falling Behind': 1};

function doPost(e) {
  const p = (e && e.parameter) || {};
  const clip = (v, n) => String(v || '').slice(0, n);
  const safe = v => (/^[=+\-@]/.test(v) ? "'" + v : v);
  if (DESIGNERS.indexOf(p.designer) === -1 || !p.name) return ContentService.createTextOutput('invalid');
  for (const c of CRITERIA) if (RATINGS.indexOf(p[c]) === -1) return ContentService.createTextOutput('invalid');
  // Recalculate overall on the server so it can't be faked
  const avg = CRITERIA.reduce((s, c) => s + PTS[p[c]], 0) / CRITERIA.length;
  const overall = avg >= 2.5 ? 'Doing Good' : avg >= 1.75 ? 'Needs Improvement' : 'Falling Behind';
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#334155').setFontColor('#ffffff');
      sh.setFrozenRows(1);
    }
    sh.appendRow([new Date(), p.designer, safe(clip(p.month, 40)), safe(clip(p.project, 80))]
      .concat(CRITERIA.map(c => p[c]),
        [Math.round(avg * 100) / 100, overall,
         safe(clip(p.went_well, 800)), safe(clip(p.could_be_better, 800)),
         safe(clip(p.name, 80)), safe(clip(p.role, 80))]));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
