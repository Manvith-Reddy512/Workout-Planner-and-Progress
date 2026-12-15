# Form

A local-first fitness planner built with JavaScript and Vite.

## Run and validate

`npm ci`, then `npm run dev`. `npm run build` creates `dist`. `node --test` runs the logic regression suite. The development-only `/snapshot-check.html` tests IndexedDB snapshot readback and isolated storage failure recovery.

## Current behavior

- Today uses a dated-session selection, with one workout summary and Start/Resume action. New dated moves retain the original prescription and sequence. Existing legacy date-only moves infer sequence from the original weekday.
- Calendar separates weekly schedule changes from one-session moves, with reschedule/cancel controls and collision validation.
- Workouts supports custom routines, saved prescriptions, reps/seconds, notes, draft recovery, set logging, rest skip/extension, and hold countdowns. Timers do not automatically claim completed sets.
- Completion feedback reports completed/prescribed sets and the 80% training-day threshold. Updating routine defaults requires a before/after preview confirmation.
- Progress has Performance, Consistency, Muscle ranks and History sections. Custom unclassified work is disclosed beside muscle analytics.
- Coaching contains original technique summaries, sources and schematic positions. No trainer-video library or professional sign-off is included.

## Data

localStorage holds app data; IndexedDB holds rolling local snapshots. JSON imports validate settings, routines, activities and dated moves before replacement. Local backups are not cloud sync and do not survive clearing site data. Export independent copies for retention.

## Verification status

Production build and automated regression checks pass. See BROWSER_TEST_REPORT.md and USER_JOURNEY_TEST_REPORT.md for scoped hands-on evidence. Chrome JSON export/import succeeded in the earlier verification after a legacy-data fix; this is separate from the successful isolated snapshot/recovery browser checks. The latest dated-session and timer changes have not yet received a fresh browser retest. Other browser engines and physical phone testing remain outstanding.

Browser suspension can delay audio. The rest deadline survives backgrounding; optional screen wake lock and calendar exports provide assistance, not guaranteed native alarms.

## Training sources

- https://acsm.org/resistance-training-guidelines-update-2026/
- https://www.acefitness.org/resources/everyone/exercise-library/
- https://www.cdc.gov/physical-activity-basics/guidelines/adults.html

Plans are research-informed starting templates for healthy adults. Form adaptations are heuristics, not organizational approval or medical rehabilitation guidance.

Latest verification (14 December): Edge native file-picker valid/invalid import checks passed using production restore logic with isolated storage. Timer pause/reload/background semantics are covered by regression tests; see BROWSER_TEST_REPORT.md for exact scope. Rest actions are compact secondary controls. See the dated reports below for historical verification scope.

## Advanced programming update

Added six gym movements: dumbbell shoulder press, dumbbell Romanian deadlift, dumbbell biceps curl, cable triceps pushdown, seated leg curl and leg extension. Each includes a technique summary and setup guidance; new trainer videos are not included.

Routine exercises support target RIR (0–10), actual set RIR, named supersets/circuits and separate between-movement versus round rest. Equal set counts define rounds. Supersets require two movements; circuits allow larger groups. Straight sets remain the default. Completed group sets rotate to the least-completed movement in the group. RIR is an estimate, not a command to train to failure.

Block length can be 2, 3, 4, 6, 8 or 12 weeks. The final week uses reduced volume. Starting another block retains workout history. Browser smoke testing confirmed the routine editor exposes grouping and RIR controls and accepts RIR edits; block-length settings are present. Grouped-session save/reload is now browser-verified as described below; physical phone testing remains outstanding.

## Latest grouped-workout verification — 14 December 2026

Chrome on Windows exercised the real application UI through `/grouped-check.html`, using namespaced localStorage and synthetic routines. Superset: two movements, two rounds, 5-second movement rest and 15-second round rest. Circuit: three movements, one round. Both rotated correctly, resumed at the saved movement after reload, finished without an extra rest, saved complete set totals and survived reload. Superset template update displayed a before/after preview and applied successfully. Automated tests additionally exercise two-round circuits, restore serialization, warm-up exclusion and updated target ranges. See BROWSER_TEST_REPORT.md for limits.

## Remaining work

- Physical-phone/responsive matrix, touch entry, and real background audio delivery; browser suspension cannot guarantee native alarms.
- Structured preparation/finish blocks and trainer-selected alternatives. Weekly movement-pattern counts and optional tempo, range, per-side and machine-setup notes are implemented.
- Technique-breakdown/stopped-early feedback and distinct joint-discomfort inputs. RIR-based recommendations are implemented with explicit acceptance during custom workouts.
- Assisted loads support explicit resistance type, configurable machine increments, lower-assistance progression, and same-machine comparisons. Personal records and trends use equipment/machine contexts.
- Trainer videos, human technique review, client programming/permissions, and optional account-based sync require content and backend work. No professional approval is claimed.

Technique/setup fields are optional in each routine exercise and carried into sessions/template updates. Pattern coverage reports completed working sets for the last seven days; unclassified movements are explicit and no ideal quota is implied. Trend comparisons exclude warm-ups and retain machine context. The follow-up Chrome journey verified edited tempo notes through save/reload and training display, as well as template updates at phone-sized emulated widths. Physical-device testing remains pending.

## RIR and assisted progression

Set target RIR and actual working-set RIR (0–10). A suggestion requires complete working sets at one load; warm-ups are excluded. In Advanced logging mode with a target RIR, every set must include sufficient reserve before progressing. Basic mode uses the effort scale. Hard effort or RIR below target prevents progression. Missing RIR, partial work, and mixed loads prompt a repeat. Timed holds use effort feedback rather than treating seconds as reps in reserve.

Suggestions add one rep within the saved range. Assisted exercises at the upper target can reduce assistance by one user-configured machine increment, returning to the lower rep target. Hard assisted work can suggest more assistance. Assistance is bounded at zero and changes require a configured positive increment. Confirm real machine settings; displayed assistance is not equivalent to measured effective bodyweight. Machine identifiers keep comparisons separate. Custom sessions offer **Suggested next target → Use suggestion for unfinished sets**; saved routine defaults change only through the template-update preview.

These are transparent app heuristics, not a validated progression protocol or professional approval. Source context: [ACSM 2026 position stand](https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/).

Latest checks: production build and 90 regression tests pass. Chrome desktop and 360/400px responsive emulation covered the scoped journeys in BROWSER_TEST_REPORT.md. Physical phone input/keyboard behavior, OS-suspended alarms, and a complete multi-engine app matrix remain unverified.

## Everyday interface

Settings is available from the sidebar/phone header. It contains name editing, optional Advanced logging (actual RIR), Programme review, Data & backups and Help/About. Backup timestamps, export/import and snapshot recovery live in Data & backups; only storage problems produce a global message. Programme review combines block evidence, duration and restart/next-block actions. Sources remain available in Help/About and exercise-specific guidance.

Starting a new workout opens a short energy/soreness check-in. Generated plans adjust; saved routines retain their selected movements. During training, one primary action and an exercise selector replace duplicate navigation buttons. Machine identifiers live in expandable setup, remember the exercise's choice, and retain separate comparison contexts. Basic logging does not require RIR.

Muscle ranks always show earned data. The preset control, sample-rank module and its obsolete test have been removed. Full ladder and XP rules are in Rank guide. Exercise prescriptions appear once; unchanged-target commentary, statistic filler and the repeated footer slogan have been removed.

## Dark mode

Settings → Dark mode applies immediately and saves with the profile, including JSON backups. Light remains the default. Dark mode uses charcoal/forest surfaces, ivory text and lime primary actions. Rank colours have a separate readable dark palette; the selected muscle retains its rank hue and darkens on selection. The normal app applies the saved theme before rendering to limit a light flash.

Chrome checks verified dark mode across Settings, Today, saved routines, the builder, rank map, demonstration and active workout; reload retained the preference. The final sticky workout-heading fix and switching back to saved light mode were verified on 15 December. Theme/backup validation and rank/text contrast checks are included in the 90-test suite. This pass does not claim a full physical-device theme matrix.
