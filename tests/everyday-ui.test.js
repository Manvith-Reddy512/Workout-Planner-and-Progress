import test from 'node:test';import assert from 'node:assert/strict';
import {profileError} from '../src/validation.js';
import {instruction} from '../src/quality.js';
test('advanced logging and remembered machines validate for backup restore',()=>{const p={days:['Mon'],advancedLogging:true,machineChoices:{'Leg press':'Machine A'}};assert.equal(profileError(p),null);assert.match(profileError({...p,advancedLogging:'yes'}),/advancedLogging/);assert.match(profileError({...p,machineChoices:[]} ),/machine/);assert.match(profileError({...p,machineChoices:{'Leg press':42}}),/machine/)});
test('unchanged instructions and absent adaptations do not repeat prescriptions',()=>{assert.equal(instruction({sets:2,target:8,adaptation:'Planned target retained; building a consistent baseline.'}),'');assert.equal(instruction({sets:2,target:8}),'');assert.equal(instruction({adaptation:'Reduced volume for low readiness.'}),'Reduced volume for low readiness.')});

import {nextTarget} from '../src/completion.js';
test('basic logging can progress from effort without requiring RIR',()=>{const e={name:'Squat',sets:2,target:8,targetMax:10,targetRIR:2,logs:[{done:true,reps:8,weight:10,effort:'Easy'},{done:true,reps:8,weight:10,effort:'Easy'}]};assert.equal(nextTarget(e,{advancedLogging:false}).reps,9);assert.equal(nextTarget(e,{advancedLogging:true}).reps,8)});
