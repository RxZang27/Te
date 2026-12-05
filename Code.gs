// Google Apps Script — วางใน Extensions > Apps Script ของ Google Sheet (ไม่ต้องใช้รหัสใด ๆ)
function sh_(n){const s=SpreadsheetApp.getActive();return s.getSheetByName(n)||s.insertSheet(n);}
function put_(n,rows){const s=sh_(n);s.clear();s.getRange(1,1,rows.length,rows[0].length).setValues(rows);}
function doPost(e){
  const d=JSON.parse(e.postData.contents);
  const b=sh_('Backups');b.appendRow([new Date(),JSON.stringify(d)]);
  if(b.getLastRow()>100)b.deleteRows(1,b.getLastRow()-100);
  put_('Prizes',[['ชื่อของรางวัล','คงเหลือ','นำไปจับ']].concat(Object.values(d.prizes||{}).map(p=>[p.name,p.qty,p.on?'✓':''])));
  const dr=Object.values(d.draws||{}).sort((x,y)=>x.t-y.t);
  put_('Draws',[['เวลา','ของรางวัล']].concat(dr.map(x=>[new Date(x.t),x.prize])));
  return ContentService.createTextOutput('ok');
}
function doGet(e){
  const b=sh_('Backups'),n=b.getLastRow();
  return ContentService.createTextOutput(n?b.getRange(n,2).getValue():'{}').setMimeType(ContentService.MimeType.JSON);
}
