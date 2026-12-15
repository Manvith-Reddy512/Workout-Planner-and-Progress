const realStorage=window.localStorage;
const isolated={getItem:key=>realStorage.getItem('qa-grouped-v2:'+key),setItem:(key,value)=>realStorage.setItem('qa-grouped-v2:'+key,value),removeItem:key=>realStorage.removeItem('qa-grouped-v2:'+key)};
Object.defineProperty(window,'localStorage',{value:isolated});

import './advanced-programming.js';
const defaults={style:'Gym',focus:'Full body',level:'Beginner',goal:'General fitness',minutes:25,days:['Mon','Wed','Fri'],limit:'None',equipment:[],equipmentDetails:{weights:[],bands:'Light',anchor:false},activities:[],setupDone:true,programStart:new Date().toISOString()};
const e=(name,groupId,groupMode,sets)=>({name,groupId,groupMode,sets,target:8,targetMax:12,weight:10,rest:15,betweenRest:5,targetRIR:2});
const routines=[{id:'qa-super',name:'QA superset',exercises:[e('Squat','A','superset',2),e('Bench press','A','superset',2)]},{id:'qa-circuit',name:'QA circuit',exercises:[e('Squat','B','circuit',2),e('Bench press','B','circuit',2),e('Seated cable row','B','circuit',2)]}];
routines[0].exercises[0].tempo='3 seconds down, controlled up';routines[0].exercises[0].rangeNotes='Comfortable depth';routines.push({id:'qa-assisted',name:'QA assisted',exercises:[{name:'Assisted pull-up test',custom:true,sets:2,target:8,targetMax:10,weight:30,rest:15,targetRIR:2,resistanceType:'assisted',loadStep:5,machineId:'Rig A'}]});
if(!localStorage.getItem('qa-grouped-initialized')){localStorage.setItem('form-settings',JSON.stringify({...defaults,customRoutines:routines}));localStorage.setItem('form-history',JSON.stringify([{id:'qa-prior',end:new Date().toISOString(),routineName:'QA assisted baseline',exercises:[{...routines[2].exercises[0],logs:[{done:true,reps:10,weight:30,effort:'Moderate',rir:4},{done:true,reps:10,weight:30,effort:'Moderate',rir:4}]}]}]));localStorage.setItem('muscle-xp','{}');localStorage.setItem('qa-grouped-initialized','true')}
await import('./main.js');


const banner=document.createElement('p');banner.textContent='Isolated browser test — synthetic data';banner.style.cssText='position:fixed;bottom:0;left:0;z-index:20;background:#D5EF86;color:#18231D;padding:4px 12px;margin:0;font-size:12px;pointer-events:none';document.body.append(banner);
