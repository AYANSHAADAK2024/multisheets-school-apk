const PROP_KEY = 'SCHOOL_SPREADSHEET_IDS';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('School Multi Sheets')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSpreadsheetList() {
  return getIds_().map(id => {
    try {
      const ss = SpreadsheetApp.openById(id);
      return { id, name: ss.getName() };
    } catch (e) {
      return { id, name: 'Access error: ' + e.message };
    }
  });
}

function addSpreadsheet(id) {
  id = String(id || '').trim();
  if (!id) throw new Error('Spreadsheet ID দিন।');
  const ss = SpreadsheetApp.openById(id); // verifies access
  const ids = getIds_();
  if (!ids.includes(id)) ids.push(id);
  PropertiesService.getUserProperties().setProperty(PROP_KEY, JSON.stringify(ids));
  return { id, name: ss.getName() };
}

function removeSpreadsheet(id) {
  const ids = getIds_().filter(x => x !== id);
  PropertiesService.getUserProperties().setProperty(PROP_KEY, JSON.stringify(ids));
  return true;
}

function getSheetData(id) {
  const ss = SpreadsheetApp.openById(id);
  const sheet = ss.getSheets()[0];
  if (!sheet) return { name: ss.getName(), tab: '', values: [] };
  const values = sheet.getDataRange().getDisplayValues();
  return { name: ss.getName(), tab: sheet.getName(), values };
}

function addRow(id, row) {
  const sheet = SpreadsheetApp.openById(id).getSheets()[0];
  if (!sheet) throw new Error('প্রথম worksheet পাওয়া যায়নি।');
  sheet.appendRow(row.map(v => String(v ?? '')));
  return true;
}

function updateRow(id, rowNumber, row) {
  const sheet = SpreadsheetApp.openById(id).getSheets()[0];
  rowNumber = Number(rowNumber);
  if (!Number.isInteger(rowNumber) || rowNumber < 1) throw new Error('সঠিক row number দিন।');
  if (row.length !== sheet.getLastColumn()) throw new Error('Column সংখ্যার সঙ্গে data মেলেনি।');
  sheet.getRange(rowNumber, 1, 1, row.length).setValues([row.map(v => String(v ?? ''))]);
  return true;
}

function deleteRow(id, rowNumber) {
  const sheet = SpreadsheetApp.openById(id).getSheets()[0];
  rowNumber = Number(rowNumber);
  if (!Number.isInteger(rowNumber) || rowNumber < 2 || rowNumber > sheet.getLastRow()) {
    throw new Error('Header row মুছতে পারবেন না; সঠিক row number দিন।');
  }
  sheet.deleteRow(rowNumber);
  return true;
}

function getIds_() {
  return JSON.parse(PropertiesService.getUserProperties().getProperty(PROP_KEY) || '[]');
}
