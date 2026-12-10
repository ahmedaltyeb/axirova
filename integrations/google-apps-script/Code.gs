/* Paste into a standalone Google Apps Script project. See SETUP.md. */
const LEAD_HEADERS = ['Submission ID', 'Received at', 'Type', 'Language', 'Name', 'Company', 'Email', 'WhatsApp', 'Service', 'Budget', 'Message', 'Consent', 'Email status'];

function setup() {
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty('WEBHOOK_TOKEN')) properties.setProperty('WEBHOOK_TOKEN', Utilities.getUuid() + Utilities.getUuid());
  if (!properties.getProperty('NOTIFY_EMAIL')) properties.setProperty('NOTIFY_EMAIL', 'axirova26@gmail.com');
  const email = properties.getProperty('NOTIFY_EMAIL');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Set NOTIFY_EMAIL in Script Properties first.');
  let id = properties.getProperty('SPREADSHEET_ID');
  if (!id) {
    const book = SpreadsheetApp.create('Axirova Website Enquiries');
    id = book.getId();
    properties.setProperty('SPREADSHEET_ID', id);
  }
  const book = SpreadsheetApp.openById(id);
  let sheet = book.getSheetByName('Enquiries');
  if (!sheet) sheet = book.insertSheet('Enquiries');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(LEAD_HEADERS);
    sheet.getRange(1, 1, 1, LEAD_HEADERS.length).setBackground('#0d1c30').setFontColor('#ffffff').setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, LEAD_HEADERS.length, 160);
    sheet.setColumnWidth(11, 420);
    sheet.getRange('K:K').setWrap(true);
  }
  if (MailApp.getRemainingDailyQuota() < 1) throw new Error('Email quota is unavailable.');
  console.log(book.getUrl());
  console.log('WEBHOOK_TOKEN is stored in Project Settings > Script Properties. Copy it directly into Netlify; do not publish it.');
  return book.getUrl();
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function cell_(value) {
  const text = String(value == null ? '' : value);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function doPost(event) {
  let saved = false;
  const lock = LockService.getScriptLock();
  try {
    const raw = event && event.postData && event.postData.contents;
    if (!raw || raw.length > 65000) return json_({ok:false, saved:false, emailSent:false});
    const lead = JSON.parse(raw);
    const properties = PropertiesService.getScriptProperties();
    const expectedToken = properties.getProperty('WEBHOOK_TOKEN');
    if (!expectedToken || lead.token !== expectedToken) return json_({ok:false, saved:false, emailSent:false});
    if (typeof lead.action === 'string' && lead.action.indexOf('marketing.') === 0) return marketingPost_(lead, properties);
    if (raw.length > 18000) return json_({ok:false, saved:false, emailSent:false});
    if (!/^[0-9a-f-]{36}$/i.test(lead.submissionId || '') || lead.consent !== true || !lead.name || !lead.company || !lead.message || (!lead.email && !lead.whatsapp)) return json_({ok:false, saved:false, emailSent:false});
    if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return json_({ok:false, saved:false, emailSent:false});
    const recipient = properties.getProperty('NOTIFY_EMAIL');
    const book = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'));
    const sheet = book.getSheetByName('Enquiries');
    if (!recipient || !sheet) return json_({ok:false, saved:false, emailSent:false});
    lock.waitLock(10000);
    const existing = sheet.getLastRow() > 1 ? sheet.getRange(2,1,sheet.getLastRow()-1,1).createTextFinder(lead.submissionId).matchEntireCell(true).findNext() : null;
    let row;
    if (existing) {
      row = existing.getRow();
      saved = true;
      if (sheet.getRange(row,13).getValue() === 'SENT') return json_({ok:true,saved:true,emailSent:true});
    } else {
      sheet.appendRow([lead.submissionId,new Date(),lead.type || 'project',lead.lang || 'en',lead.name,lead.company,lead.email,lead.whatsapp,lead.service,lead.budget,lead.message,'Yes','PENDING'].map(cell_));
      row = sheet.getLastRow();
      saved = true;
      SpreadsheetApp.flush();
    }
    const fields = [['Name',lead.name],['Company',lead.company],['Email',lead.email],['WhatsApp',lead.whatsapp],['Service / product',lead.service],['Budget',lead.budget],['Message',lead.message],['Language',lead.lang],['Submission ID',lead.submissionId]];
    MailApp.sendEmail({
      to: recipient,
      subject: 'New Axirova ' + (lead.type === 'demo' ? 'demo' : 'project') + ' enquiry',
      body: fields.map(function(field){return field[0] + ': ' + String(field[1] || '');}).join('\n\n') + '\n\nEnquiry sheet: ' + book.getUrl(),
      ...(lead.email ? {replyTo:lead.email} : {}),
      name: 'Axirova Website',
    });
    sheet.getRange(row,13).setValue('SENT');
    return json_({ok:true,saved:true,emailSent:true});
  } catch (_error) {
    return json_({ok:false,saved:saved,emailSent:false});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

/* Digital Marketing schema v1. Uses new tabs; legacy Enquiries is unchanged. */
function marketingPost_(payload, properties) {
  const lock = LockService.getScriptLock();
  const reply = function(value) { return json_(Object.assign({module:'marketing-v1'},value)); };
  try {
    lock.waitLock(15000);
    const book = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'));
    const configs = marketingSheet_(book,'MarketingConfig',['Key','Revision','Updated at','Data']);
    const quotes = marketingSheet_(book,'MarketingQuotes',['ID','Reference','Created at','Status','Plan','Version','Data']);
    const rates = marketingSheet_(book,'MarketingRateLimits',['Hashed key','Window ends','Count']);
    const action = payload.action.slice(10);
    if(action === 'rate') {
      if(!/^[a-f0-9]{64}$/.test(payload.key||'') || ![6,8].includes(payload.limit) || payload.windowMs !== 600000) return reply({ok:false,code:'invalid_request'});
      const values = rates.getDataRange().getValues();
      const now = Date.now();
      let row = 0, free = 0;
      for(let i=1;i<values.length;i++) {if(values[i][0]===payload.key)row=i+1; if(!free && Number(values[i][1])<now)free=i+1;}
      if(row && Number(values[row-1][1])>now) {
        if(Number(values[row-1][2])>=payload.limit)return reply({ok:true,allowed:false});
        rates.getRange(row,3).setValue(Number(values[row-1][2])+1);
      } else {
        if(!row)row=free||values.length+1;
        if(row>10001)return reply({ok:true,allowed:false});
        rates.getRange(row,1,1,3).setValues([[payload.key,now+payload.windowMs,1]]);
      }
      return reply({ok:true,allowed:true});
    }
    let config = configs.getLastRow()>1 ? JSON.parse(configs.getRange(2,4).getValue()) : null;
    if(action==='config.get') {
      if(!config) {
        if(!payload.seed || payload.seed.schemaVersion!==1)return reply({ok:false,code:'invalid_config'});
        config=payload.seed;
        configs.getRange(2,1,1,4).setValues([['catalog',config.revision,new Date().toISOString(),JSON.stringify(config)]]);
      }
      return reply({ok:true,config:config});
    }
    if(action==='config.save') {
      if(!config || config.revision!==payload.expectedRevision)return reply({ok:false,code:'conflict'});
      const next=payload.config;
      if(!next || next.schemaVersion!==1 || JSON.stringify(next).length>40000)return reply({ok:false,code:'invalid_config'});
      next.revision=config.revision+1;
      configs.getRange(2,1,1,4).setValues([['catalog',next.revision,new Date().toISOString(),JSON.stringify(next)]]);
      return reply({ok:true,config:next});
    }
    if(action==='list') {
      const values=quotes.getDataRange().getValues();
      let records=[];
      for(let i=1;i<values.length;i++) {
        const record=JSON.parse(values[i][6]);
        const status=marketingStatus_(record);
        if(payload.status && payload.status!==status)continue;
        if(payload.plan && payload.plan!==record.request.planId)continue;
        const r=record.request,e=record.estimate;
        records.push({id:record.id,reference:record.reference,createdAt:record.createdAt,status:record.status,effectiveStatus:status,version:record.version,company:r.company,contact:r.contact,email:r.email,phone:r.phone,emirate:r.emirate,industry:r.industry,planId:r.planId,monthlyFils:e.monthlyFils,oneTimeFils:e.oneTimeFils,usageFils:e.usageFils,adBudgetFils:e.adBudgetFils,expiresAt:record.official?record.official.expiresAt:null,notificationsComplete:!!(record.notifications.owner&&record.notifications.customer)});
      }
      records.sort(function(a,b){return b.createdAt.localeCompare(a.createdAt);});
      if(payload.export && records.length>5000)return reply({ok:false,code:'export_too_large'});
      const total=records.length,page=Math.max(1,Number(payload.page)||1);
      return reply({ok:true,records:payload.export?records:records.slice((page-1)*25,page*25),total:total,page:page,pageSize:25});
    }
    const id=action==='create' && payload.record ? payload.record.id : payload.id;
    if(!/^[0-9a-f-]{36}$/i.test(id||''))return reply({ok:false,code:'invalid_request'});
    const found=quotes.getLastRow()>1 ? quotes.getRange(2,1,quotes.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).findNext() : null;
    let row=found?found.getRow():0;
    let record=row?JSON.parse(quotes.getRange(row,7).getValue()):null;
    if(action==='create') {
      if(record) {
        if(record.fingerprint!==payload.fingerprint)return reply({ok:false,code:'id_conflict'});
      } else {
        if(!config || config.revision!==payload.expectedConfigRevision)return reply({ok:false,code:'config_changed'});
        record=payload.record;
        record.fingerprint=payload.fingerprint;
        if(record.schemaVersion!==1 || record.request.consent!==true || !record.request.email || JSON.stringify(record).length>45000)return reply({ok:false,code:'invalid_request'});
        row=quotes.getLastRow()+1;
        marketingWrite_(quotes,row,record);
        SpreadsheetApp.flush();
      }
      marketingNotify_(record,quotes,row,properties,book);
      return reply({ok:true,record:record});
    }
    if(!record)return reply({ok:false,code:'not_found'});
    if(action==='get')return reply({ok:true,record:record});
    if(action==='notify') {
      marketingNotify_(record,quotes,row,properties,book);
      return reply({ok:true,record:record});
    }
    if(action==='update') {
      if(record.version!==payload.expectedVersion)return reply({ok:false,code:'conflict'});
      const update=payload.update||{};
      if(update.official) {
        record.documentHistory=record.documentHistory||[];
        if(record.official)record.documentHistory.push({number:record.official.number,issuedAt:record.official.issuedAt,expiresAt:record.official.expiresAt,totalFils:record.official.totalFils});
        record.documentHistory=record.documentHistory.slice(-20);
        record.official=update.official;
        record.documentCount=(record.documentCount||0)+1;
      } else {
        if(!['new','under-review','quotation-sent','negotiation','approved','rejected','expired'].includes(update.status) || typeof update.internalNotes!=='string' || update.internalNotes.length>3000)return reply({ok:false,code:'invalid_request'});
        if(update.status==='quotation-sent' && !record.official)return reply({ok:false,code:'quotation_not_finalized'});
        record.status=update.status;
        record.internalNotes=update.internalNotes;
      }
      record.updatedAt=new Date().toISOString();
      record.version++;
      record.history.push({at:record.updatedAt,actor:payload.actor,action:update.official?'quotation-finalized':'status-or-notes-updated',status:record.status});
      record.history=record.history.slice(-40);
      if(JSON.stringify(record).length>45000)return reply({ok:false,code:'record_too_large'});
      marketingWrite_(quotes,row,record);
      return reply({ok:true,record:record});
    }
    return reply({ok:false,code:'unknown_action'});
  } catch (_error) {return reply({ok:false,code:'unavailable'});}
  finally {if(lock.hasLock())lock.releaseLock();}
}
function marketingSheet_(book,name,headers) {
  let sheet=book.getSheetByName(name);
  if(!sheet)sheet=book.insertSheet(name);
  if(sheet.getLastRow()===0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1,1,1,headers.length).setBackground('#050816').setFontColor('#ffffff').setFontWeight('bold');
  }
  return sheet;
}
function marketingWrite_(sheet,row,record) {
  sheet.getRange(row,1,1,7).setValues([[record.id,record.reference,record.createdAt,record.status,record.request.planId,record.version,JSON.stringify(record)].map(cell_)]);
}
function marketingStatus_(record) {
  return record.official && Date.parse(record.official.expiresAt)<Date.now() && !['approved','rejected'].includes(record.status) ? 'expired' : record.status;
}
function marketingNotify_(record,sheet,row,properties,book) {
  const r=record.request,e=record.estimate;
  const amount=function(value){return 'AED '+(value/100).toFixed(2);};
  const lines=[
    'Reference: '+record.reference,
    'Company: '+r.company,
    'Contact: '+r.contact,
    'Subscription: '+e.planName.en,
    'Monthly service estimate: '+amount(e.monthlyFils),
    'One-time services: '+amount(e.oneTimeFils),
    'Batch/video services: '+amount(e.usageFils),
    'Advertising budget (separate): '+amount(e.adBudgetFils),
    'Additional services: '+(e.lines.map(function(l){return l.title.en+' x '+l.quantity+' ('+l.billing+')';}).join(', ')||'None'),
    e.pendingAddons.length?'Custom pricing remains to be reviewed.':'',
    'VAT where applicable and third-party subscriptions/tools are excluded.',
    'This is a request acknowledgement and nonbinding estimate, not an official commercial quotation.',
  ].filter(Boolean).join('\n\n');
  const notify=properties.getProperty('NOTIFY_EMAIL');
  if(!record.notifications.owner && notify) {
    try {
      MailApp.sendEmail({to:notify,replyTo:r.email,subject:'AXIROVA Marketing request '+record.reference,body:lines+'\n\nEmail: '+r.email+'\nPhone: '+r.phone+'\nEmirate: '+r.emirate+'\nIndustry: '+r.industry+'\nObjectives: '+r.objectives.join(', ')+'\nAudience: '+r.audience+'\n\nRequest sheet: '+book.getUrl(),name:'AXIROVA Digital Marketing'});
      record.notifications.owner=true;
      marketingWrite_(sheet,row,record);
      SpreadsheetApp.flush();
    } catch (_error) { /* Saved request remains available; administrator can retry. */ }
  }
  if(!record.notifications.customer) {
    try {
      const intro=r.lang==='ar'?'شكراً لتواصلك مع أكسيروفا. تم استلام طلب عرض السعر وسيتم مراجعته. هذا تأكيد استلام وليس عرضاً تجارياً ملزماً. رقم المرجع: '+record.reference:'Thank you for contacting AXIROVA. Your quotation request has been received for review.';
      MailApp.sendEmail({to:r.email,replyTo:notify,subject:(r.lang==='ar'?'استلام طلب أكسيروفا ':'AXIROVA request received ')+record.reference,body:intro+'\n\n'+lines,name:'AXIROVA Digital Marketing'});
      record.notifications.customer=true;
      marketingWrite_(sheet,row,record);
      SpreadsheetApp.flush();
    } catch (_error) { /* Retry only the recipient whose acknowledgement is still pending. */ }
  }
}
