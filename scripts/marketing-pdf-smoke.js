import {mkdir,writeFile} from 'node:fs/promises';
import {DEFAULT_MARKETING_CONFIG,estimateMarketing} from '../shared/marketing.js';
import {finalizeMarketingQuote} from '../api/marketing.js';
import {generateMarketingPDF} from '../api/marketing-pdf.js';

await mkdir('output/pdf',{recursive:true});
for(const lang of ['en','ar']){
 const request={lang,company:lang==='ar'?'شركة المثال للتجارة - اختبار فقط':'Example Trading - TEST ONLY',contact:lang==='ar'?'مسؤول التواصل التجريبي':'Example Contact',email:'example@example.com',phone:'+971 50 000 0000',planId:'scale',platforms:['facebook','instagram','tiktok','linkedin'],adBudgetFils:100000,addons:[{id:'branding-basic',quantity:1},{id:'content-4',quantity:2},{id:'video-basic',quantity:2},{id:'email-setup',quantity:1}]};
 const estimate=estimateMarketing(request,DEFAULT_MARKETING_CONFIG);
 const record={reference:`AXM-PDF-QA-${lang.toUpperCase()}`,request,estimate,status:'under-review',documentCount:0,sample:true};
 record.official=finalizeMarketingQuote(record,{baseMonthlyFils:estimate.baseMonthlyFils,lines:estimate.lines.map(line=>({id:line.id,unitFils:line.unitFils})),vatApplicable:false,vatRateBps:0,expiresAt:new Date(Date.now()+14*86400000).toISOString(),terms:estimate.terms});
 const bytes=await generateMarketingPDF(record);
 if(bytes.subarray(0,5).toString()!=='%PDF-')throw new Error('Invalid PDF');
 await writeFile(`output/pdf/marketing-sample-${lang}.pdf`,bytes);
 console.log(`${lang}: valid PDF stream (${bytes.length} bytes)`);
}
