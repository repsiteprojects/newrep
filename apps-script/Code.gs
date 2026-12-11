// Таблица Google → Расширения → Apps Script → вставить → Развернуть как веб-приложение (доступ: Все)
function sh(){var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('results');
 if(!s){s=ss.insertSheet('results');s.appendRow(['time','type','name','score','json'])}return s}
function doPost(e){var d=JSON.parse(e.postData.contents);
 sh().appendRow([new Date(),d.type,d.name||'',d.score===undefined?'':d.score,JSON.stringify(d)]);
 return ContentService.createTextOutput('ok')}
function doGet(){var r=sh().getDataRange().getValues().slice(1).map(function(x){return JSON.parse(x[4])});
 return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON)}
