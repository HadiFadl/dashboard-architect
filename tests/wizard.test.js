import test from 'node:test';
import assert from 'node:assert/strict';
import {stages,samples} from '../lessons.js';
import {newProject,profileRows,buildPrompt} from '../core.js';
import {missionTitles,plan,firstIncomplete,canVisit,invalidate,ready,gate} from '../wizard/journey.js';
test('mission sequence and progressive settings',()=>{
 assert.equal(missionTitles.length,10);
 assert.ok(plan(0,stages[0]).includes('source'));
 assert.ok(plan(0,stages[0]).indexOf('mode')<plan(0,stages[0]).indexOf('prompt'));
 assert.ok(plan(8,stages[8]).includes('platform'));
 assert.ok(plan(5,stages[5]).includes('chart'));
});
test('source, quiz, reflection and checkpoint gates',()=>{
 const p=newProject(stages);
 assert.equal(gate('quiz',p,stages,0,-1),false);
 assert.equal(gate('review',p,stages,0,-1),false);
 assert.equal(gate('verify',p,stages,0,-1),false);
 p.dataset.method='sample';
 assert.equal(gate('source',p,stages,0,-1),false);
 p.dataset.profile=profileRows(samples['Retail orders'],'Retail orders');
 assert.equal(gate('source',p,stages,0,-1),true);
 assert.equal(gate('chart',p,stages,5,1),false);
 assert.equal(gate('chart',p,stages,5,0),true);
});
test('ten missions unlock in sequence and earlier edits invalidate later completion',()=>{
 const p=newProject(stages);
 assert.equal(canVisit(p,1),false);
 for(let i=0;i<10;i++){
  assert.ok(canVisit(p,i));
  const v=p.steps[i];v.decision='Verified decision '+i;v.quiz=stages[i].quiz[2];v.checks=stages[i].checks.map(()=>true);
  assert.ok(ready(p,stages,i));v.complete=true;
 }
 assert.equal(firstIncomplete(p),10);
 assert.match(buildPrompt(p,stages,4),/Verified decision 0/);
 invalidate(p,3);assert.equal(firstIncomplete(p),3);assert.ok(p.steps[2].complete);assert.equal(p.steps[4].complete,false);
});
