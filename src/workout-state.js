export function countLabel(n,singular,plural=singular+'s'){return `${n} ${n===1?singular:plural}`}
export function pauseTimers(session,now=Date.now()){if(session.paused)return;session.timerRemaining={rest:Math.max(0,(session.restEnd||0)-now),hold:Math.max(0,(session.holdEnd||0)-now)};session.restEnd=0;session.holdEnd=0;session.paused=true}
export function resumeTimers(session,now=Date.now()){if(!session.paused)return;session.restEnd=session.timerRemaining?.rest?now+session.timerRemaining.rest:0;session.holdEnd=session.timerRemaining?.hold?now+session.timerRemaining.hold:0;delete session.timerRemaining;session.paused=false}
export function clearExerciseTimers(session){session.restEnd=0;session.holdEnd=0;delete session.timerRemaining}
