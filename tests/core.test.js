import test from 'node:test';
import assert from 'node:assert/strict';
import {stages,samples} from '../lessons.js';
import {parseCSV,normalizeJSON,profileRows,newProject,buildPrompt,validateImport} from '../core.js';

test('all ten lessons have complete learning content',()=>{
 assert.equal(stages.length,10);
 for(const s of stages){assert.ok(s.goal&&s.lesson&&s.example&&s.task);assert.equal(s.fields.length,4);assert.equal(s.checks.length,3);assert.ok(s.quiz[1][s.quiz[2]]);}
});
test('CSV handles commas, quotes, CRLF and multiline values',()=>{
 assert.deepEqual(parseCSV('id,name\r\n1,"A, B"\r\n2,"line\nbreak"\r\n3,"a""b"'),[['id','name'],['1','A, B'],['2','line\nbreak'],['3','a"b']]);
 assert.throws(()=>parseCSV('a,b\n1,"unterminated'));
});
test('JSON union schema and missing values',()=>{
 assert.deepEqual(normalizeJSON([{a:1},{b:2}]),[['a','b'],[1,null],[null,2]]);
 assert.throws(()=>normalizeJSON([1,2]));
});
test('profile counts missing and exact duplicates',()=>{
 const q=profileRows([['id','value'],[1,null],[1,null],[2,'x']],'test');
 assert.equal(q.duplicates,1);assert.equal(q.columns[1].missing,2);assert.equal(q.columns[0].distinct,2);
 assert.throws(()=>profileRows([['a','a'],[1,2]],'invalid'));
 assert.throws(()=>profileRows([['a','b'],[1]],'invalid'));
});
test('every built-in sample profiles',()=>{for(const [name,rows] of Object.entries(samples))assert.ok(profileRows(rows,name).rows>0);});
test('prompts incorporate earlier choices, mode and platform',()=>{
 const p=newProject(stages);p.steps[0].decision='One row is an order line';p.mode='collaborative';p.platform='Power BI';
 const t=buildPrompt(p,stages,4);
 assert.match(t,/One row is an order line/);assert.match(t,/draft \/ not verified/);assert.match(t,/collaborative mentor/);assert.match(t,/Power BI/);assert.match(t,/Do not invent/);
});
test('project import does not accept unsupported completion',()=>{
 const p=newProject(stages);p.steps[0].complete=true;
 assert.equal(validateImport(p,stages).steps[0].complete,false);
 p.steps[0].decision='Verified grain';p.steps[0].checks=[true,true,true];p.steps[0].quiz=stages[0].quiz[2];
 assert.equal(validateImport(p,stages).steps[0].complete,true);
 assert.throws(()=>validateImport({version:99},stages));
});
