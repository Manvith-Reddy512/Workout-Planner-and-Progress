import {library} from './training.js';
import {setupSteps} from './quality.js';
Object.assign(setupSteps,{
'Bench press':'Set bench inside a rack with appropriate safety arms. Position the bar over your eyes, feet planted, shoulder blades supported; use a full grip and a competent spotter when needed.',
'Reverse lunge':'Stand tall with feet hip-width apart. Clear space behind you and keep a stable support nearby if needed.',
'Calf raise':'Stand upright on level ground, feet hip-width apart, hands resting lightly on a fixed support.',
'Seated cable row':'Set a light load. Sit with feet supported, knees slightly bent, and hold the handle with your spine comfortably neutral.',
'Chest press':'Adjust the machine seat so handles align with mid-chest. Keep feet planted and your back against the pad.',
'Leg press':'Adjust the seat for a comfortable knee bend. Place feet hip-width apart on the platform and keep your back and pelvis supported.',
'Lat pulldown':'Set the thigh pad snugly, place feet flat and grasp the bar slightly wider than shoulder width.',
'Inverted row':'Use an exercise-rated low rowing bar that cannot move. Grip it with feet on a nonslip surface and your body beneath the bar.',
'Prone W raise':'Lie face down on a mat. Bend elbows into a W, relax your neck and keep your ribs and pelvis resting on the mat.'});
export function parseWeights(text){const weights=text.split(',').map(x=>x.trim()).filter(Boolean).map(Number);if(weights.some(n=>!Number.isFinite(n)||n<=0||n>200))throw Error('Enter comma-separated weights between 0 and 200 kg, such as 2, 5, 7.5.');return [...new Set(weights)].sort((a,b)=>a-b)}
export function nextTarget(e,profile){
 const working=(e.logs||[]).filter(l=>l.kind!=='warmup'),done=working.filter(l=>l.done);if(!done.length)return null;
 const reps=Math.min(...done.map(l=>l.reps)),weight=done[0].weight,assisted=e.resistanceType==='assisted';
 const result={name:e.name,sets:e.sets,reps,weight,unit:e.timed?'seconds':'reps',resistanceType:e.resistanceType,machineId:e.machineId||'',timed:!!e.timed};
 const sameLoad=done.every(l=>l.weight===weight),complete=done.length===working.length&&done.length>=(e.sets||working.length);
 const validRIR=l=>Number.isInteger(l.rir)&&l.rir>=0&&l.rir<=10;
 const hasRIR=profile?.advancedLogging!==false&&!e.timed&&Number.isInteger(e.targetRIR)&&e.targetRIR>=0&&e.targetRIR<=10;
 const hard=done.some(l=>l.effort==='Hard')||(hasRIR&&done.some(l=>validRIR(l)&&l.rir<e.targetRIR));
 const upper=e.targetMax||e.target||1000,step=e.loadStep;
 if(!sameLoad||!complete)return {...result,note:'Repeat before progressing: '+(!sameLoad?'working sets used different loads.':'not all prescribed working sets were completed.')};
 if(hard){if(assisted&&Number.isFinite(step)&&step>0)return {...result,weight:Math.min(1000,weight+step),note:'More assistance makes this easier. Try one configured increment more assistance because effort exceeded the target; confirm machine settings.'};return {...result,reps:hasRIR?Math.max(1,reps-1):reps,note:hasRIR?'Effort exceeded target RIR or a set felt hard. Try one fewer rep at the same load; stop before control deteriorates.':'Repeat a manageable target; lower resistance if control is difficult.'}}
 const easy=hasRIR?done.every(l=>validRIR(l)&&l.rir>=Math.max(2,e.targetRIR+1)):done.every(l=>l.effort==='Easy');
 if(!easy)return {...result,note:hasRIR?'Repeat: target RIR was met, or RIR was missing/insufficient on some working sets.':'Repeat with control before increasing difficulty.'};
 if(assisted&&reps>=upper){if(Number.isFinite(step)&&step>0&&weight>0)return {...result,reps:e.target||reps,weight:Math.max(0,weight-step),note:'All working sets reached the upper target with reserve. Try one configured increment less assistance (harder), returning to the lower rep target. Confirm the machine supports it.'};return {...result,note:'Upper target reached. Keep this assistance; configure the machine increment before reducing assistance. Zero assistance is the floor.'}}
 return {...result,reps:Math.min(upper,reps+(e.timed?5:1)),note:hasRIR?'All working sets had reserve above the target. Try one more controlled rep, within the saved range, at the same load.':'Small repetition increase within the saved range; retain the same resistance.'};
}
export function activityStats(entries,now=new Date()){const start=new Date(now);start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);const week=entries.filter(a=>new Date(a.end)>=start&&new Date(a.end)<=now);return {minutes:week.reduce((n,a)=>n+a.minutes,0),days:new Set(week.map(a=>new Date(a.end).toDateString())).size,byType:Object.fromEntries(['Walking','Cardio','Mobility'].map(t=>[t,week.filter(a=>a.type===t).reduce((n,a)=>n+a.minutes,0)]))}}
export const evidenceLinks='<details><summary>Training evidence & review status</summary><p>Research-informed starting templates for healthy adults. Form’s generated plans have not been individually reviewed or endorsed by a qualified trainer. Rep/volume adaptation is an app heuristic, not a validated prescription.</p><ul><li><a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noopener">ACSM 2026 resistance training recommendations</a></li><li><a href="https://www.acefitness.org/resources/everyone/exercise-library/" target="_blank" rel="noopener">ACE exercise technique library</a></li><li><a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener">CDC weekly activity recommendations</a></li></ul><p>Use comfortable resistance, controlled movement and pain-free range. Train major muscle groups across the week; targeted sessions supplement balanced training. The four-week sequence is Form’s implementation, not an ACSM-approved program.</p></details>';
