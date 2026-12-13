# Form fitness

Run `npm install`, then `npm run dev`. Build with `npm run build`; run logic checks with `node --test`.

The app is a local browser application. Preferences, active routines, session history and muscle XP are stored on this device using localStorage. There are no accounts, server sync, or connected prerecorded videos yet. Legacy session totals remain visible, but undated legacy sessions are excluded from weekly totals and logged minutes.

Routines are starting templates for healthy adults, not guaranteed fitness outcomes. Training guidance and research links are available inside preferences. Rank thresholds and XP are game mechanics, not scientific fitness assessments. Check completed exercises and save a routine to collect XP; unfinished exercises receive none. Closing a routine preserves it for resume. Discarding removes the pending routine without awarding XP.

Sources reviewed December 13, 2026:
- https://acsm.org/resistance-training-guidelines-update-2026/ (current recommendations, individualization)
- https://www.cdc.gov/physical-activity-basics/guidelines/adults.html (weekly activity recommendations)
- https://www.cdc.gov/physical-activity-basics/adding-adults/what-counts.html (sets and repetitions)
- https://pubmed.ncbi.nlm.nih.gov/11828249/ (historical progression model)
- https://www.acefitness.org/resources/everyone/exercise-library/experience/beginner/ (exercise selection and equipment)
- https://www.niddk.nih.gov/health-information/weight-management/healthy-eating-physical-activity-for-life/health-tips-for-adults (recovery)

Exercise cues are original summaries. Templates use conservative starting volumes; they do not implement individualized advanced strength or hypertrophy programming. No-equipment templates explicitly disclose limited pulling resistance. Mobile layouts are implemented with responsive CSS; automated browser validation has not been run.

## Guided training update
The weekly planner now accepts session time, days, goals and a no-floor preference. Workouts use set-level reps/seconds, resistance and effort logs. Recommendations use the last logged effort. Rest countdown, pause/resume, exercise substitution and recoverable discard are included. Active time pauses when the workout closes or the page becomes hidden; long background timer gaps are ignored.

XP is capped at three sets per exercise per local calendar day (20 primary / 10 supporting XP per set). This reduces repeat farming but remains self-reported. Existing XP is retained. JSON export/restore provides device transfer; restore replaces data after confirmation. Export before restoring. Accounts, cloud synchronization, embedded video demonstrations and personalized medical limitations remain unimplemented. Walkthroughs are explicitly labeled as text. Time budgets are estimates, not guaranteed session durations. Progress comparisons should use equal resistance and technique.

Validation: `node --test` (9 tests), `npm run build`. Browser interaction and mobile device testing remain outstanding.

## Balanced progression update
Short full-body routines rotate movement coverage across the planned week. Four-week blocks establish baselines, increase rep/hold targets and then reduce volume in week four. Muscle-building volume increases in week three when the time budget permits. Actual training experience and recovery still take priority over targets.

Completed prior sets prefill reps and weight without copying completion flags. Checkoffs update in place. Substitutions receive a fresh movement-specific prescription, including seconds versus reps. Training-day totals count distinct scheduled dates with at least 80% of prescribed sets completed. Personal bests compare the same exercise and resistance separately from consistency XP.

The rest timer stores an absolute deadline and survives reload/backgrounding. Switching apps no longer automatically pauses the workout. Active-time accounting conservatively excludes suspended timer gaps; background audio/notifications are not guaranteed by the browser. Visual start/end schematics now accompany exercise instructions; these are not video coaching or form assessment. Program week four remains the consolidation week until a new block feature is added.

Validation: 15 logic tests and production build pass. Browser/device testing remains outstanding.
