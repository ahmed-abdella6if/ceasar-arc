  /**
   * Caesar Architecture — saves consultation requests to this Google Sheet.
   * Paste into Extensions → Apps Script. Setup steps are in README.md ("Saving leads to Google Sheets").
   * The web-app URL is public, so everything received is checked and treated as plain text.
   */
  const SHEET_NAME = 'Leads'
  const TIME_ZONE = 'Africa/Cairo'
  const HEADERS = [
    'التاريخ', 'الاسم', 'الموبايل', 'المحافظة', 'المنطقة / المدينة', 'المساحة (م²)',
    'الوقت المناسب للتواصل', 'حالة الوحدة', 'موعد البدء', 'الميزانية (جنيه)', 'لغة الموقع',
  ]
  const AREA_COLUMN = 6
  const BUDGET_COLUMN = 10
  
  function doPost(e) {
    const lock = LockService.getScriptLock()
    try {
      const lead = JSON.parse(e.postData.contents)
      if (lead.website) return reply('ok') // hidden field: only bots fill it
      const row = toRow(lead)
      if (!row) return reply('invalid')
  
      lock.waitLock(10000)
      const sheet = getSheet()
      const range = sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length)
      // Text format stops the sheet from treating "+20…" or "=…" as a formula
      range.setNumberFormat('@')
      sheet.getRange(range.getRow(), AREA_COLUMN).setNumberFormat('#,##0.##')
      sheet.getRange(range.getRow(), BUDGET_COLUMN).setNumberFormat('#,##0')
      range.setValues([row])
      return reply('ok')
    } catch (err) {
      console.error(err)
      return reply('error')
    } finally {
      if (lock.hasLock()) lock.releaseLock()
    }
  }
  
  function toRow(lead) {
    const text = (value) => String(value == null ? '' : value).trim().slice(0, 120)
    const area = Number(lead.area)
    const budget = Number(lead.budget)
    const fields = [lead.name, lead.governorate, lead.place, lead.time, lead.status, lead.startDate].map(text)
    if (fields.some((f) => !f)) return null
    if (!/^\+\d{8,15}$/.test(text(lead.phone))) return null
    if (!(area >= 5 && area <= 100000) || !(budget >= 10000 && budget <= 1e12)) return null
  
    const [name, governorate, place, time, status, startDate] = fields
    const date = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm')
    return [date, name, text(lead.phone), governorate, place, area, time, status, startDate, budget, lead.lang === 'en' ? 'English' : 'عربي']
  }
  
  function getSheet() {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet()
    let sheet = spreadsheet.getSheetByName(SHEET_NAME)
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME)
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold')
      sheet.setFrozenRows(1)
      sheet.setRightToLeft(true)
    }
    return sheet
  }
  
  function reply(text) {
    return ContentService.createTextOutput(text)
  }
