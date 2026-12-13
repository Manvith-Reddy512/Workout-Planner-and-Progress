import {exerciseMuscles} from './ranks.js';
export const library={
'Squat':{group:'Lower body',muscles:['Quads','Glutes','Core'],cue:'Keep feet planted, bend hips and knees, then stand. Use a comfortable depth.',easy:'Use a chair as a depth guide.'},
'Incline push-up':{group:'Upper body',muscles:['Chest','Triceps','Shoulders'],cue:'Use a stable wall or counter. Keep your body straight; lower your chest, then press away.',easy:'Use a higher surface.'},
'Push-up':{group:'Upper body',muscles:['Chest','Triceps','Shoulders'],cue:'Brace your trunk. Lower chest between hands with elbows angled back, then press up.',easy:'Switch to a wall push-up.'},
'Glute bridge':{group:'Lower body',muscles:['Glutes','Hamstrings'],cue:'Lie on your back with knees bent. Press through feet and lift hips without arching your back.',easy:'Reduce the lift height.'},
'Reverse lunge':{group:'Lower body',muscles:['Quads','Glutes','Hamstrings'],cue:'Step back and bend both knees. Push through the front foot to return. Alternate sides.',easy:'Hold a stable support.'},
'Dead bug':{group:'Core',muscles:['Core'],cue:'Lie on your back, knees over hips. Slowly extend opposite arm and leg while keeping your trunk steady.',easy:'Move only your legs, one at a time.'},
'Plank':{group:'Core',muscles:['Core'],timed:true,cue:'Support on forearms and toes, keep a straight line and breathe throughout.',easy:'Support on knees or elevate your forearms.'},
'Calf raise':{group:'Lower body',muscles:['Calves'],cue:'Hold a stable support. Rise onto the balls of your feet and lower slowly.',easy:'Use both feet and a smaller range.'},
'Bird dog':{group:'Core',muscles:['Core','Back','Glutes'],cue:'From hands and knees, extend opposite arm and leg without rotating your hips.',easy:'Lift only an arm or leg.'},
'Seated cable row':{group:'Upper body',muscles:['Back','Biceps'],equipment:'Gym',cue:'Sit tall, pull handles toward your ribs and return slowly without rocking.',easy:'Use less resistance.'},
'Chest press':{group:'Upper body',muscles:['Chest','Triceps','Shoulders'],equipment:'Gym',cue:'Adjust the machine handles to chest height. Press forward without locking elbows; return slowly.',easy:'Reduce the weight.'},
'Leg press':{group:'Lower body',muscles:['Quads','Glutes'],equipment:'Gym',cue:'Keep your back supported. Bend knees through a comfortable range and press without locking them.',easy:'Reduce weight and range.'},
'Lat pulldown':{group:'Upper body',muscles:['Back','Biceps'],equipment:'Gym',cue:'Pull the bar toward upper chest, keeping your torso steady. Return with control.',easy:'Reduce the weight.'},
'Inverted row':{group:'Upper body',muscles:['Back','Biceps'],equipment:'Pull-up bar',cue:'Use a secure low exercise bar. Keep your body straight and pull chest toward the bar.',easy:'Bend knees and stand more upright.'}
};
Object.entries(library).forEach(([name,e])=>exerciseMuscles[name]=e.muscles);
export function makePlan({style='Gym',focus='Full body',level='Beginner',goal='General fitness',bar=false}={}){let names=style==='Gym'?['Leg press','Chest press','Seated cable row','Glute bridge','Dead bug','Calf raise']:['Squat',level==='Beginner'?'Incline push-up':'Push-up','Glute bridge','Bird dog','Dead bug','Calf raise'];if(style==='Calisthenics'&&bar)names.splice(3,1,'Inverted row');if(focus!=='Full body'){names=names.filter(n=>library[n].group===focus);const extras=focus==='Core'?['Plank','Bird dog']:focus==='Lower body'?['Reverse lunge']:style==='Gym'?['Lat pulldown']:[];names=[...new Set([...names,...extras])];}return names.map(name=>({name,...library[name],sets:level==='Beginner'?2:3,reps:library[name].timed?'15–30 seconds':goal==='Muscular endurance'?'12–15 reps':'8–12 reps',rest:goal==='Strength'?120:90}));}
export function completedNames(session){return session.exercises.filter((_,i)=>session.done.includes(i)).map(e=>e.name)}
