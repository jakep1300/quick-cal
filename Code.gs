// Paste into script.google.com, set KEY, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). The key is what stops anyone else adding events.
const KEY = 'PUT-YOUR-KEY-HERE';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.key !== KEY) return out({ ok: false, error: 'wrong key' });
    const ev = CalendarApp.getDefaultCalendar().createEventFromDescription(d.text);
    const tz = Session.getScriptTimeZone();
    const when = ev.isAllDayEvent()
      ? Utilities.formatDate(ev.getAllDayStartDate(), tz, 'EEE d MMM') + ' (all day)'
      : Utilities.formatDate(ev.getStartTime(), tz, 'EEE d MMM, h:mm a');
    return out({ ok: true, title: ev.getTitle(), when: when });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
