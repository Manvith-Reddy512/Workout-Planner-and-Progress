import test from 'node:test';
import assert from 'node:assert/strict';
import {editSet,comparableSeries,mistakes} from '../src/experience.js';
import {capture} from '../src/backup.js';
test('set editing never deletes a completed final set',()=>{const e={sets:1,logs:[{reps:10,weight:5,done:true}]};editSet(e,'remove');assert.equal(e.logs.length,1);editSet(e,'add');assert.equal(e.logs[1].done,false);assert.equal(e.logs[1].weight,5);editSet(e,'remove');assert.equal(e.logs.length,1)});
test('comparisons exclude other resistance and unfinished sets',()=>{const history=[{end:'2026-12-01',exercises:[{name:'Squat',logs:[{done:true,reps:10,weight:5},{done:true,reps:20,weight:0},{done:false,reps:30,weight:5}]}]}];assert.equal(comparableSeries(history,'Squat',5)[0].best,10)});
test('backup captures app data with absent keys preserved',()=>{const value=capture({getItem:k=>k==='form-history'?'[]':null});assert.equal(value['form-history'],'[]');assert.equal(value['guided-active'],null)});
test('all current movement guides include common mistakes',()=>assert.equal(Object.keys(mistakes).length,17));
