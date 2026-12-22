# Flick XI development changelog

## v0.6.2: offline copies of other apps are kept

- Offline: the game now clears only its own older offline copies when it updates, and reads only from its own copy. It no longer deletes the offline copies of other BG Studios apps on the same site. Saves, scores and settings are untouched.
- Service worker cache flickxi-v10.

## v0.6.1: home fits one phone screen

- Tighter hero and Today cards; mode tiles show icon and name only on phones, so all six fit without scrolling.
- Slimmer Resume card; the "Quick match" label hides while it shows. Fits 375×812 and up (iPhone SE still scrolls a little).
- Service worker cache flickxi-v9.

## v0.6: modern home screen

- New layout: top bar with crest, Statistics and Settings; a hero Quick Match card (size switch, settings line, Play).
- Resume card when a match is in progress, with the score.
- "Today": Daily Finish status and streak, and your Career at a glance (or a start prompt).
- "Play your way": six mode tiles (Multiplayer, Cup, Survival, Penalties, Training, All modes).
- Works in light and dark, phone and desktop; service worker cache flickxi-v8.
- New tagline: "Line it up. Let it fly." (home, share text, README).

## v0.5 (2026-12-21): game feel and fair penalties

### Game feel
- **Goals:** confetti in the scorer's colours bursts from the net, a ring sweeps out, a short screen shake and a crowd roar under the chime.
- **Near misses:** the crowd goes "ooh" when the ball runs close past a post or along the goal line; hitting the post adds "So close!".
- **The woodwork:** a metallic ding (inharmonic partials with a long ring), a gold ring at the post and a small shake.
- **Hard hits:** a low thud, a white impact ring and a shake scaled to the impact.
- All motion effects are off with reduced motion. Hit and post events now carry their position (display only; outcomes unchanged).

### Penalties rebalanced
Before, a keeper who guessed the side and dived with medium power saved every time, and a full-power dive overshot the post.
- **Dive power now sets how far the keeper goes**, up to a maximum reach (25% of half the goal), so full power never overshoots.
- **Reaction time:** in 3-a-side the keeper moves 0.11 s after the taker starts (its bigger body already covers half of each side); 5-a-side reacts at once.
- **Computer keeper** always picks a side at near full stretch (standing still saves 1% in 5-a-side).

Against a level-3 taker (200 kicks each): right side saves 59% (3v3) and 67% (5v5); wrong side 21% and 0%; a human keeper guessing 50/50 saves 40% and 34%; the computer keeper saves 39% and 28%. Real football is about 25-30% saves, so this is still slightly keeper-friendly; a well-placed human shot in the corner beats even the right guess.

## v0.4 (2026-12-21): random restarts after a goal

### New
- After every goal the outfield pieces restart in a **random layout** (Settings → Gameplay, on by default; off restores the formation). One random arrangement is drawn in the home half and mirrored for the away team, so both sides get the same shape. Keepers stay in goal; outfield pieces stay in their own half and outside their own box; the first piece always starts in the deeper half so nobody restarts with an empty defence. The first kick-off of a match still uses the chosen formations.
- The layout comes from a per-match seed and the restart number, so save/resume and the online referee's replays rebuild exactly the same positions (tested).
- Kick-off pushes can no longer move a piece into its own box, and overlaps are settled by a search for the nearest legal free spot (0 rule breaks in 800 random restarts).

### Balance (Professional vs Professional, share of next goals scored by the team kicking off)
| | First kick-off (formation) | Random restart, v0.3 spacing | Random restart, final |
|---|---|---|---|
| 3-a-side | 49% (79/160) | 61% (201/329) | **55%** (362/664) |
| 5-a-side | 50% (63/125) | 54–60% | **58%** (256/444) |

Random shapes are less organised than formations, so moving first is worth more. Kick-off spacing barely moved it (60–64% for 3v3 across four settings); keeping the kicking team's pieces 260 units from the ball (`kickDR`) brought it to 55–58%, about where these runs bottom out. The conceding team kicks off, so this leaves a small catch-up edge (an Assumption that it reads as fair; switch random restarts off for strict balance). The AI's formation switch after a goal is skipped when restarts are random (positions come from the restart, not the formation).

## v0.3 (2026-12-21): Phases 3–6

### Fixed: kick-off balance
Each format now has its own kick-off spacing (`kickD`: [kicking team, receiving team] distance from the ball): 3v3 [70, 130], 5v5 [130, 74]. Professional vs Professional, share of next goals scored by the team kicking off: 3-a-side 30% → **47%** (95/203), 5-a-side 66% → **53%** (66/125). Both inside the 45–55% target.

### New
- **Career** (`career.js`): 5 divisions × 10 fictional clubs, double round robin (18 matches), top 2 up and bottom 2 down, a knockout cup each season (you plus 7 clubs from nearby divisions, QF after round 5, SF after 10, final after 15), simulated results elsewhere (Poisson from club strength), history, trophies, records, strength drift. Opponent level comes from club strength. Separate 3v3 and 5v5 saves.
- **Knockouts:** a level match goes to golden goal (12 flicks, next goal wins), then penalties.
- **Penalty Shootout** (`penalty.js`): best of five, then sudden death. The keeper commits a dive first, hidden; the taker shoots; both move at the same instant in the real physics. Neither side, human or computer, sees the other's choice. AI vs AI conversion 60–68%. A human keeper who guesses the side and dives with medium power saves almost every time; full power flies past the post. A human keeper is therefore a little stronger than the computer one (watch item).
- **Survival:** wins in a row; the opponent steps up a level every two wins; one defeat ends the run.
- **Cup Competition:** QF, SF, final against rising opposition.
- **Daily Finish** (`daily.js`): nine challenge types. A seeded layout per date, team size and physics version; a bounded search with the real physics must find a solution before a puzzle is used (otherwise the next seed is tried). Built in a Web Worker and cached per day. Attempts, first-try, streak and longest streak; practice after solving doesn't change the result; a solution replay after solving or three attempts.
- **Achievements** (15) and **Locker:** 9 pitches and 5 disc designs, unlocked by play. Cosmetic only.
- **AI in a Web Worker** (falls back to the main thread). The worker returns the same move as the main thread for the same seed.
- **Statistics:** filters for Career, Cup and Survival; mode tiles (Survival best, daily streaks, cups, titles, promotions, shootouts).
- **Accessibility:** a screen-reader live region announces turns, goals and results; sheets are marked as dialogs.
- **Phase 5:** packaging notes (`docs/packaging.md`).
- **Phase 6:** `server/referee.mjs`, the authoritative referee: validates turn, piece, numbers, ranges and sequence number; simulates to rest; publishes positions and a state hash; replays a move log to the same hash. Architecture in `docs/online-architecture.md`. Not deployed: it needs hosting (e.g. a Cloudflare Durable Object).

### Checks
- `tests/run.mjs`: 51 passed, 0 failed (new: golden goal, kick-off spacing, shootout rules and fairness, career seasons with promotion and relegation, daily puzzles deterministic and solvable, achievements, referee validation and replay).
- Browser run (iPhone size light, desktop dark): career with a cup tie won on penalties, Daily Finish solved, Survival, a full Cup, a full shootout, statistics, achievements, locker; no console errors.

### Known limits
- Daily Finish determinism relies on IEEE floating point; all major browsers agree in practice, but it isn't proven across every device. The stored layout plus the physics version is what's shared.
- Local-multiplayer penalties: the keeper's pull is visible while dragging; the other player should look away.

## v0.2 (2026-12-21): smoother movement (physics v2)

### Changes
- **Render interpolation.** Physics still runs at a fixed 1/120 s step (outcomes unchanged and deterministic), but each frame now draws between the last two steps. Before, a 60 Hz or 120 Hz screen showed 0, 1 or 2 physics steps per frame, which reads as judder.
  Measured on a flicked disc (iPhone 13 emulation, per-frame movement in px): before 16.9, 24.5, 8.0, 15.7, 22.8, 7.4; after 16.9, 16.3, 15.9, 15.5, 15.0, 14.6. Frame-to-frame unevenness over 40 frames: 108.7 → 11.7.
- **Smoother glide (physics v2).** Deceleration moved from constant braking towards drag proportional to speed, so pieces ease out instead of braking evenly and stopping dead. Disc k 1.25 → 1.6, mu 260 → 110; ball k 1.15 → 1.2, mu 150 → 85; stop threshold 6 → 3 u/s. Reach stays close to v1: a full-power disc travels ~800 units in ~1.9 s (v1 ~850 in 1.7 s).
- **Pitch cached** on an offscreen canvas (redrawn only on resize), canvas resolution capped at 2× (was 3×): less work per frame on phones.
- **Ball trail:** a faint 4-frame trail when the ball moves fast (off with reduced motion).

### Checks
- `tests/run.mjs`: 37 passed, 0 failed. Legendary move time 165 → 273 ms (longer play-outs).
- Quick balancing rerun: level order preserved in both formats, random play still ~0.05 goals a match.

### Correction: kick-off balance (pre-existing, not fixed yet)
v0.1 said "no first-turn advantage". That was measured only on the match's first kick-off. Counting every kick-off (Professional vs Professional), the team kicking off scores the next goal:

| | v1 physics | v2 physics |
|---|---|---|
| 3-a-side | 34% (80/232) | 30% (69/231) |
| 5-a-side | 54% (90/166) | 66% (94/143) |

3-a-side has a clear kick-off **disadvantage** in both versions. The 5-a-side change from 54% to 66% is within about two standard errors. Needs a kick-off rule or start-position fix, judged on this per-kick-off metric (target 45–55%).

## v0.1 (2026-12-21): Phases 1–2 core, Training Ground

### Technical decisions
- **Custom physics instead of Matter.js.** Only circles, a rectangle with two goal mouths, four posts and two nets are needed. A small engine (~200 lines) gives exact determinism (Daily Finish needs it), runs headless in Node for tests and AI, and costs no download. Fixed step 1/120 s × 4 substeps: the fastest object (ball, capped at 2,700 u/s) moves ≤ 5.7 units per substep, below the smallest combined radius (ball + post = 18), so nothing tunnels. Rendering is decoupled (requestAnimationFrame + accumulator), so frame rate never changes an outcome.
- **Friction model:** linear drag plus constant rolling friction; a full-power disc stops in about 1.7 s, the ball in 1–3 s with bounces.
- **Goals need the whole ball over the line** (`y + r < 0`). Discs can't enter the goals (the goal line is a wall for them), so pieces can't sit inside the net.
- **Box limit (anti-"park the bus"):** only the keeper and one outfield piece may rest in their own goal area; extras are moved to the area's edge at the end of the turn, with a visible note.
- **Pull distance in screen pixels:** full power needs 120–170 CSS px of drag on every device. The first build tied it to pitch units, giving full power in ~60 px on an iPhone.
- **AI = search over real physics play-outs.** Candidates are ghost-ball aims at the goal centre, inside each post, banked off either side wall, to team-mates, blocking moves and keeper repositioning, plus random flicks. Each is simulated to rest, then the position is scored: goal ±1000, field position, and both teams' one-flick scoring threat from geometry (shooter behind the ball, clear paths, blockers). Legendary also simulates the opponent's best reply to its top 5. Weaker levels see fewer options, judge more crudely and execute with more aim/power error (Beginner σ ≈ 6°, Legendary ≈ 0.5°). Same max power and rules as the player.
- **Tactical rules:** pass = first ball contact yours, then a different team-mate's, no opponent touch between, ball travels ≥ 2.5 disc widths and ends nearest your piece. One bonus flick per possession sequence (resets when the turn passes). Interception = your flick's last ball contact is an opponent's and the ball ends nearest them → their next turn has two flicks (counts as their one bonus). Spin curls the ball by up to ~±2 disc widths on a long shot.
- **Attributes (Tactical only), all physical:** GK radius +8%; DEF mass +28%; MID pull-to-power exponent 1.45 (finer low-power control); WNG mass −14%, friction −15%; STR max speed +8%.

### Test results
`node tests/run.mjs`: **37 passed, 0 failed** (formations, flick direction/power, stopping time, momentum, wall and post rebounds, goal-line rule, discs kept out of goals, tunnelling at max speed, determinism, 300 random flicks with no overlap or escape, spin limits, turn order, kick-off after goals, own goals, end conditions, forfeits, bonus flick rules, box limit, save/resume, every AI level legal and under 6 s).

AI move time in Node (5-a-side kick-off): Beginner 18 ms, Amateur 22 ms, Professional 57 ms, World Class 127 ms, Legendary 165 ms (≈0.5 ms per simulated flick).

### Balancing simulation (`node tests/sim.mjs`, 1,456 AI-vs-AI matches, arcade, first to 3)
Sides and kick-off alternated in every batch.

| Check | 3-a-side | 5-a-side | Reading |
|---|---|---|---|
| Random vs random, 400 matches | 0.07 goals/match, 0 stuck sims | 0.04, 0 stuck | Goals come from aim, not luck |
| Kick-off team W-L (all batches) | 142-155 | 148-145 | No first-turn advantage |
| Amateur vs Beginner | 16-9-5 | 19-10-1 | Each level beats the one below |
| Professional vs Amateur | 25-3-2 | 25-4-1 | |
| World Class vs Professional | 19-2-9 | 25-0-5 | |
| Legendary vs World Class | 24-1-5 | 18-12-0 | |
| Legendary vs Beginner | 16-0-0 | 16-0-0 | Skill decides |
| Advanced vs defensive | 20-3-1 | 18-6-0 | Defending alone doesn't win |
| Advanced vs rebound-only | 17-7-0 | 9-11-4 | Banking is strong in 5v5, not dominant |
| Goals/match, competent AIs | 2.7–3.9 | 1.4–3.5 | 5v5 lower-scoring, as intended |
| Own goals/match | ≤ 0.13 | ≤ 0.27 | |
| Tactical bonus flicks/match | 3.3 | 4.1 | One per sequence holds |

Formations against the balanced one (same AI, 16 matches each): 3v3 `2-0` 9-2-5, `0-2` 7-2-7; 5v5 `1-2-1` 5-8-3, `1-1-2` 4-5-7, `3-0-1` 9-2-5, `2-0-2` 6-3-7, `0-3-1` 7-3-6. No formation dominates at this sample size. Watch `3-0-1`/`2-0` (defensive, 9-5 in both formats) as samples grow.

### Known limits / next
- Balancing samples are small (16–30 per pairing); rerun at 200+ before tuning formations.
- AI runs on the main thread in time slices (14 ms per frame); a Web Worker would free the UI entirely on slow phones. Legendary is ~0.2 s a move in Node.
- Phase 3 (Career, Cup), Phase 4 (Daily Finish, Survival, Penalties, achievements, cosmetics) not started.
