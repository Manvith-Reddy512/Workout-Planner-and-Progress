import test from 'node:test';
import assert from 'node:assert/strict';
import {available,moveDay,blockReview,improvement} from '../src/journey.js';
import {adaptivePlan} from '../src/adaptive.js';
test('equipment filters and uses supported dumbbell movements',()=>{assert.equal(available('Dumbbell row',{style:'Home',equipment:[]}),false);const plan=adaptivePlan({style:'Home',focus:'Full body',minutes:25,goal:'General fitness',level:'Beginner',equipment:['Dumbbells']},0,1,[]);assert.ok(plan.some(e=>e.name==='Dumbbell row'));assert.ok(plan.every(e=>available(e.name,{style:'Home',equipment:['Dumbbells']})))});
test('moving a day preserves others and prevents collisions',()=>{assert.deepEqual(moveDay(['Mon','Wed','Fri'],'Mon','Tue'),['Tue','Wed','Fri']);assert.throws(()=>moveDay(['Mon','Wed'],'Mon','Wed'));assert.throws(()=>moveDay(['Mon'],'Mon',''))});
test('review uses only block history',()=>assert.equal(blockReview([{end:'2020-01-01',exercises:[]}],'2026-01-01').sessions,0));
test('feedback explains comparable improvement',()=>{const e={name:'Squat',logs:[{done:true,reps:12,weight:10}]};assert.match(improvement([{exercises:[{...e,logs:[{done:true,reps:10,weight:10}]}]}],e),/2 more reps/)});
