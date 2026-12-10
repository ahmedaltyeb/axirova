import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANY, basePath, languagePath, pathLanguage } from '../src/utils/company.js';
import { indexablePaths, redirects, renderPaths } from '../scripts/search-routes.js';
import { legalCopy } from '../src/content/legalCopy.js';
import { formCopy } from '../src/content/formCopy.js';
import { serviceAnswers, automationFaq } from '../src/content/serviceAnswers.js';
test('language routes preserve English URLs and produce reversible Arabic equivalents', () => {
 for (const p of indexablePaths) { const ar = languagePath(p, 'ar'); assert.equal(basePath(ar), p); assert.equal(pathLanguage(ar), 'ar'); assert.equal(languagePath(ar, 'en'), p); assert.equal(languagePath(ar, 'ar'), ar); }
 assert.equal(pathLanguage('/arabic'), 'en'); assert.equal(basePath('/arbitration'), '/arbitration');
 assert.equal(COMPANY.origin, 'https://axirova.si'); assert.equal(COMPANY.email, 'info@axirova.si'); assert.match(COMPANY.social.instagram, /axirova\.ai/);
});
test('search inventory excludes private routes, draft insights, redirects and transaction flows', () => {
 assert.equal(new Set(renderPaths).size, renderPaths.length);
 for (const p of indexablePaths) { assert.ok(!/^\/(admin|api)(\/|$)/.test(p)); assert.ok(!p.endsWith('/quote')); assert.ok(!redirects[p]); assert.ok(!p.startsWith('/insights/')); }
 assert.ok(renderPaths.includes('/ar/admin/digital-marketing')); assert.ok(renderPaths.includes('/ar/contact'));
});
test('deferred form text and service answers retain bilingual coverage', () => {
 const shape = value => Array.isArray(value) ? value.map(shape) : typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k,v]) => [k,shape(v)])) : (assert.equal(typeof value,'string'), assert.ok(value.length), 'string');
 assert.deepEqual(shape(formCopy.en), shape(formCopy.ar));
 assert.deepEqual(shape(legalCopy.en), shape(legalCopy.ar));
 for (const answer of Object.values(serviceAnswers)) for (const key of ['technology', 'steps', 'faq']) assert.deepEqual(shape(answer[key].en), shape(answer[key].ar));
 assert.deepEqual(shape(automationFaq.en), shape(automationFaq.ar));
});
