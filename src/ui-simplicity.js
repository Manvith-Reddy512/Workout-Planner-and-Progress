// Progressive disclosure keeps secondary controls available without filling the main view.
function disclosure(title,nodes,className='secondary-panel'){
 const present=nodes.filter(Boolean);if(!present.length)return null;
 const details=document.createElement('details');details.className=className;
 const summary=document.createElement('summary');summary.textContent=title;details.append(summary);
 present[0].before(details);const body=document.createElement('div');body.className='disclosure-body';details.append(body);present.forEach(n=>body.append(n));return details;
}
export function simplifyBuilder(root){for(const row of root.querySelectorAll('.builder-row')){
 const nodes=[...row.children].filter(n=>n.matches('label,details,p')&&!n.querySelector('[data-unit]'));
 disclosure('More options'+(row.querySelector('[data-group]')?.value?' · Group '+row.querySelector('[data-group]').value:''),nodes,'builder-advanced');
}}
export function simplifyWorkout(root,advanced=false){
 for(const row of root.querySelectorAll('.set-row')){row.classList.toggle('advanced-logging',advanced);const rir=row.querySelector('[data-rir]')?.closest('label');if(rir)rir.hidden=!advanced;const labels=['[data-kind]','[data-effort]'].map(s=>row.querySelector(s)?.closest('label'));const options=disclosure(row.querySelector('[data-kind]')?.value==='warmup'?'Warm-up set options':'Set options',labels,'set-options');if(options)row.append(options)}
 const machine=root.querySelector('#machine-id'),setup=root.querySelector('.exercise-setup');if(machine||setup)disclosure(machine?.value?'Change machine · '+machine.value:'Exercise setup',[machine?.closest('label'),setup]);
 const explanation=root.querySelector('.workout-explanation');const override=root.querySelector('#override-target')?.closest('details');if(explanation&&override)explanation.append(override);const policy=root.querySelector('.active-policy');if(explanation&&policy)explanation.append(policy);
 const ids=['add-set','remove-set','enable-alert','keep-awake','reminder-status','copy-set'];
 disclosure('Workout tools',ids.map(id=>root.querySelector('#'+id)));
 const discard=root.querySelector('#discard');if(discard){const tools=[...root.querySelectorAll('.secondary-panel')].find(d=>d.querySelector('summary')?.textContent==='Workout tools');tools?.querySelector('.disclosure-body').append(discard)}
}
export function simplifyInsights(root){
 const nodes=[...root.children],recovery=nodes.findIndex(n=>n.classList.contains('sectionhead')),muscle=nodes.findIndex(n=>n.matches('h3')&&n.textContent.startsWith('Muscle sets')),records=nodes.findIndex(n=>n.matches('h3')&&n.textContent.startsWith('Performance records'));
 for(const [title,list] of [['Backup & recovery',nodes.slice(0,recovery)],['Recovery estimates',nodes.slice(recovery,muscle)],['Muscle coverage',nodes.slice(muscle,records)]]){const d=disclosure(title,list);if(d)d.dataset.progressGroup='consistency'}
 const patterns=root.querySelector('.pattern-coverage');if(patterns){const d=disclosure('Movement-pattern coverage',[patterns]);d.dataset.progressGroup='consistency'}
 const activity=root.querySelector('.activity-dashboard'),heading=activity?.querySelector('h4');if(heading){const entries=[];let next=heading.nextElementSibling;while(next){entries.push(next);next=next.nextElementSibling}heading.remove();disclosure('Activity history',entries)}
}
