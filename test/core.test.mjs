import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseList,batchAt,remainingDelay,requireMatchingState,digest} from '../scripts/core.mjs';
const csv=fs.readFileSync('data/recipients.csv','utf8');
test('470 unique recipients match immutable merge report',()=>{
 const r=JSON.parse(fs.readFileSync('data/merge-report.json'));const a=parseList(csv);
 assert.equal(a.length,470);assert.equal(digest(csv),r.recipients_sha256);
 assert.deepEqual([batchAt(a,0).length,batchAt(a,200).length,batchAt(a,400).length],[200,200,70]);
});
test('case-insensitive duplicates rejected',()=>assert.throws(()=>parseList('address\n0x'+'a'.repeat(40)+'\n0x'+'A'.repeat(40))));
test('malformed and zero recipients rejected',()=>{assert.throws(()=>parseList('address\nfoo'));assert.throws(()=>parseList('address\n0x'+'0'.repeat(40)));});
test('wait persists across restart without overlapping batches',()=>{assert.equal(remainingDelay(1000,121000),60000);assert.equal(remainingDelay(1000,200000),0);});
test('changed campaign or halt never resumes',()=>{assert.throws(()=>requireMatchingState({id:'a'},'b'));assert.throws(()=>requireMatchingState({id:'a',halted:'tax'},'a'));});
