import test from 'node:test';
import assert from 'node:assert/strict';
import {routine,earned,recommend,validBackup} from '../src/coach.js';
const profile={style:'Home',focus:'Upper body',goal:'General fitness',level:'Beginner',minutes:25,days:['Mon','Wed','Fri'],limit:'None'};
test('home upper body has multiple movements and time budget scales',()=>{assert.ok(routine(profile).length>=3);assert.ok(routine({...profile,minutes:15}).length<routine({...profile,minutes:60}).length);assert.ok(routine({...profile,limit:'No floor exercises'}).every(e=>!['Bird dog','Prone W raise'].includes(e.name)))});
test('muscle building gets more sets when time permits',()=>{assert.ok(routine({...profile,minutes:60,goal:'Build muscle'},0,3)[0].sets>routine({...profile,minutes:60})[0].sets)});
test('XP counts partial sets and caps same-day repeats',()=>{const s={exercises:[{name:'Push-up',muscles:['Chest','Triceps'],logs:[{done:true,reps:8},{done:false,reps:8}]}]};assert.deepEqual(earned(s,[]),{Chest:20,Triceps:10});assert.deepEqual(earned(s,Array.from({length:3},()=>({...s,end:new Date().toISOString()}))),{});assert.deepEqual(earned(s,[{...s,end:'2020-01-01'}]),{Chest:20,Triceps:10})});
test('performance changes coaching recommendation',()=>{assert.match(recommend('Push-up',[]),/first sets/);assert.match(recommend('Push-up',[{exercises:[{name:'Push-up',logs:[{done:true,reps:8,effort:'Hard'}]}]}]),/reduce/)});
test('invalid backups rejected',()=>{assert.ok(!validBackup({}));assert.ok(!validBackup({version:1,profile,history:[{id:'x',end:'today',exercises:[{name:'fake',logs:[]}]}],xp:{}}))});

