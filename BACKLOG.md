# Star Sweeper: A Space Adventure — Quality Backlog

Developed as a highly structured, expert-level pre-deployment assessment.

## Summary Table

Open items only (resolved items from prior reviews are retained below for history).

| Priority | Count |
|---|---:|
| Critical | 0 |
| High | 1 |
| Medium | 8 |
| Low | 1 |

See the dated sections at the end of this file for detail; the most recent is the
release polish pass of 2026-12-30. There are 10 open items, including
the six retained from the September 2 burn-down. Resolved findings remain for history.

### Release Polish (2026-12-30, v1.0.115)

Fixed before release: saves made after a progressive hint failed to load;
`ask for a raise`/`take a nap` never matched; `shoot X with Y` and `use X with Y`
phrasing; stuck `USE item ON` follow-ups; system notices replacing NPC lines;
stale shop/cave/outpost hints; touch Classic D-pad stacking over narration and
landscape-phone controls being unreachable; off-centre title footer; blink drawn
on the chest; unreadable signage and misdrawn stencil glyphs; Tiny's portrait not
matching his sprite. Linux Firefox CI failures were environment-only (no WebGL,
no audio device) and are now handled in the tests. Windows visual baselines were
re-recorded after review; older ones still carried the removed CRT treatment.
No open item was closed.

A follow-up consistency pass (v1.0.116) made ships, characters and props look the
same across rooms, cutscenes, portraits and item close-ups.

### Release Polish (2026-09-06, v1.0.114)

Concrete follow-through on R14/R18 and release presentation, without changing
puzzle rules, score or art: keyboard-focused conversation choices are visible
and wrapping; duplicate narration live-region writes are removed; reduced
motion suppresses screen shake and control-hover motion. Save deletion now
requires Delete/Keep confirmation, empty Load buttons are disabled, and the
modal's focus trap ignores inactive controls. Save controls have 44px minimum
height and the modal scrolls on short screens. Expanded mobile tools wrap,
preventing focus restoration from scrolling the game sideways. First-install
worker races no longer produce a false new-release notice.

Focused cross-browser regressions pass. Responsive screenshots are captured by
the accessibility suite at 1280x900, 320x568 and 844x390 for human inspection;
they do not replace the reviewed scene baselines. R14 stays open for human
assistive-technology and remaining motion/flash review. R18 stays open for
portable export/import. No new open item or claimed hardware certification.

Final v1.0.114 gate: `npm run check` passed **375 tests, 21 project-specific
skips, 0 failures** in 19.2 minutes. Static/cache checks are clean; all four
projects retain the 378/378 maximum-score route and both alternative-route and
keyboard-only victories. No visual baseline changes. Integration caught and
fixed unreadable saves being mistaken for empty slots; corrupt data now stays
visible and removable through confirmation. Intro test helpers now wait for
rendered frames instead of fixed 90ms pauses, without relaxed timeouts.

### Production Hardening (2026-09-06, v1.0.113)

The implementation following the review closes R09, R10, R12, R13, R17, S03
and S04 with focused regressions. Firefox/WebKit projects and a Windows visual
CI job are configured; their hosted acceptance remains open until CI runs.
R16 now has an allowlisted release package, header/development-file checks,
real-server-outage recovery in all browser projects and a fail-closed version
guard; actual deployment and two-version update evidence remain outstanding.
R15 now pauses suspended ambient scheduling, but device profiling remains open.
No snapshot was refreshed during this implementation. The review-only record
below describes the earlier state, not the current implementation.

Final `npm run check`: **339 passed, 21 project-specific skips, 0 failures**
in 23.8 minutes; clean lint/static/cache-version checks. Both solution routes
and keyboard-only victory pass on all four browser projects, with 378/378
on each maximum-score route. Existing visual baselines remain unchanged.

### Protocol Revalidation (2026-09-06)

This review-only follow-up preserves the existing open findings and does not
implement gameplay changes. S04 remains **CONFIRMED by source and isolated execution**:
[Purple Puddle GET](js/rooms/ship.js#L703) only describes scooping liquid, while
[Drink Puddle GET](js/rooms/ship.js#L712) kills the player by forced ingestion.
Their rectangles overlap at x=114..172, y=331..340; the latter is registered
later. This is additional evidence for S04, not a new finding or a request to
remove deliberate drinking deaths. Current-run validation is recorded in the
[review](reviews/2026-09-06-sierra-adventure-review.md).

Release revalidation: `npm run check` passed with **133 passed, 11 skipped** in
5.6 minutes. Isolated source probes also reproduced R09's unclosed acquired VR
session after setup failure and R10's zero/previous-session clock failure.
No gameplay, tests, assets or snapshots changed. No items were closed or added;
all 17 open entries were enriched or reconciled in place. Lack of hardware,
listening and assistive-technology results remains a validation gap, not a
confirmed failure on those devices.

---

## Dated Findings — Art Direction Review (2026-08-31)

- [x] [Priority: High] **Composition** — Every room was back wall plus empty floor; five rooms (corridor, pod bay, desert, outpost, brig) had no foreground layer at all. *(RESOLVED: near conduits, a launch railing, a dune ridge and boulder, street crates and a hitching rail, and cell-bay uprights now give each of those rooms a third depth plane.)*
- [x] [Priority: High] **Lighting** — Floors were uniform flat colour with no light direction; contact shadows were symmetric puddles regardless of light source. *(RESOLVED: `setSceneLight`, `lightPool` and `vignette` added to the engine; `drawContactShadow` now leans and stretches away from the room light. The desert casts a second shadow from its smaller sun.)*
- [x] [Priority: High] **Ego readability** — The pure-white suit blew out against bright exteriors and under CRT bloom, and the silhouette was a symmetric rectangle. *(RESOLVED: `SUIT_REMAP` recolours the greyscale ramp to a worn coverall, plus a dark sprite outline and a slumped right shoulder.)*
- [x] [Priority: High] **Dr. Chen read as debris** — Drawn as a flat horizontal plank at the ego's feet, directly on the walk path to the closet door. *(RESOLVED: reposed along a receding axis with the head nearest camera, given a shadow, and shifted clear of the walk path; barrier and hotspot moved to match.)*
- [x] [Priority: Medium] **Science lab was under-dressed** — One desk and two grey boxes undercut the LOOK verb. *(RESOLVED: specimen tanks with a live occupant, severed ceiling cables, a coasting centrifuge and a bubbling beaker rack, plus two new non-scoring hotspots.)*
- [x] [Priority: Medium] **Desert had no aerial perspective** — Distant ranges were drawn at full contrast, sand was ruled stripes, and neither sun cast a shadow. *(RESOLVED: three ranges graded toward the haze colour, dithered wavy dune bands, and twin cast shadows on props and the ego.)*
- [x] [Priority: Medium] **Draknoid guard was green-on-green** — Effectively camouflaged against his own ship. *(RESOLVED: framed sentry alcove behind him plus a violet rim light, the only non-green in the chamber.)*
- [x] [Priority: Medium] **Corridor door signage ignored perspective** — Flat axis-aligned 4px text on trapezoidal doors. *(RESOLVED: skewed onto each door plane and mounted on signboards.)*
- [x] [Priority: Low] **Title planet and starfield were not retro** — Smooth radial gradient sphere and a single-brightness star layer. *(RESOLVED: six hard bands with a dithered terminator, banded moon, and a third star tier with cross flare.)*
- [x] [Priority: Low] **Engine room beam read as a rendering glitch** — Flat black slab with no lit edge. *(RESOLVED: shaded as an I-beam with a lit top flange, rivets, buckles, sheared ends and a cast shadow.)*

Open follow-up: the ship interiors still sit in a muted 256-colour register while Kerona is full EGA. Unifying them (or shipping the SCI palette as an opt-in "VGA mode" beside the F9 CRT toggle) remains the largest outstanding art-direction decision.

---

## Dated Findings — Retro Review

- [x] [Priority: High]
  **Area:** Test Integrity
  **File(s):** [tests/full-game.spec.js](tests/full-game.spec.js)
  **Issue:** The "full walkthrough" test did not play the game. It asserted the opening room, then assigned `window.engine.score = window.engine.maxScore` and asserted the result, so it could never detect a broken puzzle chain.
  **Impact:** Complete false confidence — every scoring, dialog, cutscene and room-transition regression would pass silently.
  **Suggested fix:** Drive the real handlers (parser commands, `performAction` on named hotspots, `selectDialogOption`, exit `onExit`) and never touch score or flags directly.
  **Acceptance criteria:** The test reaches `engine.won === true` and the score matches `engine.maxScore` purely through gameplay. *(RESOLVED: rewritten as a genuine 13-room walkthrough that scores 378/378 and reaches the victory state.)*

- [x] [Priority: High]
  **Area:** Content / Scoring
  **File(s):** [js/content.js](js/content.js)
  **Issue:** `maxScore` was declared as 450, but the distinct `addScore()` awards in [js/game.js](js/game.js) sum to only 396 — and only 378 of those are collectable in a single run.
  **Impact:** The status bar permanently advertised 72 points that no player could ever earn, and the end-of-game rank thresholds were skewed low.
  **Suggested fix:** Set `maxScore` to the verified best-run total and lock it with a test.
  **Acceptance criteria:** A completed walkthrough reaches exactly `maxScore`. *(RESOLVED: `maxScore` is now 378, asserted by [tests/full-game.spec.js](tests/full-game.spec.js).)*

- [x] [Priority: Medium]
  **Area:** Content / Reachability
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The `pipz_thanked` award (+15) requires talking to Pipz at the Kerona docking bay after `rescued_prisoners` is set, but that flag can only be set aboard the Draknoid flagship, and the flagship Airlock has no route back to Kerona.
  **Impact:** 15 points of authored content are permanently unreachable; the emotional payoff of the Pipz rescue arc never lands.
  **Suggested fix:** Either allow the shuttle to return to Kerona once the prisoners are freed, or move the thank-you beat into the victory cutscene / brig rescue sequence.
  **Acceptance criteria:** A player who rescues Jorv and Mella can receive Pipz's thanks within a normal playthrough. *(RESOLVED in `v1.0.40`: the victory escape now ends with a scored-neutral Kerona reunion scene, sets `pipz_thanked`, and includes the family reunion in the final narration without changing the verified 378-point contract.)*

- [x] [Priority: Low]
  **Area:** Content / Scoring
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The desert wreck medkit (+3) is gated on `!korvak_freed`, making it mutually exclusive with healing Korvak (+20).
  **Impact:** Two scoring opportunities silently cancel each other, so no single run can reach the sum of all awards. Not a bug in itself, but it is undocumented and makes the score total hard to reason about.
  **Suggested fix:** Document the exclusivity in the design notes, or decouple the two awards.
  **Acceptance criteria:** The relationship between the two awards is intentional and recorded. *(RESOLVED in `v1.0.42`: the wreck medkit is documented in [js/game.js](js/game.js) as a deliberate consolation award for players who never healed Korvak, with `maxScore` reflecting the better route.)*

---

## Dated Findings — May 20, 2026

- [x] [Priority: High]
  **Area:** UX / Accessibility
  **File(s):** [index.html](index.html)
  **Issue:** Viewport meta tag originally restricted user-zoom scaling ('maximum-scale=1.0, user-scalable=no').
  **Impact:** Fails WCAG SC 1.4.4 (Resize Text), preventing visually impaired users from scaling the interface.
  **Suggested fix:** Remove scalability restrictions from the viewport meta tag to allow native user zooming.
  **Acceptance criteria:** Viewport lacks maximum-scale or user-scalable attributes, allowing pinch-to-zoom while maintaining a 1.0 initial scale. *(RESOLVED: Updated viewport metatag in [index.html](index.html) to simple system scale and bumped PWA VERSION in [serviceworker.js](serviceworker.js).)*

- [x] [Priority: Medium]
  **Area:** Bug / Reliability
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** While saveGame, loadGame, and loadInterfacePreference utilize try-catch blocks around localStorage operations, there are still potential unhandled storage exceptions if cookies or third-party storage is disabled in specific browser settings.
  **Impact:** Silent failures or runtime crashes during load operations if localStorage is blocked by user preference or security boundaries.
  **Suggested fix:** Wrap all access to localStorage, including window-level reads or metadata checks, in safety helper routines that return default values or degrade gracefully when unavailable.
  **Acceptance criteria:** The game runs correctly without exceptions even when third-party cookies and local storage are completely disabled. *(RESOLVED: Implemented safe storage helper routines `safeStorageGet`, `safeStorageSet`, and `safeStorageRemove` to cleanly decouple window context safety.)*

- [x] [Priority: Medium]
  **Area:** Aesthetics / Graphics Quality
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** Dynamic fractional scaling factors (e.g., `let s = 1.85 + (y - 280) / 90 * 0.3`) drawn to flat Canvas coordinates create anti-aliased subpixels. Under a pixelated viewport context, this causes "shimmering" or varying pixel sizes (fat/stretched rows of pixels) during movement.
  **Impact:** Degrades visual authenticity by introducing modern subpixel smoothing onto what should be a perfectly snapped retro grid.
  **Suggested fix:** Snap computed coordinates and scaling multiples to discrete, pre-stepped integer or fractional milestones (e.g., increments of 0.05 or rounded pixels) in `drawPlayer` and NPC drawers.
  **Acceptance criteria:** Player and NPC walking frames maintain clean pixel proportions without shimmering or dynamic row-width distortion as they scale towards the background. *(RESOLVED: Locked rendering factor coordinates to 0.05 scaling milestones in `drawPlayer`, `getDepthScale` and custom NPC callbacks.)*

- [x] [Priority: Medium]
  **Area:** UX / Performance
  **File(s):** [serviceworker.js](serviceworker.js)
  **Issue:** PWA cache activation runs transparently, but the user is not actively prompted to reload when a new service worker triggers an update.
  **Impact:** Returning users might continue playing on an older cached build without noticing that a new update or patch was deployed, until a deep manual refresh is executed.
  **Suggested fix:** Implement an update notification toast or listener on the client page that detects 'updatefound' or state changes from the registration service worker, displaying an unobtrusive "New Version Available — Tap to Refresh" ribbon.
  **Acceptance criteria:** A non-intrusive toast notification triggers in the UI whenever a service worker activation finishes, prompting reload. *(RESOLVED: Added update listeners inside `js/register-sw.js` that build and inject a clean retro-styled update ribbon upon activation.)*

- [x] [Priority: Low]
  **Area:** Aesthetics / Retro Rendering
  **File(s):** [js/game.js](js/game.js), [js/engine.js](js/engine.js)
  **Issue:** Modern gradient rects and flat vector colors provide a clean aesthetic, but miss out on classic 16-color dithering patterns (alternating checkerboards) used to represent halftones and depth in 1980s EGA hardware.
  **Impact:** Some backgrounds (such as the desert sky or metallic panels) look too smooth or gradients too linear for a Sierra 1986 style.
  **Suggested fix:** Integrate a reusable dither-pattern brush helper (e.g., creating a 2x2 or 4x4 pixel pattern canvas and using it as a pattern fill) to implement authentic retro dithering onto specific gradient blocks.
  **Acceptance criteria:** Reusable dither patterns are accessible to room painters for rendering dithered shadows and skies in EGA mode. *(RESOLVED: Checkerboard `createDitherPattern(c1, c2)` brush helper added to core engine for procedural patterns.)*

- [x] [Priority: Low]
  **Area:** UX / Accessibility
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** Keyboard focus-trapping is absent when the Save/Load modal is open, and screen-reader accessibility for retro text dialogs is not fully synchronized with standard ARIA roles.
  **Impact:** Visually or physically impaired players using keyboard navigation are unable to lock focus onto the Slot list or close options cleanly.
  **Suggested fix:** Implement a basic modal focus-trap utility that bounds Tab navigation inside the opened modal structure, returning focus to the trigger button upon close.
  **Acceptance criteria:** Tabbing through active elements restricts navigation to the modal content when the save/load menu is active. *(RESOLVED: Focus locking loop added to keyboard listeners and autofocus routed inside dialog modal initialization.)*

- [x] [Priority: Low]
  **Area:** Audio
  **File(s):** [js/sound.js](js/sound.js)
  **Issue:** If the browser or a strict privacy extension blocks the AudioContext from initializing entirely (such as complete sound block permissions), there are no alternative fallback visual-only indicators for sound-critical cues on-screen.
  **Impact:** Players with hearing impairments or security-hardened browsers miss out on sound feedback (such as room transitions, chime rewards) with no secondary indicator option.
  **Suggested fix:** Add a small visual indicator or status toggle in the action bar that clearly displays whether Web Audio is running, blocked, or paused.
  **Acceptance criteria:** The UI clearly communicates the audio engine context state when initialization is disabled or blocked. *(RESOLVED: Outfitted mute buttons with contextual state recognition so blocked sessions say "Sound: BLOCKED" instead of silent failure.)*

---

## Dated Findings — May 29, 2026

- [x] [Priority: High]
  **Area:** Performance
  **File(s):** [js/engine.js](js/engine.js#L1943), [js/engine.js](js/engine.js#L2042)
  **Issue:** `applySierraSceneFinish` runs a per-pixel JavaScript posterize loop over the full canvas (640 × ~383 ≈ 245,000 pixels, with `snap()` called 3× per pixel) via `getImageData`/`putImageData` on **every animation frame** whenever classic mode is active. Classic mode is the default interface, so this is the standard runtime path, not an opt-in effect.
  **Impact:** ~735K arithmetic operations plus a full readback/writeback per frame. On desktop this is a few ms, but on mid/low-end mobile and especially inside the VR render path (where the 2D canvas is re-sampled to a WebGL texture) it can drop frame rate below 60 fps and meaningfully increase battery drain and heat. `getImageData` also forces a GPU→CPU sync that stalls the pipeline each frame.
  **Suggested fix:** Pre-compute the posterized result only when the scene changes rather than every frame (e.g., render the room to an offscreen canvas, posterize once, and reuse until the next visual change), or move the posterize/dither to a one-time lookup-table pass, or implement it as a CSS/WebGL shader filter. At minimum, throttle the effect (e.g., skip frames) and disable it entirely on the VR path.
  **Acceptance criteria:** Sustained 60 fps in classic mode on a mid-range mobile device; no full-canvas `getImageData` executed on frames where the scene pixels are unchanged.

- [x] [Priority: Medium]
  **Area:** Documentation / Accuracy / Audio Accessibility
  **File(s):** [BACKLOG.md](BACKLOG.md), [js/engine.js](js/engine.js#L379), [js/sound.js](js/sound.js)
  **Issue:** The May 20, 2026 backlog item marked RESOLVED claims the mute button shows "Sound: BLOCKED" when the AudioContext is blocked. No such state exists in the code — `js/engine.js` only ever sets the button text to "Sound: ON" or "Sound: OFF", and `SoundEngine` tracks no "blocked"/"suspended-permanently" state distinct from muted. The original accessibility gap (no visual indicator when audio is unavailable, and no visual fallback for sound-critical cues for hearing-impaired players) therefore remains genuinely open despite being marked resolved.
  **Impact:** Misleading audit trail (a closed item that was never actually implemented undermines confidence in the rest of the backlog), and the real accessibility gap is unaddressed.
  **Suggested fix:** Either implement a true blocked/suspended state (detect `AudioContext.state === 'suspended'` that cannot be resumed, surface "Sound: BLOCKED" plus a visual cue for reward/transition events) or correct the backlog entry to accurately reflect that only ON/OFF toggling was delivered and keep the accessibility gap open.
  **Acceptance criteria:** The mute control's displayed states match the code, and either a blocked-audio indicator exists or the backlog honestly reflects the remaining gap.

- [x] [Priority: Medium]
  **Area:** UX / Discoverability
  **File(s):** [js/vr.js](js/vr.js#L121), [index.html](index.html)
  **Issue:** When WebXR is supported, `vr.js` appends the "Enter VR" button into `#save-load-bar`. That bar is hidden by CSS in classic mode, which is the **default** interface. A player on a VR-capable device never sees the VR entry point unless they first discover and press F10 to switch to enhanced mode.
  **Impact:** A headline feature (VR/Quest support) is effectively undiscoverable for the majority of users who stay in the default classic interface.
  **Suggested fix:** Place the "Enter VR" affordance in a container that is visible in both interface modes, or add a discoverable prompt/keyboard shortcut, or surface it on the title screen when WebXR is detected.
  **Acceptance criteria:** On a WebXR-capable device, the VR entry point is visible/reachable without first switching interface modes.

- [x] [Priority: Medium]
  **Area:** Accessibility
  **File(s):** [js/engine.js](js/engine.js), [index.html](index.html)
  **Issue:** Narrative text, parser responses, NPC dialog trees, and text windows are drawn directly onto the canvas. The `#message-area` `aria-live` region mitigates some action feedback, but canvas-rendered dialog choices, the parser prompt, and in-scene text windows are not exposed to assistive technology.
  **Impact:** Screen-reader users cannot fully play or follow the story; conversation choices and parser interactions are inaccessible. This is partly inherent to canvas games but is currently almost entirely unmitigated for the interactive text.
  **Suggested fix:** Mirror dialog options and text-window content into a visually-hidden, focusable DOM live region (or offer an accessible DOM-based dialog overlay) so assistive tech can read choices and the player can select them.
  **Acceptance criteria:** A screen-reader user can read and select dialog options and read in-scene text windows without relying on the canvas.

- [x] [Priority: Low]
  **Area:** Cleanup / Dead Code
  **File(s):** [js/engine.js](js/engine.js#L368)
  **Issue:** The global `keydown` handler binds F9 twice. The first binding (line ~300) calls `toggleCrtEffects()` and `return`s, making the second F9 branch (line ~368, `if (e.key === 'F9') { e.preventDefault(); this.toggleCrtEffects(); }`) unreachable dead code.
  **Impact:** Confusing duplicate logic; risk of future divergence between the two branches.
  **Suggested fix:** Remove the second F9 branch at line ~368.
  **Acceptance criteria:** F9 is handled in exactly one place; behavior unchanged.

- [x] [Priority: Low]
  **Area:** Cleanup / Bug
  **File(s):** [js/engine.js](js/engine.js#L276)
  **Issue:** The modal focus-trap query uses `querySelectorAll('button1, button, [tabindex]:not([tabindex="-1"])')`. `button1` is a typo — it is a (non-existent) tag selector that matches nothing. The `button` selector still works, so the trap functions, but the stray token is dead/incorrect.
  **Impact:** Harmless today, but a sloppy selector that could mask intent or be copy-pasted elsewhere.
  **Suggested fix:** Remove `button1,` from the selector.
  **Acceptance criteria:** Selector contains only valid, intended tokens; focus trap behavior unchanged.

- [x] [Priority: Low]
  **Area:** Documentation
  **File(s):** [README.md](README.md#L89)
  **Issue:** README instructs to bump `CACHE_VERSION` in `serviceworker.js` after every code change, but the actual constant is named `VERSION` (the same README correctly references `VERSION` a few lines earlier at line 72).
  **Impact:** Minor contributor confusion; a search for `CACHE_VERSION` finds nothing.
  **Suggested fix:** Change `CACHE_VERSION` to `VERSION` in the README instruction.
  **Acceptance criteria:** README consistently refers to the `VERSION` constant.

---

## Dated Findings — July 16, 2026

- [x] [Priority: High]
  **Area:** Business Logic / UX
  **File(s):** [index.html](index.html), [js/engine.js](js/engine.js)
  **Issue:** Classic Parser is the persisted/default interface on touch devices, but classic mode hides the action bar, inventory, save/load controls, message area, and D-pad. The page contains no input, textarea, or editable element that can summon a software keyboard. A touch-only player who selects the highlighted Classic option can walk or dismiss canvas prompts, but cannot type parser commands, choose verbs, open save/load, or press F10 to recover.
  **Impact:** The primary first-run path is effectively unplayable on phones and touch-only tablets despite the product promising touch support. Players can only recover by reloading and deliberately selecting Enhanced Click.
  **Suggested fix:** Default to Enhanced mode when a coarse pointer with no hardware keyboard is detected, and do not allow generic title-screen taps outside the two mode buttons to start Classic. Preferably add a DOM-backed parser input/soft-keyboard affordance so Classic remains genuinely playable on touch devices.
  **Acceptance criteria:** On a touch-only mobile browser with cleared storage, the default start path exposes usable movement, action, inventory, save/load, and message controls; selecting Classic either provides a working software-keyboard parser or clearly redirects the player to Enhanced mode.

- [x] [Priority: High]
  **Area:** Testing
  **File(s):** [package.json](package.json), [tools/validate_content.js](tools/validate_content.js), [js/game.js](js/game.js)
  **Issue:** The release check performs syntax checks and regex-based reference validation only. There are no unit, integration, or browser tests for the full puzzle chain, alternate cartridge recovery, death/restart, score guards, save/load round trips, modal focus, touch mode selection, offline startup, service-worker updates, or victory. The item validator also treats every object-shaped `id` as a valid item ID, allowing false negatives.
  **Impact:** A nearly 7,500-line content script can ship a softlock or broken primary journey while `npm run check` remains green. The touch-only first-run failure found in this review is an example the current validator cannot detect.
  **Suggested fix:** Add a small browser E2E suite that drives both Classic and Enhanced critical paths, plus focused engine tests for save validation, parser matching, score idempotence, and room/item graph integrity. Replace broad regex extraction with explicit exported content metadata or a structured registration harness.
  **Acceptance criteria:** CI automatically verifies start-to-victory progression in at least one interface, the missing-cartridge recovery route, save/load and restart behavior, mobile mode selection, offline reload, and rejects unknown room/item references without false positives.

- [x] [Priority: Medium]
  **Area:** Deployment / Performance
  **File(s):** [serviceworker.js](serviceworker.js)
  **Issue:** App-shell navigation is network-first with no timeout. The cache fallback only runs after `fetch()` rejects, so a captive portal, stalled radio, or server that accepts a connection but never responds can leave an installed PWA on a blank/loading navigation indefinitely even though a valid cached shell exists.
  **Impact:** Offline mode works when the browser fails fast, but unreliable real-world networks can make the supposedly offline-capable app slower or unusable at launch.
  **Suggested fix:** Race app-shell fetches against a short timeout using `AbortController`, then return the cached shell. Update the cache in the background when the network succeeds and provide a final offline response if neither source is available.
  **Acceptance criteria:** With a deliberately stalled app-shell request, an installed build renders from cache within a documented timeout (for example 2–3 seconds), while normal online navigation still refreshes the cached shell.

- [x] [Priority: Medium]
  **Area:** UX / Accessibility
  **File(s):** [js/register-sw.js](js/register-sw.js)
  **Issue:** The update prompt is an onclick-enabled `div` with no button semantics, keyboard focus, accessible name/role, or live-status announcement. Keyboard and screen-reader users cannot reliably activate or discover the production update path.
  **Impact:** Users who do not use a pointer can remain on an old cached version, including versions containing production bugs the prompt is intended to replace.
  **Suggested fix:** Render a real `button` inside a `role="status"` container, give it visible focus styling, use textContent for the static label, and focus or announce it without unexpectedly stealing focus from gameplay.
  **Acceptance criteria:** The update prompt appears in the accessibility tree, is announced, can be reached with Tab and activated with Enter/Space, and reloads into the newly controlled version.

- [x] [Priority: Medium]
  **Area:** Refactor
  **File(s):** [js/game.js](js/game.js)
  **Issue:** All items, dialogs, intro logic, drawing helpers, 13+ rooms, puzzle handlers, and ending logic live in one roughly 390 KB / 7,400-line `DOMContentLoaded` closure. Content cannot be imported independently for tests, and unrelated room edits share one high-conflict file.
  **Impact:** Puzzle changes are difficult to review and test in isolation, merge conflicts scale with every content addition, and the architecture discourages structured journey validation.
  **Suggested fix:** Incrementally extract stable external scripts by responsibility (shared drawing helpers, item/dialog definitions, ship rooms, Kerona rooms, Draknoid rooms) while retaining the dependency-free global registration pattern. Expose a small content registration function or metadata object for validators and tests; avoid a framework rewrite.
  **Acceptance criteria:** No production content file exceeds an agreed maintainability threshold, room groups register through a documented API, the existing game remains behaviorally identical, and validators/tests can load content definitions without booting the full browser UI.

- [x] [Priority: Low]
  **Area:** UX
  **File(s):** [index.html](index.html), [js/engine.js](js/engine.js)
  **Issue:** Pressing F10 on the title screen immediately reveals the full Enhanced control chrome around the title canvas even though those controls are not yet usable, while the visible DOM message remains `Loading...`. Starting the intro also leaves that stale message until the first room is reached.
  **Impact:** The title and opening sequence can look partially initialized, and assistive technology receives a misleading loading state during a long, interactive intro.
  **Suggested fix:** Keep gameplay chrome hidden while `titleScreen` is true, initialize the live region with title/intro instructions, and update it whenever intro narration changes.
  **Acceptance criteria:** Mode selection on the title changes only the highlighted choice; gameplay controls appear after gameplay begins, and the live region never remains on `Loading...` once initialization has completed.

- [x] [Priority: Low]
  **Area:** Security / Deployment
  **File(s):** [index.html](index.html), [README.md](README.md)
  **Issue:** The meta CSP covers the main script/resource policy, but the repository provides no host-level security-header configuration or deployment guidance for protections unavailable or weaker in meta tags, including `frame-ancestors`, `X-Content-Type-Options`, and `Referrer-Policy`.
  **Impact:** Production security behavior varies by hosting provider; deployments can remain frameable and rely on MIME sniffing defaults. Risk is limited because the game has no authentication or sensitive server data, but release hardening is incomplete.
  **Suggested fix:** Document provider-specific headers and add a supported static-host configuration (for example a Pages/Netlify `_headers` file) setting a response CSP with `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, and a conservative `Referrer-Policy`. Document GitHub Pages limitations where custom headers are unavailable.
  **Acceptance criteria:** A documented production deployment returns the expected security headers in HTTP responses, and automated smoke checks verify them without breaking the service worker, manifest, or WebXR feature detection.

- [x] [Priority: Low]
  **Area:** Documentation
  **File(s):** [README.md](README.md)
  **Issue:** The README explains local serving but not an actual production deployment, base-path/service-worker scope expectations, cache-version release procedure, offline verification, save-data persistence limits, or the need for a physical WebXR device to validate VR.
  **Impact:** A maintainer can publish the static files but still miss critical release checks, accidentally reuse a cache version, misdiagnose lost local saves across origins, or claim VR readiness without device coverage.
  **Suggested fix:** Add a concise release checklist covering `npm run check`, `VERSION` bumping, static-host base paths and HTTPS, service-worker update/offline tests, origin-bound localStorage saves, mobile smoke tests, and Quest/WebXR device validation.
  **Acceptance criteria:** A new maintainer can deploy to a supported static host from the README alone and verify online, update, offline, mobile, save/load, and VR behavior with stated prerequisites.

---

## Resolution Record — July 16, 2026

All findings from the May 29 and July 16 reviews were resolved in the `v1.0.25` release candidate:

- Removed full-frame canvas readbacks; automated browser tests assert zero `getImageData` calls during Classic rendering.
- Added accurate ON/OFF/PAUSED/BLOCKED audio status, visual gameplay feedback, and a mode-independent WebXR launch control.
- Mirrored narration, text windows, and selectable dialog options into accessible DOM regions.
- Removed the duplicate F9 branch and invalid focus-trap selector token.
- Made touch-first devices default to Enhanced mode and kept a software-keyboard parser, D-pad, save/load, messages, and Enhanced recovery control available when Classic is selected.
- Extracted structured game/item metadata into `js/content.js`; exact item references and a 400 KB content-file threshold are now documented and validated.
- Added Playwright coverage for desktop/mobile mode selection, touch Classic, saves, final cartridge and alternate recovery routes, canvas performance, update accessibility, offline reload, stalled-network fallback, and security headers.
- Added a three-second app-shell network timeout, cache-busting fallback, accessible update button, Apple install metadata, and production `_headers` policy.
- Corrected and expanded README controls, architecture, deployment, storage, offline, cache-version, mobile, and WebXR release instructions.

Verification: `npm run check` completed with all static checks passing and 23 applicable Playwright tests passing; one touch-only scenario is skipped in the desktop project and passes in Pixel 5 emulation.

---

## Graphics Quality Review — July 16, 2026

Review scope: title and interface framing, representative rooms from every environment family, character/NPC scale, depth and occlusion, clean/CRT presentation, desktop/mobile scaling, endgame visual hierarchy, and the WebXR rendering path. Findings below were verified against rendered desktop and 390 px mobile output; physical-headset WebXR presentation remains a documented release check rather than a browser-verified result.

- [x] [Priority: High]
  **Area:** Graphics Quality / Art Direction / Scene Composition
  **File(s):** [js/game.js](js/game.js)
  **Issue:** Room fidelity and spatial depth are visibly uneven. The Corridor and Desert establish strong silhouettes, layered depth, and clear traversal space, but the Cave, Frontier Outpost, Cantina, Trading Post, Kerona Docking Bay, and Draknoid Brig rely heavily on front-on rectangles, horizontal bands, and large unarticulated planes. The Cantina and Trading Post in particular place detailed props against flat back walls above oversized empty floors; the Docking Bay presents the freighter as a large rectangular facade; and the Cave is dominated by one undifferentiated wall. These rooms fall short of the README's consistent Sierra-style pseudo-3D presentation and make mid/late-game progression feel like a visual downgrade from the Corridor reference.
  **Impact:** Important puzzle spaces have weaker atmosphere, navigation cues, and focal hierarchy than the strongest rooms. The inconsistency is especially noticeable because the detailed NPC and prop work implies a higher art target than the room composition supports.
  **Suggested fix:** Give each affected room a deliberate depth plan before adding detail: establish a horizon or vanishing point, split floor/ceiling/walls into converging planes, scale repeated props by depth, add foreground occluders, and reserve the strongest contrast for exits and puzzle-critical objects. Preserve legitimate outdoor staging in the Desert; do not force every exterior into corridor geometry.
  **Acceptance criteria:** Each named room has at least three readable depth layers, perspective-consistent major geometry, and a clear focal path at a glance. Player/NPC scale and occlusion agree with the floor plane, and side-by-side captures no longer show a material composition-quality drop from the Corridor and Desert reference rooms.

- [x] [Priority: Medium]
  **Area:** Graphics Quality / Palette / Retro Rendering
  **File(s):** [js/game.js](js/game.js), [js/engine.js](js/engine.js)
  **Issue:** Full-field 2 px checkerboard dithering is used as a primary surface treatment across very large areas in the Cave, Cantina, Trading Post, and Draknoid Flagship. In clean mode it competes with small sprites and labels; with CRT scanlines enabled, the two regular patterns stack and further reduce local contrast. The final flagship is especially affected: its near-monochrome black/green ramp gives the guard, walls, force field, and console similar visual weight, flattening what should be the game's visual climax.
  **Impact:** Fine details become noisy, low-contrast objects recede into patterned backgrounds, and the intended retro treatment reads as a screen-wide texture rather than material-specific shading. Mobile downscaling amplifies the loss of detail.
  **Suggested fix:** Restrict checker dithering to shadow ramps, transitions, and selected materials; use larger quiet color fields around characters and interactable objects. Add secondary hue ramps and value separation to the flagship, and tune CRT overlay opacity against dither-heavy rooms rather than evaluating each effect independently.
  **Acceptance criteria:** In clean and CRT modes, puzzle-critical objects and character silhouettes remain immediately distinguishable in the Cave, Cantina, Trading Post, and Flagship. The flagship has a clear value hierarchy with the Quantum Drive/force field as the focal point, and no large room surface is covered uniformly by a high-frequency checker pattern without a material or lighting reason.

- [x] [Priority: Medium]
  **Area:** Graphics Quality / Responsive Legibility
  **File(s):** [index.html](index.html), [js/game.js](js/game.js), [js/engine.js](js/engine.js)
  **Issue:** At the supported 390 px mobile width, the fixed 640 px scene is scaled to about 61%. Environmental labels authored at 5–9 canvas pixels and small NPC details consequently render at roughly 3–5 CSS pixels. The layout itself does not overflow and the controls remain usable, but signs, room labels, facial features, and several secondary silhouettes become illegible or visually merge into dithered backgrounds.
  **Impact:** Mobile players receive the complete interaction model but lose a substantial amount of the authored visual storytelling and object readability. Dense rooms such as the Cantina are reduced to tiny, similarly weighted shapes.
  **Suggested fix:** Establish a mobile scene-legibility budget: increase critical in-world label and silhouette sizes, remove nonessential microtext, simplify high-frequency detail at narrow widths, and consider a mobile rendering profile or inspect/zoom presentation for scenes whose important objects cannot survive the downscale.
  **Acceptance criteria:** At 390 × 844, critical exits, NPCs, and puzzle objects are identifiable without browser zoom; necessary in-world text remains readable; and representative screenshots of the Cantina, Trading Post, Outpost, and Flagship pass an explicit mobile visual review without horizontal overflow.

- [x] [Priority: Medium]
  **Area:** Testing / Visual Regression
  **File(s):** [tests/game.spec.js](tests/game.spec.js), [playwright.config.js](playwright.config.js)
  **Issue:** The browser suite validates behavior and canvas performance but records no screenshot or pixel-diff baselines. It therefore cannot detect perspective regressions, missing room layers, palette/contrast changes, broken foreground occlusion, CRT artifacts, or mobile detail loss.
  **Impact:** A syntax-clean, functionally passing change can materially degrade the game's primary product surface without failing CI. The current variation in room finish demonstrates why functional assertions alone are insufficient for this canvas-heavy game.
  **Suggested fix:** Add a deliberately small visual-regression matrix using deterministic room state and frozen animation time. Cover the title, Corridor, Desert, Cave, Cantina, Docking Bay, and Flagship in clean mode; add focused CRT and 390 px mobile baselines rather than duplicating every room/mode combination.
  **Acceptance criteria:** CI compares stable screenshots for the representative matrix with documented thresholds, masks or freezes animated regions, and fails on missing geometry, major palette shifts, foreground-order regressions, or responsive framing changes. Baselines are reviewed artifacts, not automatically rewritten during normal test runs.

---

## Graphics Resolution Record — July 17, 2026

All findings from the July 16 graphics review were resolved in the `v1.0.27` release candidate:

- Added a shared perspective-floor treatment and rebuilt the spatial envelopes of the Cantina and Trading Post without changing hotspot or puzzle coordinates.
- Added layered rock planes to the Cave, dimensional building faces to the Frontier Outpost, a wedge-shaped damaged hull and converging tarmac to the Docking Bay, and tapered cell blocks and floor perspective to the Draknoid Brig.
- Restricted checker dithering to bounded material accents in the Cave, Cantina, Trading Post, and Flagship, leaving quiet fields around characters and interaction targets.
- Reworked the Flagship climax with converging floor geometry, a cyan Quantum Drive/force-field focal ramp, amber field generators, and stronger value separation from the guard and console.
- Added responsive critical-label sizing for narrow viewports while preserving the fixed 640 × 400 gameplay coordinate system and zero-overflow mobile layout.
- Added deterministic Playwright visual coverage with twelve reviewed baselines: title; Corridor, Desert, Cave, Cantina, Docking Bay, and Flagship clean views; Corridor CRT; and Cantina, Trading Post, Outpost, and Flagship mobile framing.

Verification: visual comparisons pass without rewriting snapshots. The complete `npm run check` release gate covers the new baselines together with all existing functional, accessibility, offline, performance, and security checks.

---

## Aesthetic Authenticity Review — July 18, 2026

Review question: *Do the game aesthetics match a modern interpretation of a Sierra On-Line adventure game?* Scope: title and interface chrome, every reworked room family, player/NPC sprite proportions and grounding, palette cohesion, perspective/staging, typography, clean-vs-CRT presentation, and desktop/mobile framing. Findings were verified against rendered desktop (640 x 400) and Pixel 5 mobile output.

**Verdict: Yes — it convincingly reads as a modern interpretation of a Sierra On-Line adventure.** The title screen (bold spaced display type over a soft-shaded planet and starfield with an explicit "modern tribute to Sierra On-Line" frame), the Corridor (converging walls, labelled doors, layered depth, clear focal path), and the Desert (EGA-style dithered sky bands, twin suns, crashed pod, cacti) are genuinely strong Space Quest homages. Post-fix composition is now consistent across the Cave, Cantina, Docking Bay, and Draknoid Flagship, and the Flagship's cyan Quantum-Drive focal ramp reads as an intended climax. The remaining gaps are polish-level rather than structural, captured below.

- [x] [Priority: High]
  **Area:** Testing / Visual Regression (defect in this session's own harness)
  **File(s):** [js/engine.js](js/engine.js), [tests/visual.spec.js-snapshots/](tests/visual.spec.js-snapshots)
  **Issue:** The `visual-test` freeze added for deterministic capture returned from `update()` before the room-transition decay, so `goToRoom`'s `roomTransition = 1.0` fade never cleared. Every loaded-room baseline was captured as a full-black `rgba(0,0,0,1)` overlay frame. The July 17 record's "twelve reviewed baselines" were therefore vacuous: desktop room PNGs were 1599-byte black images and the desktop suite asserted black-against-black, while mobile PNGs captured a black canvas inside UI chrome. The live dev page masked this because its service worker served a stale pre-freeze `engine.js`.
  **Impact:** The visual-regression safety net gave false confidence — a real perspective, palette, occlusion, or geometry regression in any room would have passed CI unnoticed.
  **Suggested fix:** In `visual-test` mode, force `this.roomTransition = 0` before the early return so loaded rooms paint fully, then regenerate and eyeball every baseline for real content (byte size and rendered pixels).
  **Acceptance criteria:** All regenerated room baselines contain real rendered content (verified by size and visual inspection), and the visual suite passes in comparison mode against them. *(RESOLVED: Cleared `roomTransition` in the visual-test branch of `update()`; regenerated all baselines — desktop rooms now 12-39 KB, mobile 27-32 KB, all visually confirmed — and the suite passes in comparison mode. PWA VERSION bumped to v1.0.28.)*

- [x] [Priority: Medium]
  **Area:** Graphics Quality / Typography Authenticity
  **File(s):** [index.html](index.html), [serviceworker.js](serviceworker.js), [fonts/vt323-latin-400-normal.woff2](fonts/vt323-latin-400-normal.woff2)
  **Issue:** All in-world labels (SCIENCE LAB, DECK 3, FORCE FIELD), the score/action HUD, message window, and title subtitle render in `"Courier New"`. Courier is a general-purpose monospace typewriter face; Sierra's SCI/AGI games used custom low-resolution bitmap fonts with fixed pixel cells. Against the otherwise pixel-snapped art the smooth Courier glyphs read as a generic terminal overlay rather than an authored bitmap typeface, and are the single largest remaining break from a "modern Sierra" look.
  **Impact:** Typography is a defining part of the Sierra identity; the current face makes an otherwise strong tribute feel slightly less period-authentic, especially on the title screen and HUD where text is prominent.
  **Suggested fix:** Adopt a pixel/bitmap web font (e.g., a bundled `@font-face` such as a Px437/VGA-style or a purpose-made Sierra-like bitmap font) with `image-rendering` preserved, applied to canvas text and DOM chrome, keeping Courier only as a fallback. Validate no layout overflow at 390 px and that small in-world labels stay legible.
  **Acceptance criteria:** Canvas and UI text render in a pixel/bitmap typeface consistent with the pixel-art grid, with Courier retained only as fallback; title, HUD, room labels, and message window all use it without overflow, and mobile legibility is unregressed. *(RESOLVED: Bundled the SIL OFL VT323 pixel typeface locally (`fonts/`, with `VT323-OFL.txt` attribution) and declared it via an `@font-face` under the `Courier New` family so all ~160 DOM and canvas call sites adopt it with zero churn; a `font-weight: 100 900` range maps bold requests onto the single pixel face to avoid faux-bold smearing, and `local('Courier New')` remains the offline/loading fallback. Font precached in the service worker; visual tests gated on `document.fonts.ready`. Verified legible on desktop and 390 px mobile with no overflow.)*

- [x] [Priority: Low]
  **Area:** Graphics Quality / Lighting & Grounding
  **File(s):** [js/engine.js](js/engine.js), [js/game.js](js/game.js)
  **Issue:** The player sprite and standing NPCs have no contact/drop shadow on the floor plane. Against perspective floors (Corridor, Cave, Cantina, Docking Bay, Flagship) characters appear to float slightly rather than sit on the ground, and rooms are largely flat-lit with only a few localized glows.
  **Impact:** Reduces the sense of depth and physical grounding that modern Sierra-style remakes achieve with a simple soft contact shadow and mild ambient light pooling.
  **Suggested fix:** Add a small depth-scaled elliptical contact shadow under the player and floor-standing NPCs (drawn before the sprite, opacity/size following `getDepthScale`), and consider subtle ambient gradient pooling on large floors.
  **Acceptance criteria:** The player and floor-standing NPCs cast a perspective-consistent contact shadow that scales with depth and visually anchors them to the floor across all pseudo-3D rooms, without shimmering under movement. *(RESOLVED: Added a reusable depth-scaled `engine.drawContactShadow(ctx, cx, groundY, scale, opts)` helper, drawn under the player every frame (radius follows the snapped depth scale, so no shimmer). Extended `AnimatedNPC` with an opt-in `shadow` config applied centrally in the y-sorted render loop and enabled it for the wandering outpost creature; added a fixed-size shadow under the alive Draknoid guard in the flagship climax. Room-drawn characters can opt in via the same helper.)*

- [x] [Priority: Low]
  **Area:** Graphics Quality / CRT Presentation
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** In a static frame the CRT variant is nearly indistinguishable from the clean render; the scanline/phosphor treatment is very faint. While subtlety protects legibility, the toggle currently delivers little visible character to justify itself as a distinct presentation mode.
  **Impact:** Players toggling CRT may perceive no meaningful difference, weakening a feature intended to add retro-monitor flavor.
  **Suggested fix:** Give CRT mode a slightly stronger but still legible signature — e.g., a gentle scanline darkening, a soft edge vignette, and a faint phosphor bloom on bright pixels — tuned against dither-heavy rooms so contrast on puzzle-critical objects is preserved.
  **Acceptance criteria:** CRT mode is visibly distinct from clean mode in a static capture (verifiable in the corridor-crt baseline) while keeping exits, NPCs, and puzzle objects clearly legible in clean and CRT modes. *(RESOLVED: Strengthened the pre-rendered CRT overlays with a faint RGB aperture-grille phosphor pattern and slightly darker scanlines, added a soft upper-left glass-glare highlight to the vignette, and a low-alpha additive phosphor bloom re-composite per frame (crtEffects only). CRT mode is now clearly distinct in the static corridor-crt baseline while puzzle-critical pixels stay legible; all effects remain pre-rendered/O(1) per frame.)*

---

## Aesthetic Resolution Record — July 18, 2026

All findings from the July 18 aesthetic-authenticity review were resolved in the `v1.0.29` release candidate:

- Fixed the visual-regression harness defect that captured all desktop room baselines as black frames (the `visual-test` freeze left the room-transition fade at full opacity), and regenerated all baselines as verified real renders.
- Bundled the SIL OFL VT323 pixel typeface locally and routed every DOM and canvas `Courier New` reference to it via a single `@font-face` (weight range avoids faux-bold), with Courier retained as fallback; font precached in the service worker and visual tests gated on `document.fonts.ready`.
- Added a reusable depth-scaled `drawContactShadow` helper, grounding the player every frame plus the wandering outpost creature and the flagship guard, with opt-in `shadow` support on `AnimatedNPC`.
- Strengthened CRT mode with an aperture-grille phosphor pattern, darker scanlines, a soft glass glare, and a low-alpha additive bloom so it is clearly distinct from clean mode while staying legible.

Verification: `npm run check` completed with all static checks and 25 applicable Playwright tests passing (3 touch-only scenarios skipped in the desktop project), including the regenerated visual baselines. Typography legibility confirmed on desktop and 390 px mobile with no overflow.

---

## Dated Findings — July 22, 2026

Review question: *Are the Sierra-style humorous narrator responses present, and is the branch production-ready?* Scope: parser/enhanced action feedback, click-handling correctness, the newly added fallback snark and enhanced-mode action text window, plus a full pre-deployment pass over functionality, cleanup, performance, security, testing, UX, docs, and deployment. Verified against the running dev build and the full `npm run check` gate (27 passing, 3 skipped).

- [x] [Priority: Medium]
  **Area:** Bug / UX
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** Two related gaps made object interaction feel unresponsive. (1) In Enhanced mode, custom hotspot `look/get/use/talk` handlers wrote only to the small DOM `#message-area`, which is hidden/tiny in some layouts, so responses appeared to be missing. (2) A follow-up change routed walk-mode clicks on above-floor hotspots through `performAction` while `currentAction` was still `walk`; `performAction` has no `walk` branch, so those clicks printed the generic "Nothing happens." instead of the object's description.
  **Impact:** The defining Sierra feature — humorous, specific narrator feedback on look/use — appeared broken to the player in the primary interaction paths.
  **Suggested fix:** Mirror action responses into the on-canvas Sierra text window in Enhanced mode (scoped to genuine action responses only), and make walk-mode object clicks invoke the look response rather than a verbless `performAction`.
  **Acceptance criteria:** Looking at or using objects in both Classic and Enhanced modes shows the authored response on-canvas; walk-mode clicks on non-floor objects show their look text. *(RESOLVED: `showMessage` now renders the canvas text window when `_showActionWindow` is set during `performAction` (try/finally scoped); walk-mode above-floor hotspot clicks temporarily set `currentAction='look'`. SW bumped to v1.0.33; full suite green.)*

- [x] [Priority: Medium]
  **Area:** Testing
  **File(s):** [tests/game.spec.js](tests/game.spec.js), [js/engine.js](js/engine.js)
  **Issue:** The new randomized fallback snark pools (look/get/use/talk and use-item mismatch) and the Enhanced-mode action text window have no automated coverage. A regression that silences action feedback again — exactly the class of bug fixed this session — would not fail CI.
  **Impact:** The primary interaction-feedback surface can silently regress while `npm run check` stays green.
  **Suggested fix:** Add focused Playwright assertions: in Enhanced mode select Look and click a hotspot, assert the canvas-accessibility mirror and/or text window contains the authored text; assert an unhandled `get`/`talk` on a plain hotspot yields a non-empty fallback; assert a mismatched use-item yields the snark line.
  **Acceptance criteria:** CI fails if action responses (custom or fallback) stop reaching the player in either interface mode. *(RESOLVED: focused Enhanced Look coverage now verifies authored canvas feedback, with the polish-release test additionally verifying chained clicks.)*

- [x] [Priority: Low]
  **Area:** Refactor
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** `showMessage` decides whether to draw the on-canvas text window by reading a transient instance flag `this._showActionWindow` that `performAction` sets/clears via try/finally. This is implicit temporal coupling between two methods rather than an explicit parameter.
  **Impact:** Easy to break accidentally — any future caller that shows an action response outside `performAction`, or an async message emitted after the flag resets, will silently lose the window. Harder to reason about than an explicit argument.
  **Suggested fix:** Replace the flag with an explicit option, e.g. `showMessage(text, { window: true })`, and have `performAction` pass it directly; keep Classic-mode default behavior unchanged.
  **Acceptance criteria:** The text-window decision is driven by an explicit parameter with no transient instance flag; behavior in both modes is unchanged and covered by the test above. *(RESOLVED in `v1.0.42`: `showMessage(text, { window: true })` is now an explicit option, and `performAction` hands handlers an `actionScope` facade that applies it, so no transient flag remains.)*

- [x] [Priority: Low]
  **Area:** UX
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** In Enhanced (point-and-click) mode, once an action text window is showing, the next canvas click is consumed dismissing it rather than performing the next action, so a deliberate second action needs two clicks.
  **Impact:** Minor friction for point-and-click players who expect one click per action; consistent with Classic Sierra but slightly less fluid for the modern enhanced path.
  **Suggested fix:** Consider auto-dismissing the action window on the next actionable click (dismiss and process the click in one gesture) or auto-timing-out short responses in Enhanced mode, while leaving Classic behavior untouched.
  **Acceptance criteria:** In Enhanced mode a player can chain object interactions without a dedicated dismiss click, without regressing Classic dialog/text-window pacing. *(RESOLVED in `v1.0.40`: Enhanced dismisses and processes the same actionable click; Classic retains deliberate AGI dismissal.)*

- [x] [Priority: Low]
  **Area:** Deployment / PWA
  **File(s):** [manifest.json](manifest.json)
  **Issue:** Both PWA icons declare only `"purpose": "any"`. There is no `maskable` icon variant, so on Android adaptive-icon launchers the artwork may be letterboxed or cropped inconsistently rather than filling the safe zone.
  **Impact:** Installed-app icon presentation is suboptimal on platforms that use maskable/adaptive icons; purely cosmetic, no functional effect.
  **Suggested fix:** Provide a maskable-safe icon (adequate padding in the safe zone) and add a manifest entry with `"purpose": "maskable"` (or `"any maskable"`), keeping the existing `any` icons.
  **Acceptance criteria:** The manifest advertises a maskable icon that renders correctly in an Android adaptive-icon preview without clipping key artwork. *(RESOLVED in `v1.0.42`: added [icons/star-maskable-512.svg](icons/star-maskable-512.svg) — a path-drawn star inside the maskable safe circle — declared with `"purpose": "maskable"` and precached.)*

---

## Resolution Record — July 22, 2026

The interaction-feedback defect (Medium) found in this review was fixed in the `v1.0.33` release candidate: Enhanced-mode action responses now surface in the on-canvas Sierra text window, walk-mode object clicks resolve to their look response, and randomized Sierra-style fallback snark covers unhandled look/get/use/talk and mismatched use-item interactions. Four items remain open (1 Medium testing gap, 3 Low: refactor of the text-window flag, Enhanced two-click dismiss, and a maskable PWA icon).

Verification: `npm run check` — all static checks pass; 27 Playwright tests pass, 3 skipped (mobile-only scenarios in the desktop project).

---

## Dated Findings — July 22, 2026 (Art-Consistency Pass)

Review question: *Do the game aesthetics match a modern interpretation of a Sierra Online game, and is the branch production-ready?* Scope: a full graphic-quality audit of every reachable room (title, CRT boot, closet, desert, cave, cantina, outpost, shop, docking bay, Draknoid ship) plus a complete pre-deployment pass over functionality, cleanup, performance, security, testing, UX, docs, and deployment. Verified against the running dev build and the full `npm run check` gate (27 passing, 3 skipped) with visual baselines regenerated for the changed scenes.

- [x] [Priority: Medium]
  **Area:** UX / Aesthetics
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The desert scene was visually inconsistent with every other room: it used thick black outlines on the pod, cactus, and mountains, and — like the corridor and cave — drew per-object floor/sand perspective grid lines that no other modern-Sierra reference scene used. The twin suns were also rendered as `fillRect` squares rather than discs.
  **Impact:** Broke the cohesive visual language across rooms; the desert read as a different art style and the square suns undercut the "modern remaster" intent.
  **Suggested fix:** Remove the floor perspective-grid line passes from the shared helpers and the inline corridor/cave/desert code; replace black outlines with tonal shading; render suns as filled `arc` discs with soft halos.
  **Acceptance criteria:** All rooms share one outline/shading convention, no floor grid lines remain, and the desert suns are round. *(RESOLVED in `v1.0.35`: grid lines removed, desert outlines softened to tonal bands with a horizon-haze layer, suns redrawn as round discs. Visual baselines regenerated.)*

- [x] [Priority: Medium]
  **Area:** Aesthetics
  **File(s):** [js/game.js](js/game.js)
  **Issue:** In the frontier outpost, the wanted poster sat too high (over the cantina window), the landing pad was a flat grey rectangle with a single stroked outline, and the building names ("CANTINA", "TRADING POST", "LANDING PAD A") were rendered as floating text that looked like hover tooltips rather than physical signage.
  **Impact:** The outpost — a key hub — looked underdeveloped and less believable than the cantina/Draknoid rooms.
  **Suggested fix:** Lower the poster to eye level beside the door; rebuild the pad as a raised perspective platform with hazard chevrons, corner beacons, and a landing marker; render each building name as a mounted signboard (neon box, wooden sign with tagline, metal placard on a post).
  **Acceptance criteria:** The poster is at eye level, the pad reads as a real landing platform, and building names read as mounted signs. *(RESOLVED in `v1.0.35`.)*

- [x] [Priority: Low]
  **Area:** UX / Polish
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The shuttle-liftoff cutscene (`cutsceneShuttleFlight`, phase 1) draws its own simplified outpost — plain rectangular buildings and a 6px grey landing-pad strip — which no longer matches the upgraded outpost room art (signboards, hazard-striped platform).
  **Impact:** Minor continuity gap during a ~1.5s distant establishing shot; low visibility because it is a fast wide pan, but a sharp-eyed player may notice the pad downgrade.
  **Suggested fix:** Add a couple of hazard-stripe pixels and a warm sign dot to the cutscene pad/buildings so the silhouette echoes the room, or crop the pad out of frame during liftoff.
  **Acceptance criteria:** The liftoff establishing shot visually echoes the detailed outpost without adding meaningful cutscene cost. *(RESOLVED in `v1.0.40`: the distant pad now carries hazard stripes, corner beacons, and warm/cyan sign lights.)*

---

## Polish Resolution Record — August 26, 2026

The `v1.0.40` polish release strengthens the opening, ending, help flow, and mobile presentation without changing the puzzle chain or 378-point maximum:

- Rebuilt the broom closet as a layered pseudo-3D room with converging side walls, a defined back wall and ceiling, quieter floor plates, and preserved hotspot geometry.
- Made hints score-neutral while tracking per-room hint usage separately.
- Added the Pipz family reunion to the victory cutscene and final narration without awarding unreachable points.
- Let Enhanced-mode players dismiss a response and perform the next action with one click while preserving Classic pacing.
- Replaced the tall mobile D-pad with a compact horizontal arrow strip and collapsed secondary utilities behind a keyboard-accessible Tools button.
- Brought the shuttle liftoff establishing shot into continuity with the upgraded outpost art.
- Added a reviewed broom-closet visual baseline plus focused hint, click-chaining, rescue-resolution, and mobile-tools assertions.

---

## Dated Findings — August 26, 2026 (Retro Review, post-v1.0.40)

Review scope: hands-on play of the shipped `v1.0.40` build with emphasis on rooms never previously screenshot-audited (Science Lab, Escape Pod Bay, Engine Room, Draknoid Brig, Trading Post, Frontier Outpost, Cave), plus interaction feel on pointer and touch.

- [x] [Priority: High]
  **Area:** Bug / UX Regression
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** The `v1.0.40` Enhanced one-click chaining fell through to `handleClick` even when the click had merely completed the typewriter reveal rather than dismissing a finished message. Clicking while narration was still typing snapped the text *and* immediately performed the next action, overwriting the live region (e.g. with "Nothing interesting there.") and firing an error sound while the player was still reading. Touch never chained at all, because the `touchstart` handler returned unconditionally after dismissal.
  **Impact:** The defining Sierra narration could be cut off mid-read in the default modern interface, and pointer/touch behaviour diverged.
  **Suggested fix:** Only act on the dismissing input when the text is fully revealed and no dialog is active, and share that rule between the mouse and touch paths.
  **Acceptance criteria:** A click/tap during the reveal only finishes the text; the following input performs the action; Classic pacing is unchanged. *(RESOLVED in `v1.0.41`: added `canChainAfterDismiss()`, used by both the click and touch handlers, with regression coverage in [tests/game.spec.js](tests/game.spec.js).)*

- [x] [Priority: Medium]
  **Area:** Graphics Quality / Art Direction
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The three shipboard interiors — Science Lab, Escape Pod Bay and Engine Room — are flat front-on elevations: a single vertical wall plane meeting a horizontal floor band, with no converging side walls, ceiling or vanishing point. This contradicts the project's own documented requirement that every room use Sierra pseudo-3D perspective, and the Engine Room is explicitly cited in the contributor instructions as a canonical reference implementation when it is not one.
  **Impact:** The first act of the game is its least spatial. After the reworked Broom Closet and the strong Corridor, three consecutive flat rooms make the ship read as cardboard scenery and undercut the established visual identity.
  **Suggested fix:** Give each a depth plan matching the Corridor: converging side walls derived from a shared vanishing point, a defined back-wall band, a ceiling plane, and depth-scaled props. Preserve existing hotspot rectangles.
  **Acceptance criteria:** Each shipboard interior presents at least three readable depth layers and perspective-consistent major geometry, and the contributor instructions name a room that genuinely demonstrates the standard. *(RESOLVED in `v1.0.42`: all three rooms rebuilt with a ceiling wedge, back wall, converging side walls with perspective seams, and a receding floor runner. Wall-mounted fixtures — lab terminal, specimen cases, pod bays, emergency locker, fire cabinet, conduit and corridor door — are now perspective trapezoids, with hotspots realigned to the new geometry.)*

- [x] [Priority: Medium]
  **Area:** UX / Discoverability
  **File(s):** [js/engine.js](js/engine.js)
  **Issue:** Interactive objects are only revealed by the hover label in `drawHotspotLabel`, which depends on `mousemove`. On touch, `touchstart` sets the cursor position and immediately performs the action, so a tap commits before anything is identified. There is no key or gesture to reveal interactables.
  **Impact:** Touch players — the audience Enhanced mode is the default for — must blind-tap the scene to find objects, which reads as an unresponsive game rather than a discoverable one.
  **Suggested fix:** Add a hotspot-reveal affordance (a held tap or a toggle that outlines/labels visible hotspots, plus a keyboard shortcut on desktop), keeping it purely additive so Classic play is unaffected.
  **Acceptance criteria:** A touch player can identify interactive objects without triggering an action, and the same affordance is reachable from the keyboard. *(RESOLVED in `v1.0.42`: added a hotspot-reveal overlay that outlines and labels every visible hotspot, toggled by the `F2` key or the keyboard-focusable Objects button, which stays visible on mobile.)*

- [x] [Priority: Medium]
  **Area:** Content / Discoverability
  **File(s):** [js/game.js](js/game.js)
  **Issue:** At the Frontier Outpost, the route to the Kerona Docking Bay — the entrance to the entire Pipz/prisoner rescue arc — is signalled only by a small arrow and rotated micro-text at the extreme right screen edge, while the Cantina, Trading Post and Landing Pad all have full mounted signboards.
  **Impact:** The game's strongest optional storyline (30+ points, the prisoner badge and frequency chip, the alternate console route, and the new reunion epilogue) is easy to miss entirely because its entrance is the weakest affordance on the busiest screen.
  **Suggested fix:** Give the docking-bay route signage and framing consistent with the other outpost destinations, or add a narration nudge once the player has a reason to travel.
  **Acceptance criteria:** The docking bay reads as a signposted destination at a glance, comparable to the other outpost buildings. *(RESOLVED in `v1.0.42`: the route now has a mounted "DOCKING BAY B / WRECK ZONE" signboard on a post, a graded track leading off-screen and a direction arrow, with the exit hotspot widened to match.)*

- [x] [Priority: Low]
  **Area:** Content / Narration Consistency
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The Engine Room description states "Emergency lighting casts everything in sickly red", but the room renders predominantly cool blue-grey with only small red accents on two status panels and the extinguisher cabinet.
  **Impact:** Narration and art disagree in a room the player is asked to study carefully for the Korvak rescue.
  **Suggested fix:** Either warm the room's ambient lighting to match the text, or revise the description to match the rendered palette.
  **Acceptance criteria:** The stated lighting and the rendered lighting agree. *(RESOLVED in `v1.0.42`: the engine room now renders in warm reds with a sickly red wash, keeping the reactor core as the single cool accent.)*

- [x] [Priority: Low]
  **Area:** Graphics Quality / Composition
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The Trading Post reserves roughly the bottom third of the frame for a near-black, undifferentiated foreground in which the player stands with no floor material or perspective cue, despite the July 2026 pass targeting exactly this pattern elsewhere.
  **Impact:** The merchant scene reads as a lit display case floating above an empty void, weakening the shop's sense of place.
  **Suggested fix:** Extend a perspective floor treatment forward with subtle material and lighting falloff, and add a foreground occluder or two to anchor the player.
  **Acceptance criteria:** The player stands on a readable floor plane continuous with the counter and back wall. *(RESOLVED in `v1.0.42`: the trading post floor gained a receding runner, warm light spill from the display wall and board seams.)*

- [x] [Priority: Low]
  **Area:** Graphics Quality / Consistency
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The Draknoid Brig still draws long thin perspective guide lines that radiate from the vanishing point across the floor and over the cell blocks, the same floor-grid treatment deliberately removed from the Corridor, Cave and Desert in `v1.0.35`.
  **Impact:** Reintroduces an abandoned convention, and the lines cross in front of geometry they should sit behind, reading as rendering artifacts.
  **Suggested fix:** Remove the radiating lines and convey depth through the existing tapered cell blocks and tonal floor banding.
  **Acceptance criteria:** No floor guide lines remain, and no depth cue is drawn over objects that occlude it. *(RESOLVED in `v1.0.42`: the radiating lines were removed and replaced with a floor runner drawn beneath the cell blocks.)*

- [x] [Priority: Low]
  **Area:** Graphics Quality / Materials
  **File(s):** [js/game.js](js/game.js)
  **Issue:** The Cave's painting panel is a hard-edged, brightly lit rectangle applied over the rock face, and the pool and tunnel mouth are similarly clean geometric shapes.
  **Impact:** The strongest man-made-looking element in an organic cave is the one meant to be ancient rock art, so the room's best story detail reads as a pasted sprite.
  **Suggested fix:** Break the panel's silhouette into the rock with irregular edges and tonal blending, and soften the pool and tunnel outlines.
  **Acceptance criteria:** The paintings read as pigment on an uneven cave wall rather than a rectangular overlay. *(RESOLVED in `v1.0.42`: the offending shape was the cave entrance, drawn as stacked rectangles that also painted over the pictographs. The entrance is now an irregular daylight opening with a rock lip, and the pictographs were moved onto clear rock and drawn afterwards — they were previously invisible.)*

---

## Resolution Record — August 26, 2026

The High-severity interaction regression found in this review was fixed in `v1.0.41`: Enhanced mode now chains only on a genuine dismissal via `canChainAfterDismiss()`, touch and pointer share that rule, and a regression test asserts that a click during the typewriter reveal cannot trigger the next action.

`v1.0.42` then closed every remaining open item in this backlog:

- Rebuilt the Science Lab, Escape Pod Bay and Engine Room as pseudo-3D rooms with perspective side walls and trapezoidal wall fixtures.
- Gave the Engine Room the warm emergency lighting its description promises.
- Added `F2` / Objects hotspot highlighting so touch players can identify objects without acting.
- Signposted the Kerona Docking Bay route at the outpost.
- Fixed the Cave entrance rectangle and surfaced the pictographs, which the entrance had been painting over.
- Added a floor runner to the Trading Post and removed the Brig's stray perspective guide lines.
- Replaced the transient `_showActionWindow` flag with an explicit `showMessage` option plus an `actionScope` handler facade.
- Added a maskable PWA icon and recorded the intentional medkit/Korvak score exclusivity in code.

Verification: `npm run check` — all static checks pass; 34 Playwright tests pass and 4 are skipped as project-inapplicable. Visual baselines for the Cave and the mobile Cantina, Trading Post, Outpost and Flagship were regenerated and reviewed after the art and toolbar changes.

---

## Resolution Record — July 22, 2026 (Art-Consistency Pass)

The two Medium aesthetic-consistency defects found in this review were fixed in the `v1.0.35` release candidate: floor perspective-grid lines removed across corridor/cave/desert, desert black outlines replaced with tonal shading, twin suns redrawn as round discs, the outpost wanted poster lowered to eye level, the landing pad rebuilt as a detailed raised platform, and all outpost building names converted to mounted signboards. One new Low continuity item (liftoff-cutscene pad) was logged and left open. Carry-over open items are unchanged (1 Medium testing gap; Low: text-window flag refactor, Enhanced two-click dismiss, maskable PWA icon).

Verification: `npm run check` — all static checks pass; 27 Playwright tests pass, 3 skipped. Visual baselines for `desert` (desktop) and `outpost` (mobile) regenerated after reviewing the rendered changes.


---

## Dated Findings — Principal Engineering Review (2026-09-02)

Scope: a full-stack review acting as principal engineer, QE, architect, security, performance, UX and tech lead. Every source file, the test suite, the dev server, the content validator, the CI workflow, the PWA shell and the accessibility surface were examined. Findings marked RESOLVED were fixed and verified in this pass; the remainder are open and actionable.

Verification for this pass: `npm run check` — static checks and the extended content validator pass; **57 Playwright tests pass, 7 skipped** (up from 47 passing, because five new regression tests and their mobile projections were added).

### Resolved in this pass

- [x] [Priority: Critical] **Canvas save-stack leak on the title screen** — `render()` pushed `ctx.save()` for screen shake but returned from the `titleScreen` branch without `ctx.restore()`, unlike the cutscene branch directly above it. A title backdrop that calls `shake()` leaks one save-state entry per frame until the stack limit silently corrupts canvas state. *(RESOLVED: added the matching `restore()`.)*
- [x] [Priority: High] **`start()` could run two render loops** — no reentry guard, so a second call produced two `requestAnimationFrame` loops sharing `lastTime`, double-stepping `update()` and firing sound events twice. *(RESOLVED: `_loopRunning` guard.)*
- [x] [Priority: High] **Text measurement corrupted the live render context** — `showTextWindow()` and `_getDialogBoxRect()` set `this.ctx.font` on the visible context, and both run outside the render pass (word wrap on `showMessage`, hit-testing on click). Any later draw that did not set its own font silently inherited `13px Courier New`. *(RESOLVED: measurement moved to a dedicated offscreen `_measureCtx`.)*
- [x] [Priority: High] **Dev server served fonts as `application/octet-stream`** — `tools/serve.js` had no `.woff2` MIME entry. Firefox refuses `@font-face` resources with a wrong type, so the VT323 pixel font silently failed in Firefox dev sessions. *(RESOLVED: added woff2, png, ico, txt and webmanifest types.)*
- [x] [Priority: High] **Flag typos were undetectable** — nothing cross-referenced `setFlag`/`getFlag`. A misspelt name yields a gate that is false forever and a puzzle that silently never opens. *(RESOLVED: `tools/validate_content.js` now fails on any flag read-but-never-set or set-but-never-read. It immediately found five real defects, listed below.)*
- [x] [Priority: Medium] **Broom closet lock LED never cleared** — the blinking red "locked" indicator was gated on `door_unlocked`, a flag that does not exist; the real flag is `closet_door_open`. The door read as permanently locked even after the player opened it and walked out. *(RESOLVED: reads the correct flag. Found by the new validator.)*
- [x] [Priority: Medium] **The alternate flagship solution had no payoff** — `field_bypassed_without_cartridge` was set on both no-cartridge branches and never read anywhere. Players who solved the console the hard way got the identical ending. *(RESOLVED: the ending narration now acknowledges the improvised solve.)*
- [x] [Priority: Low] **Three dead flags** — `examined_crew` and `talked_bartender` were written and never read; `pipz_left` was read in two places and never written. *(RESOLVED: removed.)*
- [x] [Priority: Medium] **Escape left phantom screen-reader buttons** — closing a dialog with Escape cleared `activeDialog` but not `#dialog-accessibility-options`, leaving actionable-looking buttons whose handlers now no-op. Every other dialog-ending path cleared them. *(RESOLVED.)*
- [x] [Priority: Medium] **Walk targets could be unreachable** — the click handler clamped `playerTargetY` to `280` while the movement code clamped to `max(horizon, 280)`. In any room with a raised horizon the ego stopped short of the click. *(RESOLVED: both clamps agree.)*
- [x] [Priority: Medium] **A finished game could overwrite a save** — neither `saveGame` nor the F5 handler checked `won`, so a player could save a completed run and reload straight into the win overlay. *(RESOLVED: guarded at `openSaveModal` so the refusal is immediate rather than after a slot is chosen.)*
- [x] [Priority: Medium] **Per-frame allocations in the render path** — `update()` built a `URLSearchParams` every frame; `lightPool()` and `vignette()` built a fresh `CanvasGradient` on every room draw call; the depth sort allocated a comparator closure per frame. *(RESOLVED: query string cached at construction, gradients memoised, comparator hoisted.)*
- [x] [Priority: Medium] **Missing accessibility landmarks** — no `<main>`, no `<h1>` (the first heading on the page was `<h3>` inside the save modal), and the inventory list had no programmatic label. WCAG 1.3.1. *(RESOLVED: `<main>` element, screen-reader-only `<h1>`, `aria-labelledby` on the inventory list.)*
- [x] [Priority: Low] **Score penalties were invisible** — both status bars gated the delta on `lastScoreDelta > 0` while the cutscene toast used `!== 0`, so negative awards showed in one HUD and not the other. *(RESOLVED: consistent `!== 0`.)*
- [x] [Priority: Low] **Restart left a stale sound caption** on screen. *(RESOLVED.)*
- [x] [Priority: Low] **Loaded saves trusted `playerDir`/`playerFacing`** — `data.playerDir || 1` accepts any truthy value, including a non-numeric one used later in sprite arithmetic. *(RESOLVED: whitelisted.)*
- [x] [Priority: High] **CI could not have been green** — the workflow ran the full `npm run check` on `ubuntu-latest`, but every visual baseline is committed with a `-win32` suffix. On Linux Playwright finds no baseline, writes the actual and fails. *(RESOLVED: CI now runs `check:ci`, which is the static gate plus the platform-independent functional suite; the visual suite is a local, pre-release step with dedicated `test:visual` / `test:visual:update` scripts.)*
- [x] [Priority: High] **CI re-downloaded ~150 MB of Chromium on every push** and discarded all diff images and traces on failure. *(RESOLVED: browser cache keyed on the resolved Playwright version, plus a failure artifact upload.)*
- [x] [Priority: High] **Tests hardcoded "press Space 18 times" to skip the intro** — in three places. Adding or removing one intro beat would break most of the suite with an unrelated-looking error. *(RESOLVED: both helpers now wait for the intro cutscene to start, then advance until it ends.)*
- [x] [Priority: High] **`settleCutscenes()` swallowed the exact failure it existed to catch** — after 40 unsuccessful skip attempts it fell through silently and the walkthrough continued in the wrong state, surfacing later as a misleading "hotspot not found". *(RESOLVED: asserts the cutscene settled.)*
- [x] [Priority: Medium] **Documented features had zero tests** — parser snark, `F2`, `F3`, `F9`, save-after-victory and corrupt-save rejection. *(RESOLVED: five new tests in `regression coverage for documented features`, including an `aria-pressed` assertion that catches a screen-reader-only regression.)*
- [x] [Priority: Low] **`@playwright/test` used a caret range** — a minor bump can change Chromium rendering and silently invalidate every visual baseline. *(RESOLVED: pinned exactly.)*
- [x] [Priority: Low] **README pointed at `localhost:8080`** while the server binds `127.0.0.1` explicitly, which fails on IPv6-first hosts. *(RESOLVED.)*

### Open items

- [x] **Add ESLint with a browser-globals flat config** *(RESOLVED: delivered in the architecture pass; `eslint.config.js` derives art globals from `js/art.js` and `lint` is the first step of `check:static`.)*

  Priority: High
  Category: Developer Experience
  Area: Tooling
  Affected files: `package.json`, new `eslint.config.js`
  Problem: `check:static` runs `node -c`, which is a syntax-only parse. Nothing detects an undefined global, an unused variable left after a refactor, a shadowed binding, or a `const` reassignment. The codebase is ~14,000 lines of framework-free JavaScript spread across files that share an implicit `engine` global.
  Impact: Refactors leave dead code and typo'd identifiers that only surface at runtime, in a specific room, on a specific branch. This review found five such defects by hand-rolling one narrow check.
  Recommended solution: Add `eslint` as a devDependency with a flat config declaring browser globals and the cross-file `engine`/`StarSweeperContent` globals. Enable `no-undef`, `no-unused-vars`, `no-implicit-globals`. Fix the resulting findings in a dedicated commit, then add `lint` as the first step of `check:static`.
  Acceptance criteria: `npm run lint` exits zero and is part of the release gate.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: High

- [x] **Split `js/game.js` (8,900 lines / 488 KB) into per-room modules** *(RESOLVED: content now lives in `js/rooms/*.js` behind the `StarSweeper.defineRooms` registry.)*

  Priority: High
  Category: Architecture
  Area: Content layer
  Affected files: `js/game.js`, `index.html`, `serviceworker.js`
  Problem: All game content — 13 rooms, every cutscene, every dialog tree, every procedural art helper — lives in one `DOMContentLoaded` closure. The file is 2.4x the size of the engine it drives. Room art, hotspots and puzzle logic for unrelated locations sit thousands of lines apart, and shared drawing helpers are interleaved with content.
  Impact: Editing one room requires scrolling a half-megabyte file; merge conflicts are near-certain with more than one contributor; nothing can be unit-tested in isolation; the browser parses and compiles the entire content layer before the title screen renders.
  Recommended solution: Extract shared art helpers into `js/art.js` and each room (or each act: ship, Kerona, flagship) into its own file that registers itself against a global `StarSweeper.rooms` registry. Keep the no-build-step constraint by loading them as ordered `<script>` tags and adding them to the service worker manifest. Migrate incrementally, one act per commit, with the visual baselines as the safety net.
  Acceptance criteria: No source file exceeds ~1,500 lines; `npm run check` passes unchanged; visual baselines are byte-identical after the move.
  Estimated effort: Large
  Business value: Medium
  Technical debt reduction: High

- [x] **`drawCrtEffects()` draws the canvas onto itself** *(RESOLVED: the frame is copied into a reusable bloom canvas before the additive pass.)*

  Priority: Medium
  Category: Bug
  Area: Rendering
  Affected files: `js/engine.js`
  Problem: `ctx.drawImage(ctx.canvas, -1, -1, ...)` uses the destination canvas as its own source. The HTML specification leaves the result of a same-canvas `drawImage` unspecified.
  Impact: Works in Chromium and Firefox because they copy-on-read. WebKit has historically produced blank output for this pattern, and any future OffscreenCanvas or worker-based renderer would fail. The CRT toggle is a headline feature, so failure is user-visible.
  Recommended solution: Blit through the existing `sceneRasterCanvas` as an intermediate, then blit back.
  Acceptance criteria: The CRT bloom pass never passes `ctx.canvas` as the source; visual baselines unchanged.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Optional subsystems had no test coverage** *(SUPERSEDED: WebXR was removed; sound initialization and cue signatures are now covered.)*

  Priority: Medium
  Category: Testing
  Area: Optional subsystems
  Affected files: `tests/`, `js/sound.js`
  Problem: The optional modules shipped without runtime smoke coverage. WebXR has since been removed, and sound now has initialization and motif tests.
  Impact: A runtime error in either module is invisible to the release gate. A throw during module evaluation would break the whole page.
  Recommended solution: Retain the sound initialization, state and cue coverage.
  Acceptance criteria: Page-error listener stays empty across both scenarios.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Only one of several death states is tested** *(RESOLVED: puddle, reactor, guard and desert-exposure deaths all have restart coverage.)*

  Priority: Medium
  Category: Testing
  Area: Failure paths
  Affected files: `tests/game.spec.js`
  Problem: `DRINK PUDDLE` is the sole death covered. Approaching the Draknoid guard unarmed, the desert exposure timer and the reactor deaths are all untested, as is `R`-to-restart from each.
  Impact: A regression in `die()`, the death overlay renderer or `restart()` would be caught in exactly one scenario.
  Recommended solution: Add a parameterised test over at least three death triggers asserting the overlay appears, `engine.dead` is true, and `R` restores a clean playable state with score reset.
  Acceptance criteria: Three distinct deaths and their restarts are covered.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Visual regression cannot run in CI** *(SUPERSEDED: tracked as a single open item in the 2026-09-02 burn-down section.)*

  Priority: Medium
  Category: Testing
  Area: CI
  Affected files: `tests/visual.spec.js-snapshots/`, `.github/workflows/quality.yml`
  Problem: Baselines exist only for `win32`. This pass removed the visual suite from CI so the pipeline reports honestly, but that means art regressions are now caught only when the maintainer remembers to run `npm run test:visual` locally.
  Impact: An art regression can reach `main` unnoticed.
  Recommended solution: Generate and commit a parallel Linux baseline set from the official `mcr.microsoft.com/playwright` container, then re-enable the visual project in CI against those baselines only.
  Acceptance criteria: CI runs the visual suite on Linux baselines and fails on a deliberate one-pixel art change.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Visual diff threshold is too permissive for pixel art** *(RESOLVED: replaced with an absolute 300-pixel ceiling.)*

  Priority: Low
  Category: Testing
  Area: Visual regression
  Affected files: `tests/visual.spec.js`
  Problem: `maxDiffPixelRatio: 0.002` on a 640x400 canvas tolerates 512 differing pixels — enough to hide a missing prop, a recoloured wall panel or an inverted draw order.
  Impact: Real art regressions can pass.
  Recommended solution: Switch to an absolute `maxDiffPixels` in the 40–60 range once baselines are platform-stable.
  Acceptance criteria: A deliberate small art change fails the suite.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **Death and victory overlays re-run word wrap every frame** *(RESOLVED: `_wrapLines()` memoises wrapped overlay text.)*

  Priority: Low
  Category: Performance
  Area: Rendering
  Affected files: `js/engine.js`
  Problem: `drawDeathOverlay` and `drawWinOverlay` split the message and call `measureText` per word on every frame, although the text is fixed when `die()`/`victory()` runs.
  Impact: `measureText` queries font metrics; at 60 fps this is avoidable work on precisely the screens where the player is idle.
  Recommended solution: Compute the wrapped lines once in `die()`, `victory()` and `showMessage()` and cache them.
  Acceptance criteria: No `measureText` call remains inside an overlay draw path.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **`_drawables` allocates a descriptor object per entity per frame** *(RESOLVED: descriptors are pooled and mutated in place.)*

  Priority: Low
  Category: Performance
  Area: Rendering
  Affected files: `js/engine.js`
  Problem: The array is reused but each `push({ y, type, ref })` allocates a fresh literal — roughly 7 objects per frame, 420/second with five NPCs.
  Impact: Minor GC churn; measurable only on low-end mobile.
  Recommended solution: Pre-allocate a pool of descriptors and mutate in place.
  Acceptance criteria: The y-sort path allocates nothing per frame.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **The engine has no `destroy()`** *(RESOLVED: `_on()` tracks listeners; `destroy()` detaches them, stops the loop and disposes audio.)*

  Priority: Low
  Category: Architecture
  Area: Engine lifecycle
  Affected files: `js/engine.js`
  Problem: `setupInput()` attaches listeners to `document` and `window` that are never removed. The engine advertises itself as reusable across tribute games, but a second instance cannot replace a first without a page reload.
  Impact: Benign today (one instance per page); blocks any embedding, hot-reload or multi-game shell.
  Recommended solution: Retain handler references and add `destroy()` that removes listeners and stops the rAF loop.
  Acceptance criteria: Constructing, destroying and reconstructing an engine leaves no duplicate handlers.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Medium

- [x] **Clicking an exit in a non-walk action gives unhelpful snark** *(RESOLVED: exits now name themselves as a way out.)*

  Priority: Low
  Category: UX
  Area: Input
  Affected files: `js/engine.js`
  Problem: Exit hotspots define only `onExit`, so `performAction` falls through to generic fallback text when the player clicks a door while Look/Get/Use/Talk is selected.
  Impact: The player gets no hint that the thing they clicked is a way out.
  Recommended solution: Special-case `hotspot.isExit` in non-walk modes with a canned "you would have to walk there" response.
  Acceptance criteria: Clicking a door in Look mode names it as an exit.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **`getFlag()` returns `false` for unset counter flags** *(RESOLVED: added `getCounter(name)`.)*

  Priority: Low
  Category: Technical Debt
  Area: State
  Affected files: `js/engine.js`
  Problem: Counter flags rely on `false + 1 === 1` coercion. Any strict comparison against `0` for a never-incremented counter is wrong.
  Impact: Latent; no current caller does this.
  Recommended solution: Give `getFlag` an explicit default parameter, or add `getCounter(name)` returning `0`.
  Acceptance criteria: Counter flags never depend on boolean-to-number coercion.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **Service worker `VERSION` is bumped by hand** *(RESOLVED: `check:sw` is wired into `npm run check` and runs in CI on pushes and pull requests.)*

  Priority: Low
  Category: Developer Experience
  Area: Release process
  Affected files: `serviceworker.js`, `package.json`
  Problem: Cache correctness depends on a human remembering to edit a constant on every code change. It is documented in the file and in the repo instructions precisely because it is easy to forget.
  Impact: A missed bump ships a stale cached bundle to returning players, producing bug reports that cannot be reproduced.
  Recommended solution: Derive the cache name from a build stamp, or add a `check:static` assertion that `VERSION` differs from the value on `main` whenever a cached asset changed.
  Acceptance criteria: A code change without a version bump fails the gate.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **No automated accessibility audit** *(RESOLVED: `tests/accessibility.spec.js` runs axe over four states in the functional suite.)*

  Priority: Medium
  Category: Accessibility
  Area: Testing
  Affected files: `tests/`
  Problem: Accessibility is clearly a deliberate design goal — live regions, screen-reader dialog mirrors, sound captions, ARIA state on toolbar buttons — but nothing verifies it automatically. This review found three landmark/heading defects by inspection.
  Impact: Accessibility regressions are invisible, and the existing investment silently decays.
  Recommended solution: Add `@axe-core/playwright` and assert zero serious/critical violations on the title screen, in-game, the save modal and an open dialog.
  Acceptance criteria: An axe scan of four states passes in the release gate.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

### Summary of this pass

| Priority | Resolved | Open |
|---|---:|---:|
| Critical | 1 | 0 |
| High | 7 | 2 |
| Medium | 9 | 5 |
| Low | 6 | 6 |
| **Total** | **23** | **13** |


---

## Dated Findings — Architecture, DX, Scalability and Maintainability (2026-09-02, branch `dev/architecture-maintainability`)

Scope: the four dimensions that scored lowest in the principal engineering review — Architecture (7), Maintainability (6), Developer Experience (6) and Scalability (7). All work is on `dev/architecture-maintainability`.

Verification: `npm run check:static` clean, `npm run check` — **57 passed, 7 skipped**, plus a new `tests/architecture.spec.js` (4 tests). Every visual baseline passed **unchanged**, which is the proof that the content split altered no rendering.

### Resolved in this pass

- [x] [Priority: High] **`js/game.js` was an 8,900-line monolith** — 488 KB in one `DOMContentLoaded` closure holding every room, cutscene, dialog and art helper; 2.4x the size of the engine it drove. *(RESOLVED: split behind a registry.)*

  | File | Lines | Responsibility |
  |---|---:|---|
  | `js/registry.js` | 24 | Room-module queue and drain |
  | `js/art.js` | 1,645 | Shared procedural drawing helpers |
  | `js/game.js` | 813 | Bootstrap: items, dialog trees, intro, install, start |
  | `js/rooms/ship.js` | 2,005 | Closet, corridor, science lab, pod bay |
  | `js/rooms/engine-room.js` | 642 | Engine room |
  | `js/rooms/kerona.js` | 2,644 | Desert, cave, outpost, cantina, shop |
  | `js/rooms/endgame.js` | 1,597 | Docking bay, brig, flagship |

  Room files cannot import the engine because they are parsed before it exists, so each queues a factory via `StarSweeper.defineRooms((engine) => ...)` which the bootstrap drains after construction. Call sites are unchanged: shared art stays at script scope exactly as `GameEngine` and `SoundEngine` already do.

- [x] [Priority: High] **No static analysis** — `node -c` is a syntax-only parse, so undefined globals, dead identifiers and stale references were invisible. *(RESOLVED: ESLint 9 flat config is now the first step of `check:static`. The art module's exported names are **derived by parsing `js/art.js`** rather than hand-listed, so the globals list cannot drift. The first run found 37 issues; all are fixed and the tree is clean.)*

- [x] [Priority: Medium] **Dead code found by the new linter** — `metalFloor()` was unreferenced, and `cutsceneFreighterCrash()` was a complete, authored cinematic that nothing ever played. *(RESOLVED: `metalFloor` deleted; the crash cinematic is now played once on first arrival at the docking bay, guarded by `saw_freighter_crash`, which explains the wreck and pays off the shared `drawFreighter` intact/wrecked pair.)*

- [x] [Priority: Medium] **The engine had no teardown** — it advertises itself as reusable across tribute games, but `setupInput()` attached 26 listeners to `document`, `window`, the canvas and the toolbar that were never removed, and the rAF loop could not be stopped. *(RESOLVED: `_on()` records every persistent listener; `destroy()` detaches them all, halts the loop, stops ambient audio and releases `window.engine`. Listeners on elements the engine itself creates are deliberately untracked — they die with their element.)*

- [x] [Priority: Medium] **Nothing enforced the service-worker version bump** — cache correctness depended on a human remembering to edit a constant. *(RESOLVED: `tools/check_sw_version.js` diffs the branch against its base, and fails if a cached asset changed while `VERSION` did not. Wired into CI for pull requests with `fetch-depth: 0`.)*

- [x] [Priority: Medium] **The content validator only understood one file** — after any split it would have silently stopped checking most of the game. *(RESOLVED: it now concatenates every module in `CONTENT_FILES`, fails if a module is missing, and additionally asserts each module is loaded by `index.html` *before* `js/game.js* and cached by the service worker. Forgetting any of the three registrations now fails the gate.)*

- [x] [Priority: Medium] **Module boundaries were unverifiable** — the architecture is enforced by load order, which no static check can prove. *(RESOLVED: `tests/architecture.spec.js` asserts every room module registers through the registry, the expected 13 room IDs exist, the shared art helpers are present as functions, **every registered room can be entered and rendered without throwing**, and `destroy()` leaves zero listeners with a stopped loop.)*

- [x] [Priority: Low] **Documentation described the old monolith** — *(RESOLVED: README gains a module-layout table, an "Adding a room" recipe and a script reference table; `.github/copilot-instructions.md` gains a "Where does new code go?" routing table so future contributions do not rebuild the monolith.)*

### Open items carried forward

At the time of this pass, the carried items were Linux visual baselines for CI, `drawCrtEffects()` self-`drawImage`, optional-subsystem smoke coverage, additional death-state coverage, the visual diff threshold, overlay word-wrap caching, `_drawables` pooling, exit-hotspot snark, `getFlag` counter coercion, and an automated accessibility audit. Later dated sections supersede resolved or removed items.

The `destroy()` and service-worker items previously listed as open are now resolved above.

### Summary of this pass

| Priority | Resolved | Open |
|---|---:|---:|
| Critical | 0 | 0 |
| High | 2 | 0 |
| Medium | 5 | 5 |
| Low | 1 | 5 |
| **Total** | **8** | **10** |


---

## Dated Findings — Production Readiness Follow-up (2026-09-02)

Scope: verified follow-up across runtime correctness, visual quality, optional browser capabilities, recovery paths, delivery and security. Findings reported by automated reviewers were checked against current code and tests before inclusion. Unsupported claims about DPR input mapping, save validation, modal focus, hotspot labels, title chrome, sound coverage and deployment documentation were rejected.

Verification: `npm audit --omit=dev` reports **0 vulnerabilities**. `npm run check` passes **73 tests with 7 intentional skips**, including desktop/mobile 378-point walkthroughs and all applicable visual comparisons.

### Resolved in this pass

- [x] [Priority: Medium] **CRT bloom sampled and wrote the same canvas in one `drawImage` operation** — the Canvas specification does not guarantee stable overlapping self-copy behavior. *(RESOLVED: the completed frame is copied into a reusable native-size bloom canvas before additive enlargement.)*

- [x] [Priority: Medium] **The Pipz reunion baseline still represented rasterized cinematic text** — the release gate failed by 5,483 pixels after captions intentionally moved to native resolution. *(RESOLVED: the single baseline was reviewed visually, regenerated and then verified in comparison mode.)*

- [x] [Priority: Medium] **Only one authored death path had restart coverage** — reactor and guard failures could regress independently of the puddle path. *(RESOLVED: focused tests now execute all three distinct handlers and assert a clean restart room, score and inventory.)*

- [x] [Priority: Low] **Visual snapshots allowed 0.2% drift per image** — at 640x400 this silently accepted up to 512 changed pixels. *(RESOLVED: desktop and mobile helpers now use an explicit 300-pixel ceiling, 41% below the old allowance and just above the measured 281-pixel stable variation.)*

- [x] [Priority: Low] **The no-WebXR startup path had no exception assertion** — ordinary desktop browsers relied on this fallback. *(SUPERSEDED: WebXR support was subsequently removed; the smoke test continues to cover sound initialization and uncaught page errors.)*

- [x] [Priority: Medium] **Optional WebXR expanded release and maintenance scope beyond the supported game experience** — it required a separate renderer, controller mapping, browser permission and physical-headset release checks. *(RESOLVED: removed the module, engine state and HUD, page loader, offline cache entry, permission grant, test assertions and current documentation.)*

### Open items carried forward

- [x] [Priority: Medium] **Visual baselines are Windows-only and excluded from Linux CI** *(SUPERSEDED: tracked as a single open item in the 2026-09-02 burn-down section.)*

  Category: Delivery / Quality
  Affected files: `.github/workflows/quality.yml`, `tests/visual.spec.js-snapshots/`
  Problem: pull requests run functional tests on Ubuntu but cannot compare the checked-in Windows snapshots.
  Recommended solution: establish reviewed Linux baselines and run the visual project in CI, or use a pinned screenshot container to make rendering reproducible.
  Acceptance criteria: a deliberate one-pixel scene regression fails the pull-request gate on the hosted runner.

- [x] [Priority: Medium] **No automated accessibility conformance scan** *(RESOLVED: axe scans cover title, gameplay, save modal and dialog states.)*

  Category: Accessibility
  Affected files: `tests/`, `package.json`
  Problem: keyboard, ARIA, live-region and sound-caption behavior has focused coverage, but broad WCAG regressions in title, gameplay, dialogs and save UI are not detected.
  Recommended solution: add `@axe-core/playwright` scans for those four states and fail on serious or critical findings.
  Acceptance criteria: all four representative states pass the automated audit in CI with documented exceptions only.

- [x] [Priority: Low] **Timed and conditional death branches remain uncovered** *(RESOLVED: desert exposure death and restart are covered deterministically.)*

  Category: Testing
  Affected files: `js/rooms/kerona.js`, `tests/game.spec.js`
  Problem: puddle, reactor and guard deaths are covered; desert exposure and the second mushroom interaction depend on timer/flag-specific paths that can still regress unnoticed.
  Recommended solution: add deterministic clock/flag setup and assert death plus clean restart for both branches.
  Acceptance criteria: every distinct death trigger has a direct functional test without real-time waiting.

- [x] [Priority: Low] **Long-lived rendering paths still allocate avoidable transient work** *(RESOLVED: overlay wrapping is memoised and drawable descriptors are pooled.)*

  Category: Performance / Maintainability
  Affected files: `js/engine.js`
  Problem: overlay word wrapping and short-lived drawable arrays are rebuilt during rendering. This is not currently user-visible, but it adds garbage-collection pressure on constrained mobile and XR devices.
  Recommended solution: cache wrapped overlay lines by text/width/font and reuse drawable storage after profiling confirms the hotspot.
  Acceptance criteria: a repeatable mobile or XR profile demonstrates reduced allocations without changing visual baselines.

- [x] [Priority: Low] **Flags and numeric counters share one untyped API** *(RESOLVED: `getCounter()` added for numeric state.)*

  Category: Maintainability
  Affected files: `js/engine.js`, room modules
  Problem: `getFlag()` returns `false` for missing values while some callers store numbers, coupling arithmetic to implicit coercion.
  Recommended solution: introduce explicit numeric state accessors and migrate counter call sites incrementally while preserving save compatibility.
  Acceptance criteria: counter arithmetic no longer depends on boolean coercion and legacy saves load unchanged.

### Summary of this pass

| Priority | Resolved | Open |
|---|---:|---:|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 4 | 2 |
| Low | 2 | 3 |
| **Total** | **6** | **5** |


---

## Dated Findings — First-Person WebXR Branch (2026-09-02, branch `feature/immersive-webxr`)

Scope: reintroduce VR as Wilkins' first-person view rather than the previous third-person canvas diorama. Preserve the canonical room, collision, exit, hotspot, inventory, score, death and puzzle systems.

### Implemented

- [x] [Priority: Medium] **Blob NPCs and non-perspective scene furniture** — *(RESOLVED: the brig prisoners and docking-bay Pipz were circles-on-rectangles while the same characters had full cels elsewhere. All now draw from the shared `drawVgaPerson` civilian palettes (`CIV_JORV`/`CIV_MELLA`/`CIV_PIPZ`/`CIV_CREW_A|B`), prisoners render behind re-laid bars, and Pipz's hotspot was realigned. The reunion bay lost its floor perspective grid, gained wall-plane trapezoid fixtures via `wallQuad`, and replaced gradient fills with flat Sierra tonal bands.)*

- [x] [Priority: Medium] **The Pipz reunion epilogue was too sparse for its emotional importance** — *(RESOLVED: Pipz, Jorv and Mella are now drawn by a shared `drawVgaPerson` helper built on the ego's SCI/VGA measurements (~6 heads tall, outline columns, small eyes), with two-segment arms that actually wrap into a hug. The bay was rebuilt as a true Sierra pseudo-3D interior with converging side walls, ceiling wedge, perspective floor grid and an open door onto Kerona.)*

- [x] [Priority: High] **VR represented the game as a distant third-person curved screen** — *(RESOLVED: authored room pixels are projected onto curved wall, floor and ceiling geometry; Wilkins' sprite is suppressed in-session so the headset wearer is Wilkins.)*
- [x] [Priority: High] **Headset locomotion did not drive canonical adventure-game movement** — *(RESOLVED: view-relative left-stick motion feeds the existing directional input path, retaining room barriers, walkable areas, footsteps and automatic exits.)*
- [x] [Priority: High] **Immersive interaction could diverge from desktop puzzle logic** — *(RESOLVED: controller rays map wall/floor intersections back to 640x400 hotspot coordinates and call the existing action dispatcher.)*
- [x] [Priority: Medium] **Desktop UI was baked into the VR world texture** — *(RESOLVED: immersive rendering suppresses desktop HUD chrome and supplies a head-relative action, score, message and selected-item panel.)*
- [x] [Priority: Medium] **The prior custom WebGL renderer duplicated low-level XR rendering infrastructure** — *(RESOLVED: Three.js 0.185.1 is pinned, vendored with its license, cached offline, and statically registered.)*
- [x] [Priority: Medium] **XR capability and rendering had no deterministic release gate** — *(RESOLVED: Playwright mocks capability discovery and verifies first-person state, projection, locomotion, restoration and a nonblank WebGL render.)*

### Open headset validation

- [x] [Priority: High] **Physical-headset comfort and controller behavior require release validation** *(SUPERSEDED: tracked as the single open High item in the 2026-09-02 burn-down section.)*

  Category: WebXR / Release
  Affected files: `js/vr.js`, `README.md`
  Problem: desktop automation cannot evaluate stereo depth comfort, headset-specific gamepad mappings, room-scale boundaries, sustained headset frame rate or controller ergonomics.
  Recommended solution: run the documented release checklist on the minimum supported Quest-class headset and record model/browser versions plus any comfort adjustments.
  Acceptance criteria: enter/exit, head tracking, both controllers, view-relative walking, collision, every action, inventory selection, exits, cutscene skipping and death/restart pass without nausea-inducing scale or frame pacing.

### Summary

| Priority | Resolved | Open |
|---|---:|---:|
| High | 3 | 1 |
| Medium | 4 | 0 |
| **Total** | **7** | **1** |

---

## Dated Findings — Principal Engineering Review, Second Pass (2026-09-02)

Scope: a full-stack review acting as principal engineer, QE, architect, product, security,
performance, UX reviewer and tech lead. Product goals, architecture, every source module,
the test suite, tooling, CI, the PWA shell, save/load security and the accessibility surface
were re-examined against the shipped `v1.0.104` build. Three subagent audits (engine,
tests/tooling, content) were cross-checked by reading the cited code before anything was
accepted as a finding.

Verification for this pass: `npm run check` — static gate, content validator and the
service-worker version guard all pass; **83 Playwright tests pass, 7 skipped** (up from 75,
because four new regression tests and their mobile projections were added). The scored
walkthrough still completes at 378/378.

### Resolved in this pass

- [x] [Priority: Critical] **Unwinnable state: arriving at the Draknoid flagship unarmed** — the landing pad warns once about flying without the Pulsar Ray, then permits the launch and sets `flew_unarmed`. On the flagship the guard can only be defeated with the ray, walking past him is fatal, the corridor is a scripted dead end, and the Airlock refused to let the player leave. The result was a permanent no-win state with no death and no feedback — strictly worse than dying, because nothing told the player the game was over. *(RESOLVED: the Airlock now flies the player back to Kerona when the guard is alive and the ray is not held, clearing `flew_away`/`flew_unarmed` so the shuttle and the shop are reachable again. The flagship hint names the retreat. Covered by a new regression test.)*
- [x] [Priority: High] **Save loading could be poisoned through the prototype chain** — `loadGame` validated `currentRoomId` with `!this.rooms[id]`, filtered inventory with `this.items[x]` and restored `itemNames` with `this.items[id]`. All three resolve inherited keys, so a crafted save using `__proto__`/`constructor` passed validation, admitted pseudo-items, and `itemNames.__proto__` wrote `name`/`description` onto `Object.prototype` for the rest of the session. *(RESOLVED: every registry lookup on save data now uses `Object.hasOwn`, including `getSlotInfo`. Covered by a new prototype-pollution regression test.)*
- [x] [Priority: High] **`destroy()` leaked an `AudioContext` per engine instance** — it called `sound.stopAmbient()` while `SoundEngine.dispose()` (which closes the context and drops the `statechange` listener) already existed and was never called. *(RESOLVED: `destroy()` prefers `dispose()`.)*
- [x] [Priority: Medium] **Inventory was the last mouse-only control surface** — items rendered as `div`s with a click listener inside a `role="list"` container, so they could not be tabbed to, announced as controls, or activated by keyboard, and the list role was invalid for its children. *(RESOLVED: real `button` elements with `aria-pressed`, container switched to `role="group"`, `.inv-item` given `font-family: inherit` so the pixel typeface is preserved. Covered by a new keyboard-selection test.)*
- [x] [Priority: Medium] **Service worker could respond with `undefined`** — `cacheFirst`'s catch returned the already-falsy `cached`, so a failed fetch for an uncached asset passed `undefined` to `respondWith`, surfacing as an opaque network error instead of a diagnosable response. *(RESOLVED: returns an explicit 504 text response.)*
- [x] [Priority: Medium] **The update banner could not activate a waiting worker** — the button called `location.reload()`, which keeps the old controller while a worker sits in `waiting`. *(RESOLVED: the banner receives the registration, posts `SKIP_WAITING`, and reloads on `controllerchange`; the worker now handles that message. The no-argument call used by the existing test still falls back to a plain reload.)*
- [x] [Priority: Medium] **The dev server crashed on a malformed request** — `new URL(...)` and `decodeURIComponent(...)` were unguarded, so a bad percent-encoding threw inside the request handler and took the process down mid-test-run. *(RESOLVED: parsing is guarded and returns 400.)*
- [x] [Priority: Medium] **The service-worker version guard was not in the local gate** — `check:sw` existed but no local script ran it, and CI ran it only for pull requests, so direct pushes bypassed cache-version discipline entirely. *(RESOLVED: `npm run check` now runs `check:sw`.)*
- [x] [Priority: Low] **Save `version` was written but never read** — no schema gate and no migration branch, so a future format change would fail in ad-hoc ways. *(RESOLVED: a `SAVE_VERSION` constant is written and validated, with an explicit unsupported-version message.)*
- [x] [Priority: Low] **`validate_content.js` had two statements on one line**, hiding the `collectFlags` declaration behind the `flagSources` assignment. *(RESOLVED.)*

### Previously open items that are now stale

- [x] **Add ESLint with a browser-globals flat config** — delivered; `eslint.config.js` derives art globals from `js/art.js` and `lint` is the first step of `check:static`.
- [x] **Split `js/game.js` into per-room modules** — delivered; content now lives in `js/rooms/*.js` behind the `StarSweeper.defineRooms` registry.
- [x] **The engine has no `destroy()`** — delivered; `_on()` tracks listeners and `destroy()` detaches them and stops the loop.

### Open items

- [x] **VR title-screen confirm bypasses `startNewGame()`** *(RESOLVED in the 2026-09-02 burn-down.)*

  Priority: High
  Category: Bug
  Area: WebXR
  Affected files: `js/vr.js`
  Problem: `_confirm()` sets `titleScreen = false` and calls `goToRoom(...)` directly instead of `engine.startNewGame()`, so it skips the `onGameStart`/`game.onStart` hook that plays the intro and initialises new-game state.
  Impact: A player who starts the game from inside the headset gets a different, less-initialised opening than every desktop player, and any future new-game setup added to the hook silently will not run in VR.
  Recommended solution: Call `this.engine.startNewGame()` and then set `playerVisible = false` for immersive mode.
  Acceptance criteria: Starting from the title in VR runs the same start hook as desktop; a test asserts the intro cutscene exists after an in-headset confirm.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **The test suite drives engine internals instead of real input paths** *(PARTIALLY RESOLVED: a real canvas-click room transition test was added; broader conversion of the walkthrough remains covered by the open test-reliability item.)*

  Priority: High
  Category: Testing
  Area: Test integrity
  Affected files: `tests/full-game.spec.js`, `tests/game.spec.js`, `tests/visual.spec.js`
  Problem: Room traversal calls `hs.onExit(e)` and `e.performAction(exit)` directly, and visual setup calls `setFlag`/`goToRoom`. Hotspot rectangles, click hit-testing, walk-to targets and the automatic exit trigger are therefore largely unexercised.
  Impact: This is precisely the class of defect the repo has already been bitten by — art moved while its hotspot stayed behind. A fully green suite can coexist with an unclickable door.
  Recommended solution: Keep direct state setup for snapshot fixtures only. Add real click-and-walk transition tests for each act boundary and for at least one wall-mounted object whose art and hotspot can drift apart.
  Acceptance criteria: Deliberately offsetting one hotspot rectangle by 40 px fails the suite.
  Estimated effort: Medium
  Business value: High
  Technical debt reduction: High

- [x] **The content validator is regex-based and both over- and under-matches** *(PARTIALLY RESOLVED: patterns are now quote- and whitespace-tolerant and `js/content.js` is analysed; the AST rewrite stays open in the burn-down section.)*

  Priority: High
  Category: Developer Experience
  Area: Tooling
  Affected files: `tools/validate_content.js`
  Problem: Room, item, flag and score extraction rely on single-quote-only regexes (`registerRoom\(\{\s*id:\s*'...'`, `getFlag\('...'`, `addScore\((\d+)\)`), and structural checks are raw `includes()` substring tests over `index.html`, the worker and `_headers`. Reordered object properties, double quotes, a constant, or an HTML attribute reorder produce false results in either direction.
  Impact: The gate that is supposed to guarantee the content contract can quietly stop checking, which is more dangerous than not having it.
  Recommended solution: Parse the modules with an AST (Node ships `acorn` via `npm`) and inspect real call expressions; parse the asset list and headers structurally.
  Acceptance criteria: Rewriting a room registration with double quotes and reordered keys still validates, and a genuinely unknown room reference still fails.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: High

- [x] **`check_sw_version` misses deletions, renames and ASSETS-list edits** *(RESOLVED in the 2026-09-02 burn-down.)*

  Priority: Medium
  Category: Developer Experience
  Area: Release process
  Affected files: `tools/check_sw_version.js`
  Problem: It compares changed files against the *current* asset list only. Deleting or renaming a previously cached asset, or editing the `ASSETS` array itself without touching a listed file, reports "no cached asset changed" and skips.
  Impact: A cache-content change can ship without a version bump — the exact failure the tool exists to prevent.
  Recommended solution: Diff the base and current cached-asset sets and treat any delta in the list as bump-worthy.
  Acceptance criteria: Removing an asset from `ASSETS` without bumping `VERSION` fails the check.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Ambient audio nodes are never tracked, so `stopAmbient()` cannot stop them** *(RESOLVED: ambient sources route through a disconnectable bus.)*

  Priority: Medium
  Category: Bug
  Area: Audio
  Affected files: `js/sound.js`
  Problem: `startAmbient()` initialises `_ambientNodes = []` and `stopAmbient()` iterates it, but no oscillator or noise source is ever pushed into it. Only the interval is cleared; already-scheduled tones play out.
  Impact: Room-change audio bleeds across transitions and the cleanup array is dead code that reads as if it works.
  Recommended solution: Route each ambient program through a dedicated gain node and disconnect that node on stop, or push every created source into `_ambientNodes`.
  Acceptance criteria: Changing rooms silences the previous ambience immediately; a test asserts no ambient source outlives the transition.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **The game loop keeps running while the save/load modal is open** *(RESOLVED in the 2026-09-02 burn-down.)*

  Priority: Medium
  Category: Bug
  Area: Engine lifecycle
  Affected files: `js/engine.js`
  Problem: `update()` returns early for `dead`/`won`/`titleScreen` but not for an open modal. NPC animation, timed text windows, idle timers and room `onUpdate` continue behind a UI the player reasonably believes is blocking.
  Impact: The desert exposure timer can advance — and kill the player — while they are choosing a save slot.
  Recommended solution: Add an explicit paused state checked at the top of `update()` and set it while the modal is open.
  Acceptance criteria: Opening the modal in the desert freezes `desert_timer`.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **VR scene resources are not disposed** *(RESOLVED in the 2026-09-02 burn-down.)*

  Priority: Medium
  Category: Performance
  Area: WebXR
  Affected files: `js/vr.js`
  Problem: `_initScene()` allocates textures, geometries and materials; `destroy()` disposes only the renderer.
  Impact: GPU memory leaks on repeated enter/exit or engine replacement.
  Recommended solution: Dispose textures, geometries and materials, clear the marker group, and null retained scene references.
  Acceptance criteria: Repeated VR enter/exit cycles show no monotonic GPU memory growth.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Medium

- [x] **The desert survival-kit route is a one-way death trap** *(RESOLVED: the crashed pod yields an emergency water ration.)*

  Priority: Medium
  Category: UX
  Area: Content
  Affected files: `js/rooms/ship.js`, `js/rooms/kerona.js`
  Problem: Launching the pod without the survival kit is warned once, then permitted. The kit has no second source, and the desert kills the player after 45 s of accumulated exposure. Unlike the flagship case this at least produces a death, but the run is unrecoverable from that point.
  Impact: A player without a recent save loses the entire run to a single ignorable warning. Sierra-authentic, but the project already treats recoverable dead ends as a design value.
  Recommended solution: Either hard-block the launch until the kit is held, or add a scavengeable water source in the desert wreck that sets `used_kit`.
  Acceptance criteria: No reachable state leaves the player unable to progress and unable to recover.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Low

- [x] **The engine-room hint contradicts the implemented puzzle** *(RESOLVED in the 2026-09-02 burn-down.)*

  Priority: Medium
  Category: Business Logic
  Area: Content
  Affected files: `js/rooms/engine-room.js`
  Problem: The room hint says the fire-suppression cabinet is locked and needs Korvak's plasma cutter, but the cabinet's `use` handler opens it directly via a hidden override switch.
  Impact: The stated rule and the implemented rule disagree, which undermines Korvak's cutter setup and makes the puzzle feel arbitrary.
  Recommended solution: Pick one contract — require the cutter, or rewrite the hint and flavour text to acknowledge the override.
  Acceptance criteria: Hint text, look text and the handler describe the same rule.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Low

- [x] **Healing Korvak produces different state depending on the route taken** *(RESOLVED: both routes call the shared `healKorvak` rule.)*

  Priority: Medium
  Category: Business Logic
  Area: Content
  Affected files: `js/game.js`, `js/rooms/engine-room.js`
  Problem: The dialog path sets `korvak_healed`/`korvak_freed`/`korvak_left` but never grants the plasma cutter; the use-item path sets `korvak_freed`/`korvak_left` and conditionally grants the cutter but never sets `korvak_healed`.
  Impact: The same narrative action yields two different save shapes and two different inventories — the drift that later content bugs are built on.
  Recommended solution: Route both through one `healKorvak(e)` helper producing a single canonical state.
  Acceptance criteria: Both routes yield identical flags and inventory.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Cantina and shop economy logic is implemented twice** *(RESOLVED: extracted to `StarSweeperContent.rules`.)*

  Priority: Medium
  Category: Refactor
  Area: Content
  Affected files: `js/game.js`, `js/rooms/kerona.js`
  Problem: Buying the ale, giving the pilot a drink and granting the nav chip each exist in both the dialog trees and the room hotspot handlers, duplicating `credits_amount` arithmetic, item renaming and progression flags.
  Impact: Two implementations of the same business rule will drift; a balance change must be made in two places or the economy becomes inconsistent.
  Recommended solution: Extract `buyDrink`, `givePilotDrink`, `sellCrystal` and `buyPulsarRay` helpers and call them from both surfaces.
  Acceptance criteria: Each economic transaction has exactly one implementation.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: High

- [x] **Room modules are approaching the maintainability ceiling again** *(SUPERSEDED: tracked as a single open item in the 2026-09-02 burn-down section.)*

  Priority: Medium
  Category: Architecture
  Area: Content layer
  Affected files: `js/rooms/kerona.js`, `js/rooms/ship.js`, `js/rooms/endgame.js`, `js/art.js`
  Problem: `kerona.js` is ~2.7k lines, `ship.js` ~2.0k, `art.js` ~1.9k and `endgame.js` ~1.7k, against a documented ~1,500-line hard ceiling. Each mixes room art, hotspot contracts, cutscene triggers, inventory mutation and progression flags.
  Impact: The same conditions that produced the original 8,900-line monolith are re-forming, and the duplicated economy logic above is the first symptom.
  Recommended solution: Split to one room per file and extract a shared content-logic module for progression helpers.
  Acceptance criteria: No content file exceeds 1,500 lines; visual baselines unchanged after the move.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: High

- [x] **No end-to-end save/load round trip, and a thin corrupt-save matrix** *(RESOLVED: round-trip and six-case malformed-save tests added.)*

  Priority: Medium
  Category: Testing
  Area: Persistence
  Affected files: `tests/game.spec.js`
  Problem: Save coverage asserts two fields, and load helpers inject JSON directly. Nothing plays to a mid-game state, saves through the UI, mutates state, loads, and compares. Corrupt-save coverage is one unknown-room case plus the new prototype-pollution case.
  Impact: Persistence is the feature players most expect to be safe, and regressions in position, facing, inventory, score or flag restoration would pass.
  Recommended solution: Add a round-trip test with a deep field comparison, and a table-driven corrupt-save matrix (unparseable, missing fields, wrong types, bad version, non-array inventory).
  Acceptance criteria: Both exist and fail when any restored field is dropped.
  Estimated effort: Small
  Business value: High
  Technical debt reduction: Medium

- [x] **Parser and dialog-tree coverage is shallow** *(RESOLVED: parser synonym/case/whitespace/USE-ON coverage and a one-shot dialog test added.)*

  Priority: Medium
  Category: Testing
  Area: Interaction
  Affected files: `tests/game.spec.js`, `tests/full-game.spec.js`
  Problem: Parser coverage is essentially one nonsense command, one recall case and one `LOOK`. Synonyms, case folding, whitespace, `USE x ON y` and noun aliases are untested. Dialog coverage walks one happy path per NPC, so locked/unlocked options, one-shot exhaustion and repeat-award guards are unverified.
  Impact: The parser is a headline feature of the genre, and dialog one-shots are a plausible source of duplicate item or score awards.
  Recommended solution: Add a parser matrix over representative verbs and aliases, and per-tree dialog tests asserting option visibility before/after state changes and no re-award on repeat.
  Acceptance criteria: Both matrices exist and cover the documented synonym table.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: Medium

- [x] **No Firefox or WebKit coverage, no retries, and an unused HTML report artifact** *(PARTIALLY RESOLVED: CI retries and the HTML reporter are in place; the additional browser engines stay open in the burn-down section.)*

  Priority: Medium
  Category: Testing
  Area: CI
  Affected files: `playwright.config.js`, `.github/workflows/quality.yml`
  Problem: Only Desktop Chrome and Pixel 5 projects exist, `retries` is unset, the reporter is `line`, yet CI uploads `playwright-report/` on failure — a directory the run never produces.
  Impact: Service-worker, focus and font behaviour are browser-sensitive and untested elsewhere; the failure artifact is misleadingly empty.
  Recommended solution: Add Firefox and WebKit projects for the functional suite, set `retries: 1` in CI while flakiness is addressed, and add the HTML reporter or drop the artifact path.
  Acceptance criteria: CI runs three desktop engines and uploads a report that exists.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: Medium

- [x] **ESLint declares browser globals for Node-context test files** *(REJECTED with evidence: removing them produced 102 `no-undef` errors because `page.evaluate` callbacks are lexically part of the spec. See the burn-down section.)*

  Priority: Medium
  Category: Developer Experience
  Area: Tooling
  Affected files: `eslint.config.js`
  Problem: The test override spreads `globals.browser`, but Playwright specs execute in Node. Accidental top-level use of `window`, `document` or `localStorage` outside `page.evaluate` therefore lints clean and fails only at runtime. There is also no Playwright rule set.
  Impact: The linter cannot catch the most common Playwright authoring mistake.
  Recommended solution: Remove `globals.browser` from the test block and add `eslint-plugin-playwright` (`no-wait-for-timeout`, `missing-playwright-await`, `prefer-web-first-assertions`).
  Acceptance criteria: A top-level `document` reference in a spec fails lint.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium

- [x] **Fixed sleeps and a wall-clock threshold make the suite timing-sensitive** *(SUPERSEDED: tracked as a single open item in the 2026-09-02 burn-down section.)*

  Priority: Medium
  Category: Testing
  Area: Reliability
  Affected files: `tests/game.spec.js`, `tests/full-game.spec.js`, `tests/visual.spec.js`
  Problem: Numerous `waitForTimeout` sleeps drive intro advancement and animation, and the stalled-navigation test asserts `Date.now() - started < 4500` against a 3 s worker timeout.
  Impact: Under CI contention these produce failures unrelated to the change under test, which erodes trust in the gate.
  Recommended solution: Wait on engine predicates and DOM state; assert the cache-fallback outcome rather than host-side elapsed milliseconds.
  Acceptance criteria: No `waitForTimeout` remains in a control-flow position, and no assertion depends on wall-clock duration.
  Estimated effort: Medium
  Business value: Medium
  Technical debt reduction: Medium

- [x] **The pod-bay cartridge warning contradicts the alternate endgame route** *(RESOLVED: reworded as a recommendation.)*

  Priority: Low
  Category: Documentation
  Area: Content
  Affected files: `js/rooms/ship.js`
  Problem: The pod warns that leaving without the data cartridge "becomes a terrible problem three planets later", but the flagship console explicitly supports a cartridge-free solve.
  Impact: The narration presents an optional harder route as a mandatory requirement.
  Recommended solution: Reword the warning as a recommendation.
  Acceptance criteria: Warning text and the implemented routes agree.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **`korvak_healed` is redundant state** *(RESOLVED: removed.)*

  Priority: Low
  Category: Cleanup
  Area: Content
  Affected files: `js/game.js`
  Problem: The flag is set and read only inside the single dialog branch that guards itself; every other consumer keys off `korvak_freed`/`korvak_left`.
  Impact: Extra save-state surface encoding no distinct fact.
  Recommended solution: Remove it and guard the branch with `!korvak_freed` (fold into the shared `healKorvak` helper above).
  Acceptance criteria: The flag no longer exists and the dialog behaves identically.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

- [x] **Dev server follows symlinks out of the repository** *(RESOLVED: `fs.realpath` containment check.)*

  Priority: Low
  Category: Security
  Area: Tooling
  Affected files: `tools/serve.js`
  Problem: Traversal protection is a `startsWith(root + sep)` string check performed before `readFile`, so a symlink inside the repo pointing outside it is served.
  Impact: Local-only and loopback-bound, so exposure is minimal, but the check does not do what it appears to do.
  Recommended solution: Resolve with `fs.realpath` and re-check containment, or refuse symlinks.
  Acceptance criteria: A symlink to a file outside the root returns 403.
  Estimated effort: Small
  Business value: Low
  Technical debt reduction: Low

### Summary of this pass

| Priority | Resolved | Open (new) |
|---|---:|---:|
| Critical | 1 | 0 |
| High | 2 | 3 |
| Medium | 5 | 13 |
| Low | 2 | 3 |
| **Total** | **10** | **19** |

Three previously open items (ESLint, the content split, engine `destroy()`) were confirmed
delivered and closed.

---

## Backlog Burn-Down — 2026-09-02 (SW v1.0.106)

Scope: work through every remaining open item in this file and either fix it, or record a
verified reason it should not be fixed as written. Stale checkboxes carried in older
sections were reconciled against the code.

Verification: `npm run check` — static gate, content validator and cache-version guard pass;
**95 Playwright tests pass, 7 skipped** (up from 83), plus a new accessibility suite. The
scored walkthrough still completes at 378/378 on desktop and mobile.

### Resolved in this pass

- [x] [Priority: High] **VR title-screen confirm bypassed `startNewGame()`** — starting from inside the headset skipped the `onGameStart` hook and therefore the intro. *(RESOLVED: `_confirm()` calls `startNewGame()` and then hides the ego for first-person.)*
- [x] [Priority: Medium] **VR scene resources were never disposed** — only the renderer was. *(RESOLVED: `_disposeScene()` traverses the scene disposing geometries, materials and textures, then clears the retained references.)*
- [x] [Priority: Medium] **The game loop ran behind the save/load modal** — NPCs, timers and room `onUpdate` kept advancing, so the desert exposure clock could kill the player while they chose a slot. *(RESOLVED: `update()` returns while the modal is open.)*
- [x] [Priority: Medium] **`stopAmbient()` could not stop ambient audio** — `_ambientNodes` was initialised and iterated but never populated, so only future tones were cancelled and room ambience bled across transitions. *(RESOLVED: ambient sources now route through a dedicated `_ambientBus` gain node created per room; stopping disconnects the bus, which silences already-scheduled tones. `_osc`/`_noise` honour the active destination.)*
- [x] [Priority: Medium] **The desert survival-kit route was a one-way death trap** — no second kit existed and the exposure timer killed the player. *(RESOLVED: the crashed pod's crash locker now yields an emergency water ration that sets `used_kit`, so the run stays completable. Score contract unchanged.)*
- [x] [Priority: Medium] **The engine-room hint contradicted the implemented puzzle** — it demanded Korvak's cutter while the cabinet opened via a hidden override. *(RESOLVED: the hint now describes both the override and the cutter.)*
- [x] [Priority: Medium] **Healing Korvak produced different state per route** — the dialog path set `korvak_healed` and withheld the cutter; the item path granted the cutter and never set `korvak_healed`. *(RESOLVED: both call `StarSweeperContent.rules.healKorvak`, which is idempotent and produces one canonical state.)*
- [x] [Priority: Medium] **Cantina and shop economy logic was implemented twice** — buying ale, tipping the pilot, granting the nav chip, selling the crystal and buying the ray each existed in both a dialog tree and a room hotspot. *(RESOLVED: extracted to `StarSweeperContent.rules` (`spendCredits`, `buyDrink`, `buyPulsarRay`, `sellCrystal`, `givePilotDrink`, `grantNavChip`, `healKorvak`); both surfaces call the same implementation, and the score-bearing ones are guarded against re-award.)*
- [x] [Priority: Medium] **`check_sw_version` missed deletions, renames and `ASSETS` edits** — it only compared changed files against the current list. *(RESOLVED: it now diffs the base and current asset lists and treats any list delta as bump-worthy; both regexes are quote- and whitespace-tolerant.)*
- [x] [Priority: Medium] **No automated accessibility scan** *(merged duplicate of the July item)* — *(RESOLVED: `tests/accessibility.spec.js` runs `@axe-core/playwright` over the title screen, gameplay chrome with a populated inventory, the save modal and an open dialog, failing on any serious or critical violation. All four pass, and the suite is part of `test:functional`, so CI runs it.)*
- [x] [Priority: Medium] **No end-to-end save/load round trip and a thin corrupt-save matrix** — *(RESOLVED: a round-trip test plays to a mid-game state, saves through the UI, destroys every persisted field, reloads and deep-compares room, score, inventory, facing, direction and flags. A six-case malformed-save matrix covers unparseable JSON, missing fields, an unsupported version, wrong types, a non-array inventory and an array flags object.)*
- [x] [Priority: Medium] **Player facing was saved but never restored** *(found by the new round-trip test)* — `loadGame` set `playerFacing` before `goToRoom`, which resets it to `'toward'`. *(RESOLVED: orientation is applied after the room load.)*
- [x] [Priority: Medium] **Parser and dialog-tree coverage was shallow** — *(RESOLVED: a parser test covers synonyms (`look at`/`examine`), upper case, collapsed whitespace and the `USE X ON Y` form; a dialog test proves a one-shot option is consumed, its action runs once, and it is not offered again.)*
- [x] [Priority: Medium] **No test drove a real room transition through the UI** — *(RESOLVED: a test clicks the Engine Room door's actual hotspot rectangle on the canvas and asserts the player walks through, exercising hit-testing, walk-to targeting and the exit trigger rather than calling `onExit` directly.)*
- [x] [Priority: Medium] **Playwright had no retries and an unused HTML report artifact** — *(RESOLVED: `retries: 1` and an HTML reporter, both enabled only under `CI`, so the artifact the workflow uploads now exists.)*
- [x] [Priority: Low] **Timed death branches were uncovered** — *(RESOLVED: a test drives the desert exposure timer to death and asserts `R` restores a clean, playable state with the score reset.)*
- [x] [Priority: Low] **Overlay word wrap ran every frame** — *(RESOLVED: `_wrapLines()` memoises wrapped text by content, width and font; the death overlay uses it.)*
- [x] [Priority: Low] **`_drawables` allocated a descriptor per entity per frame** — *(RESOLVED: descriptors come from a reused pool.)*
- [x] [Priority: Low] **Clicking an exit in a non-walk action gave unhelpful snark** — *(RESOLVED: exits now answer with "… is a way out — you would have to walk there", while Look still uses the authored description.)*
- [x] [Priority: Low] **`getFlag()` returned `false` for unset counters** — *(RESOLVED: added `getCounter(name)` returning `0`, so counter arithmetic no longer relies on boolean coercion. Existing saves are unaffected.)*
- [x] [Priority: Low] **`korvak_healed` was redundant state** — *(RESOLVED: removed; the dialog branch is guarded by `!korvak_freed`.)*
- [x] [Priority: Low] **The pod-bay cartridge warning contradicted the alternate route** — *(RESOLVED: reworded as a recommendation that acknowledges the harder improvised solve.)*
- [x] [Priority: Low] **The dev server followed symlinks out of the repository** — *(RESOLVED: `fs.realpath` resolves the target and containment is re-checked before serving.)*
- [x] [Priority: Medium] **The content validator was brittle** — *(PARTIALLY RESOLVED: room, item, flag, asset and `VERSION` patterns are now quote-agnostic and whitespace-tolerant, and `js/content.js` was added to the flag and score sources — without which the extracted rules would have silently stopped being validated. A full AST rewrite remains open below.)*
- [x] **Stale checkboxes reconciled** — ESLint, the `js/game.js` split, engine `destroy()`, `drawCrtEffects()` self-`drawImage`, the visual diff threshold and the additional death-state coverage were all delivered in later passes but still carried unticked boxes in earlier sections.

### Deliberately not fixed

- [x] **Remove `globals.browser` from the ESLint test override** — *(REJECTED, with evidence: `page.evaluate` callbacks are lexically part of the spec file, so ESLint resolves `window`/`document` in them as ordinary identifiers. Removing the globals produced **102 `no-undef` errors** across the existing suite. The original recommendation was wrong for this codebase; the config now carries a comment explaining why the globals must stay.)*

### Still open

- [ ] **Rewrite the content validator on an AST**

  **Priority:** Medium
  **Category:** Testing
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Tooling
  **Affected files:** [tools/validate_content.js](tools/validate_content.js)
  **Evidence:** CONFIRMED implementation limitation: reference extraction uses regular expressions over concatenated source; no current unsolvable puzzle is inferred from that limitation.
  **Problem:** Computed identifiers and syntactic variants can evade the content contract, while broad comparisons can match non-item identifiers.
  **Impact:** Future broken references may pass the static gate.
  **Recommended solution:** Use the repository's existing JavaScript parser approach to inspect actual calls and registration objects; explicitly report unsupported dynamic references.
  **Sierra-design consideration:** Protect authored puzzle dependencies without changing the puzzles.
  **Regression considerations:** Preserve room/page/cache registrations and the distinction between summed awards and reachable maximum score.
  **Acceptance criteria:** Reordered registration properties validate; unknown literal room/item references fail; dynamic references receive an explicit policy.
  **Validation:** Positive and negative validator fixtures, then static validation and both complete walkthroughs.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** High

- [ ] **Add Firefox and WebKit projects**

  **Implementation update (v1.0.113):** Projects and Linux CI browser installation added. Local primary/recovery and keyboard-only routes passed on all three engines and mobile Chromium. Hosted CI results remain required to close this item.

  **Priority:** Medium
  **Category:** Testing
  **Confidence:** High
  **Player impact:** Medium
  **Area:** CI and advertised browser support
  **Affected files:** [playwright.config.js](playwright.config.js), [.github/workflows/quality.yml](.github/workflows/quality.yml), [README.md](README.md)
  **Evidence:** CONFIRMED coverage gap: configured projects are Chromium and Chromium Pixel 5 emulation; README lists Firefox and Safari too.
  **Problem:** Service-worker, font and focus behavior is not exercised in the other advertised engines.
  **Impact:** Browser-specific failures can escape the release gate; no such failure is claimed here.
  **Recommended solution:** Add Firefox/WebKit functional projects and triage failures before treating those engines as verified support.
  **Sierra-design consideration:** Preserve the same parser, scoring and manual-save behavior across browsers.
  **Regression considerations:** Keep platform-specific screenshot comparisons separate from functional behavior.
  **Acceptance criteria:** Functional tests and both solution paths pass on all three desktop engines in CI.
  **Validation:** Recorded CI results and browser versions; retain touch Chromium coverage.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** Medium

- [ ] **Fixed sleeps and a wall-clock threshold make the suite timing-sensitive**

  **Priority:** Medium
  **Category:** Testing
  **Confidence:** High
  **Player impact:** Low
  **Area:** Test reliability
  **Affected files:** [tests/game.spec.js](tests/game.spec.js), [tests/full-game.spec.js](tests/full-game.spec.js), [tests/visual.spec.js](tests/visual.spec.js)
  **Evidence:** CONFIRMED fixed waits in walkthrough helpers and a wall-clock fallback threshold; machine-load flakiness is LIKELY, not reproduced in this passing run.
  **Problem:** Some checks depend on elapsed real time instead of readiness predicates. CI retries can conceal intermittent timing failures rather than diagnose them.
  **Impact:** Nondeterministic failures can reduce trust in the progression gate.
  **Recommended solution:** Wait on engine/DOM state and use controlled time for timeout behavior; retain an explicit bounded-startup contract.
  **Sierra-design consideration:** Stabilize tests without speeding up or bypassing player-facing narrative timing.
  **Regression considerations:** A genuinely stuck cutscene or stalled cache fallback must still fail.
  **Acceptance criteria:** No fixed sleep controls action readiness; deterministic timeout tests verify fallback and cancellation.
  **Validation:** Repeat the functional suite under load and inject a non-settling cutscene to verify failure detection.
  **Estimated effort:** Medium
  **Game-design value:** Low
  **Technical debt reduction:** Medium

- [ ] **Room modules are approaching the maintainability ceiling**

  **Priority:** Medium
  **Category:** Architecture
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Content and reusable engine boundaries
  **Affected files:** [js/rooms/kerona.js](js/rooms/kerona.js), [js/rooms/ship.js](js/rooms/ship.js), [js/rooms/endgame.js](js/rooms/endgame.js), [js/art.js](js/art.js), [js/engine.js](js/engine.js)
  **Evidence:** CONFIRMED oversized modules despite README's 800-line target and 1,500-line ceiling; the engine combines persistence, input, dialog and rendering.
  **Problem:** Act-sized modules and the large engine retain the maintenance risks of the original monolith.
  **Impact:** New rooms and state changes are harder to review without unrelated regressions.
  **Recommended solution:** Extract one room/responsibility at a time, preserve GameEngine APIs and shared transactions, and enforce a ratcheting size budget.
  **Sierra-design consideration:** Pure organizational moves must not change puzzle logic, timing, jokes or art.
  **Regression considerations:** Preserve registration order, shared cels, load/cache lists and both solution paths.
  **Acceptance criteria:** No content file exceeds 1,500 lines; remaining engine responsibilities have a measured ratcheting budget; pure moves leave reviewed screenshots unchanged.
  **Validation:** Full release gate after each bounded extraction; no baseline refresh for pure moves.
  **Estimated effort:** Large
  **Game-design value:** Medium
  **Technical debt reduction:** High

- [ ] **Visual regression still cannot run in CI**

  **Implementation update (v1.0.113):** A separate Windows CI job now compares the existing reviewed Windows baselines. No new Linux images or tolerance changes are needed. Hosted positive and negative-control results remain required.

  **Priority:** Medium
  **Category:** Testing
  **Confidence:** High
  **Player impact:** Medium
  **Area:** CI visual coverage
  **Affected files:** [tests/visual.spec.js](tests/visual.spec.js), [tests/visual.spec.js-snapshots/](tests/visual.spec.js-snapshots/), [.github/workflows/quality.yml](.github/workflows/quality.yml)
  **Evidence:** CONFIRMED Windows-only snapshots and local-only visual gate. Current comparisons allow up to 300 differing pixels, so the old single-pixel acceptance claim was inaccurate.
  **Problem:** Pull requests do not compare the game's artwork automatically.
  **Impact:** Presentation regressions can merge without a local visual run.
  **Recommended solution:** Generate reviewed Linux baselines in a pinned Playwright environment and run them in CI; calibrate tolerance independently using measured repeatability.
  **Sierra-design consideration:** Preserve intentional pixel art, palette and layering rather than approving every changed image.
  **Regression considerations:** Keep baselines reviewed and platform-specific; never update them automatically to make a release pass.
  **Acceptance criteria:** Hosted CI compares the visual matrix and rejects an injected missing prop or region exceeding the documented tolerance.
  **Validation:** Positive unchanged-image run and negative injected-regression run in the hosted environment.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** Medium

- [ ] **Physical-headset comfort and controller behavior require release validation**

  **Priority:** High
  **Category:** Testing
  **Confidence:** High
  **Player impact:** High
  **Area:** Optional VR release sign-off
  **Affected files:** [js/vr.js](js/vr.js), [README.md](README.md)
  **Evidence:** CONFIRMED validation gap: browser mocks cannot establish physical comfort or actual controller mappings; no hardware results were available for this review.
  **Problem:** Advertised immersive play lacks a recorded physical-device release journey.
  **Impact:** Headset players could encounter unusable controls or discomfort; neither outcome is claimed as observed.
  **Recommended solution:** Run the documented checklist on a Quest-class headset after R09, recording device, browser, results and failures.
  **Sierra-design consideration:** Preserve room puzzles and constrained locomotion; VR is optional, not a reason to redesign desktop play.
  **Regression considerations:** Check dialogs, inventory, death, exit-to-save/restore, re-entry and desktop restoration.
  **Acceptance criteria:** The full VR checklist and a complete solution pass on hardware, including comfort and sustained frame-time observations.
  **Validation:** Physical-headset session with recorded evidence; automation alone cannot close this item.
  **Estimated effort:** Medium
  **Game-design value:** High
  **Technical debt reduction:** Low

### Summary of this pass

| Priority | Resolved | Open |
|---|---:|---:|
| Critical | 0 | 0 |
| High | 1 | 1 |
| Medium | 13 | 5 |
| Low | 7 | 0 |
| **Total** | **21** | **6** |

One recommendation was rejected with evidence rather than implemented. The single remaining
High item requires physical VR hardware and cannot be closed in software.

---

## Dated Findings — VR / Desktop Parity Pass (2026-09-03, SW v1.0.107)

Scope: verify the immersive WebXR build offers the same functional and visual quality as the
desktop build. Every desktop interaction surface was compared against its VR equivalent.

Verification: `npm run check` — **103 Playwright tests pass, 11 skipped**, static gate and
cache-version guard clean. The scored walkthrough still completes at 378/378.

### Resolved in this pass

- [x] [Priority: Critical] **VR could not complete the game** — `_activate()` called `engine.handleClick()` directly, skipping the two branches the desktop canvas listener runs first: dialog-option hit-testing and text-window dismissal. In a headset, conversations could not be advanced and narration windows never cleared. Because dialogs gate the nav chip, Korvak's plasma cutter and the Pipz arc, the game was unfinishable in VR. *(RESOLVED: the precedence moved into one shared `engine.handleCanvasActivate(x, y)` used by both the canvas click listener and the VR controller ray, so the two input paths cannot drift again. `_quickLook` routes through it too. Covered by a new regression test that drives dialog selection and window dismissal through `_activate`.)*
- [x] [Priority: Medium] **The VR floor drew a blue grid** — a `THREE.GridHelper` was added to the scene, directly contradicting the project's own art rule that no room may show floor perspective-grid lines (removed everywhere else in `v1.0.35`). It read as debug scaffolding inside an otherwise painted scene. *(RESOLVED: removed.)*
- [x] [Priority: Medium] **The VR ceiling duplicated the room** — it drew canvas rows 0-120 upright, the same pixels already visible on the wall, so the scene appeared to hang overhead a second time. *(RESOLVED: the ceiling sample is mirrored and dimmed so it reads as an overhead surface rather than a copy of the room.)*
- [x] [Priority: Medium] **The VR HUD hid the inventory** — desktop shows a persistent inventory bar, but the HUD only named the selected item, so players could not see what they were carrying. Death and victory also had no immersive prompt. *(RESOLVED: the HUD lists carried items and shows dedicated death/victory prompts; both are part of the refresh signature.)*
- [x] [Priority: Low] **Hints were unreachable in VR** — desktop has a hint button and `H`; VR had no route to `showHint()`. *(RESOLVED: mapped to the otherwise-unused thumbstick click.)*
- [x] [Priority: Medium] **The stalled-navigation test asserted wall-clock time** — `elapsed < 4500` against a 3 s worker timeout failed at 4560 ms during this pass, exactly as predicted by the open timing-sensitivity item. *(RESOLVED: rebased on a 9 s stall with a 7 s ceiling, so cache-fallback versus no-fallback is unambiguous instead of depending on a few hundred milliseconds of browser overhead.)*

### Known VR limitation (by design)

Saving and loading remain on the desktop interface because the slot manager is a DOM modal
that cannot be presented inside an immersive session. Players exit VR to reach it and
re-enter afterwards; this is documented in the README controls section rather than being
worked around with an invented in-headset control scheme that no automated test could cover.

### Summary of this pass

| Priority | Resolved | Open |
|---|---:|---:|
| Critical | 1 | 0 |
| Medium | 4 | 0 |
| Low | 1 | 0 |
| **Total** | **6** | **0** |

---

## Principal Production Review - 2026-09-06

Report: [reviews/2026-09-06-production-review.md](reviews/2026-09-06-production-review.md).
Existing uncommitted work was preserved. No visual baselines were updated.
New items: 19 total, 8 resolved and 11 open. New-item priorities: Critical 0,
High 5, Medium 11, Low 3. Remaining across the repository: Critical 0, High 4,
Medium 11, Low 2 (17 open). Priorities below describe impact before resolution.

### Implemented and Verified

- [x] **R01: Reject saves containing pending script callbacks**

  Priority: High
  Category: Bug
  Area: Persistence lifecycle
  Affected files: [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  Problem: Saves could overwrite a valid slot during sequences, cutscenes or conversations without serializing their pending actions.
  Impact: Restoring an incomplete world could lose progression side effects.
  Recommended solution: Share save eligibility between the API and modal; reject active scripted states without replacing Classic narration.
  Acceptance criteria: Both entry points reject transient states; ordinary saves succeed; existing slots remain byte-identical on refusal.
  Estimated effort: Small
  Business value: High
  Technical debt reduction: Medium
  Resolution: Shared guard and regression tests added; explicit window suppression now works in Classic mode.

- [x] **R02: Persist and reset one-shot conversation choices**

  Priority: High
  Category: Business Logic
  Area: Dialog lifecycle
  Affected files: [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  Problem: chosenOptions survived restart and loading other saves, but was absent from the save payload.
  Impact: New runs inherited consumed conversation options and restored runs could repeat previously consumed options.
  Recommended solution: Persist per-dialog choices; whitelist registered topic/option keys; clear on restart and legacy loads.
  Acceptance criteria: Earlier and later slots restore their own histories; restart and legacy slots offer fresh choices.
  Estimated effort: Small
  Business value: High
  Technical debt reduction: High
  Resolution: Backward-compatible dialogChoices field and lifecycle regression added. Stable option IDs remain part of R12.

- [x] **R03: Make walking independent of display refresh rate**

  Priority: Medium
  Category: Bug
  Area: Movement
  Affected files: [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  Problem: Movement used pixels per frame even though update received elapsed milliseconds.
  Impact: A 30 Hz simulation moved 45 pixels where 60 Hz moved 90 over the same interval; headset refresh rates changed gameplay speed.
  Recommended solution: Scale keyboard and target movement by elapsed time, preserving the 60 Hz tuning.
  Acceptance criteria: Equal-time displacement matches at 30/60/120 Hz; doorway and sequence tests pass.
  Estimated effort: Small
  Business value: High
  Technical debt reduction: Medium
  Resolution: Both paths now use dt; regression and existing transitions pass.

- [x] **R04: Recover cached navigation from server failures and retain cache writes**

  Priority: Medium
  Category: Bug
  Area: Offline reliability
  Affected files: [serviceworker.js](serviceworker.js), [tests/architecture.spec.js](tests/architecture.spec.js)
  Problem: HTTP 5xx resolved fetch without cache fallback; asynchronous cache writes were not retained with event.waitUntil.
  Impact: Installed users saw server errors despite a cached game; cache updates could be interrupted by worker termination.
  Recommended solution: Fall back on 5xx and attach cache writes to fetch-event lifetime.
  Acceptance criteria: 500/503 return cached shell; navigation and asset writes are retained; offline and stalled-navigation browser tests pass.
  Estimated effort: Small
  Business value: High
  Technical debt reduction: Medium
  Resolution: Deterministic worker tests and browser regressions pass; cache version is v1.0.111.

- [x] **R05: Restore the static score-contract check**

  Priority: Medium
  Category: Testing
  Area: Content validation
  Affected files: [tools/validate_content.js](tools/validate_content.js), [tests/architecture.spec.js](tests/architecture.spec.js)
  Problem: Validator compared awards against undefined content.maxScore instead of content.game.maxScore.
  Impact: The advertised static invariant never failed even for an impossible score.
  Recommended solution: Use the actual metadata path and require a finite nonnegative maximum.
  Acceptance criteria: Injecting maxScore 1000000 fails with the expected diagnostic; real metadata validates.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: High
  Resolution: Added a subprocess mutation regression; maximum-score walkthrough remains 378/378.

- [x] **R06: Give the save modal exclusive keyboard priority**

  Priority: Medium
  Category: Accessibility
  Area: Input ownership
  Affected files: [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  Problem: Modal focus trapping fell through to narration and dialog handlers.
  Impact: Escape dismissed background narration instead of closing; Enter could act on background dialog.
  Recommended solution: Return from the modal branch, handle Escape there, and leave native Tab/button activation intact.
  Acceptance criteria: Escape closes without dismissing narration; Enter activates focused Close without selecting a conversation; focus trap passes.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium
  Resolution: Desktop/mobile focused tests pass.

- [x] **R07: Reject non-finite save scores**

  Priority: Medium
  Category: Security
  Area: Untrusted local save data
  Affected files: [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  Problem: JSON score 1e400 parses to Infinity but passed a typeof-number check.
  Impact: Malformed scores were accepted and clamped instead of rejected.
  Recommended solution: Require Number.isFinite before mutating game state.
  Acceptance criteria: Overflow JSON leaves the current room intact; valid round trips and prototype-key protections pass.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium
  Resolution: Added overflow case to the malformed-save matrix.

- [x] **R08: Correct stale architecture and save documentation**

  Priority: Low
  Category: Documentation
  Area: Contributor and player guidance
  Affected files: [README.md](README.md)
  Problem: README said room groups remained in game.js and recommended a conflicting 400 KB threshold.
  Impact: Contributors followed obsolete ownership and size guidance.
  Recommended solution: Describe current ownership, the 800/1500-line target, and save compatibility/restrictions.
  Acceptance criteria: Paths match the repository and save documentation matches tested behavior.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Medium
  Resolution: Guidance corrected without replacing the user's existing documentation changes.

### New Follow-Ups

- [x] **R09: Make WebXR session startup and teardown cancellation-safe**

  **Resolution (v1.0.113):** Explicit startup/destruction state, generation tokens and idempotent acquired-session cleanup. Failure/deferred-promise tests cover all three await boundaries, duplicate entry, late capability discovery and destruction in [tests/release.spec.js](tests/release.spec.js). Physical headset sign-off remains separate.

  **Priority:** High
  **Category:** Bug
  **Confidence:** High
  **Player impact:** High
  **Area:** Optional immersive lifecycle
  **Affected files:** [js/vr.js](js/vr.js#L198), [tests/game.spec.js](tests/game.spec.js)
  **Evidence:** CONFIRMED by isolated execution of the actual enter method: injected setSession rejection after acquisition clears this.session but calls acquiredSession.end zero times. Source also lacks an in-flight/destroyed guard.
  **Problem:** Setup failure loses ownership of an acquired session; pending startup/capability discovery can outlive destroy or overlap another entry.
  **Impact:** A partial failure can leave the headset session active or mutate disposed UI.
  **Recommended solution:** Add explicit starting/destroyed state and a session generation token; end acquired sessions on failure and ignore late completions after destroy.
  **Sierra-design consideration:** Lifecycle recovery must preserve the current puzzle state and restore desktop controls, not restart the adventure.
  **Regression considerations:** Preserve first-person projection, selected action, player visibility and desktop canvas restoration.
  **Acceptance criteria:** Failures at requestSession, setSession and requestReferenceSpace clean up; double entry makes one request; destroying during discovery/startup leaves no button or session.
  **Validation:** Deferred-promise/failure-injection tests plus existing desktop restoration tests; physical sign-off remains separate.
  **Estimated effort:** Medium
  **Game-design value:** High
  **Technical debt reduction:** High

- [x] **R10: Make the guard defeat animation save-safe across fresh page loads**

  **Resolution (v1.0.113):** Content stores bounded elapsed animation time instead of a session clock. Fresh-page round trips at zero and hour-old clocks finish after exactly the remaining duration; timestamp-only legacy saves settle on entry without score changes. Regression tests are in [tests/release.spec.js](tests/release.spec.js).

  **Priority:** Medium
  **Category:** Save/Restore
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Late-game animation persistence
  **Affected files:** [js/rooms/endgame.js](js/rooms/endgame.js#L651), [js/engine.js](js/engine.js#L4399), [tests/game.spec.js](tests/game.spec.js)
  **Evidence:** CONFIRMED source-clock mismatch and isolated onUpdate execution at animTimer=8000: start=0 and start=3600000 do not finish; start=100 does. Existing stale-clock console eligibility tests pass in both browser projects.
  **Problem:** guard_shoot_start persists an absolute clock while animTimer does not persist; zero also fails its truthiness gate. Saving this in-room animation is allowed.
  **Impact:** Fresh-page restore can delay animation, guard responses and useful hints by the previous session's age. Console/drive require guard_defeated, not guard_anim_done: this is not a demonstrated completion softlock.
  **Recommended solution:** Persist remaining duration/elapsed progress or settle the animation on load with legacy migration; do not persist the entire rendering clock as a content workaround.
  **Sierra-design consideration:** Preserve the authored comic defeat, not the accidental extended wait.
  **Regression considerations:** Keep immediate console eligibility after guard_defeated, single scoring and valid death/restore behavior.
  **Acceptance criteria:** Save mid-defeat after a simulated hour and reload a fresh page: animation and hints settle within the remaining 7.5 seconds; zero-clock starts also finish.
  **Validation:** Genuine fresh-page round trips at zero/nonzero clocks, guard hints, then victory. The isolated probe is diagnosis, not this acceptance test.
  **Estimated effort:** Medium
  **Game-design value:** High
  **Technical debt reduction:** High

- [x] **R11: Resolve the three existing visual release failures through art review**

  Priority: High
  Category: Testing
  Area: Local release gate
  Affected files: [tests/visual.spec.js](tests/visual.spec.js), [tests/visual.spec.js-snapshots/](tests/visual.spec.js-snapshots/)
  Problem: Full gate failed engine-room-resolved (577 pixels), victory-overlay (1086), and classic-parser-window (8724). These match the previously recorded failure cases; this pass did not change their baselines.
  Impact: The documented release command is red and cannot distinguish future art regressions reliably until reconciled.
  Recommended solution: Inspect expected/actual/diff images, establish the intended render, and fix deterministic setup or approve only intentional baseline changes. This is separate from the existing CI-platform baseline item.
  Acceptance criteria: All local visual cases pass after reviewed changes, with no raised pixel threshold or blanket snapshot acceptance.
  Resolution (Sierra review, 2026-09-06): Inspected all three expected/actual pairs. Old captures retain CRT treatment absent from current defaults; the engine-room image also has the older Korvak sprite. Updated only those three changed snapshots. Full visual comparison: 6 passed, 6 project-specific skips. Final full gate: 133 passed, 11 skipped. Threshold unchanged.
  Estimated effort: Small
  Business value: High
  Technical debt reduction: High

- [x] **R12: Define a bounded, versioned save schema and reset mutable metadata**

  **Resolution (v1.0.113):** Bounded atomic validation, content-owned counter types, inventory deduplication, registered metadata defaults, stable dialogue IDs and legacy-index migration retain version-1 compatibility. Malformed saves, omitted labels and reordered options have regression coverage in [tests/release.spec.js](tests/release.spec.js); existing prototype and route tests are retained.

  **Priority:** Medium
  **Category:** Save/Restore
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Persistence boundary
  **Affected files:** [js/engine.js](js/engine.js#L4447), [js/content.js](js/content.js), [tests/game.spec.js](tests/game.spec.js)
  **Evidence:** CONFIRMED source: loadGame filters known inventory IDs without deduplication, copies arbitrary nested flag values and restores only supplied item metadata. Existing review identifies positional dialogue-history keys.
  **Problem:** Mutable text can leak between saves; weak field bounds admit inconsistent state; reordering dialogue can reinterpret recorded choices.
  **Impact:** Malformed/legacy saves can display misleading inventory or restore inconsistent puzzle state.
  **Recommended solution:** Validate types/bounds before mutation, deduplicate inventory, reset metadata from registered defaults and migrate stable dialogue option IDs.
  **Sierra-design consideration:** Keep manual slots and legacy compatibility; stricter validation must not reject legitimate alternate solutions.
  **Regression considerations:** Preserve own-property/prototype protections, facing restoration and per-run dialogue history.
  **Acceptance criteria:** Wrong-type counters and oversized payloads fail without state changes; legacy saves restore default labels; reordered options retain identity; malicious keys cannot modify prototypes.
  **Validation:** Malformed-save fixtures and fresh-page round trips for primary/recovery routes and older schemas.
  **Estimated effort:** Medium
  **Game-design value:** High
  **Technical debt reduction:** High

- [x] **R13: Unify touch activation and native-control keyboard ownership**

  **Resolution (v1.0.113):** Touch delegates to shared activation; native inputs/buttons and modifier chords own their events; dialog movement no longer leaks into walking. Actual focused-control, coordinate, touch and existing XR interaction regressions cover the change, including keyboard-only victory without injected rewards.

  **Priority:** Medium
  **Category:** Interaction
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Cross-input consistency
  **Affected files:** [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  **Evidence:** CONFIRMED source structure retained from the production review: touch duplicates activation precedence; global key routing records dialog arrows as movement keys. Full focused-control consequences still require negative interaction tests.
  **Problem:** Native controls, dialog navigation and canvas commands do not consistently own their input exclusively.
  **Impact:** Focused controls may trigger gameplay; duplicated activation paths can drift.
  **Recommended solution:** Route touch through handleCanvasActivate and define one keyboard ownership policy for modal, editable element, dialog and gameplay; consume dialog movement keys.
  **Sierra-design consideration:** Preserve parser recall, classic text pacing and Enhanced click chaining.
  **Regression considerations:** A reveal click must not also dismiss/act; modal shortcuts and focus restoration must stay correct.
  **Acceptance criteria:** Mouse/touch/XR activate identical options; native parser typing does not edit the canvas buffer; Enter activates exactly the focused choice; dialog arrows never move the player.
  **Validation:** Actual focused DOM controls and pointer/touch/keyboard events, followed by both complete routes.
  **Estimated effort:** Medium
  **Game-design value:** High
  **Technical debt reduction:** High

- [ ] **R14: Validate complete assistive-technology and reduced-motion journeys**

  **Implementation update (v1.0.114):** Keyboard-focused conversation options now form a visible responsive panel; narration has one live channel and suppresses duplicate writes from text-window creation. Reduced motion suppresses screen shake and CSS control transitions. Actual keyboard, mutation-count, viewport and live-preference tests pass; NVDA/VoiceOver listening, zoom and comprehensive flash/motion review remain required.

  **Priority:** Medium
  **Category:** Accessibility
  **Confidence:** High
  **Player impact:** High
  **Area:** Canvas accessibility
  **Affected files:** [index.html](index.html), [js/engine.js](js/engine.js), [tests/accessibility.spec.js](tests/accessibility.spec.js)
  **Evidence:** CONFIRMED coverage gap: axe checks DOM serious/critical violations, not a full nonvisual journey. The reviewed mobile cantina snapshot has tiny canvas status text; prior source review identifies hidden dialog buttons and dual narration regions.
  **Problem:** Existing mirrors and scans do not establish screen-reader playability, visible focus or sufficient reduced-motion coverage.
  **Impact:** Missed status and duplicate announcements are plausible consequences requiring assistive-technology verification, not observed user-study results.
  **Recommended solution:** Run keyboard/screen-reader, zoom, landscape and flash/shake journeys; fix demonstrated gaps and expose focus-visible dialog choices.
  **Sierra-design consideration:** Provide equivalent access without deleting retro visuals, parser challenge or narrative pacing.
  **Regression considerations:** Preserve score-neutral hints, readable captions, modal focus and text-speed preferences.
  **Acceptance criteria:** Record NVDA/VoiceOver or equivalent start/dialog/save/death flows without canvas vision; no duplicate narration; visible focus; motion preferences cover gameplay effects too.
  **Validation:** Human assistive-technology and device checks with recorded results, supported by automated regressions for each confirmed defect.
  **Estimated effort:** Medium
  **Game-design value:** High
  **Technical debt reduction:** Medium

- [ ] **R15: Establish device performance budgets before optimizing optional VR and audio**

  **Implementation update (v1.0.113):** Suspended AudioContexts no longer schedule ambient work; suspended/running/muted transitions have a regression test. No measured frame-rate, transfer or battery improvement is claimed; device profiling stays open.

  **Priority:** Medium
  **Category:** Performance
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Startup, rendering and background audio
  **Affected files:** [index.html](index.html#L536), [js/vr.js](js/vr.js), [js/sound.js](js/sound.js#L433), [js/art.js](js/art.js), [serviceworker.js](serviceworker.js)
  **Evidence:** CONFIRMED eager VR loading/precache and canvas construction; ambient interval checks muted/context/bus but not suspended state. Prior review counted 750950 Three.js source bytes, not compressed transfer size. No frame-time or battery regression was measured.
  **Problem:** Optional rendering and suspended-audio work lack measured device budgets.
  **Impact:** Startup/allocation/battery costs are possible, with magnitude unverified.
  **Recommended solution:** First measure cold transfer/parse and p50/p95 frames; then evaluate lazy VR, explicit optional offline caching, static-art caching and paused ambient scheduling against those results.
  **Sierra-design consideration:** Preserve room atmosphere and responsive animation; do not remove effects merely because they are procedural.
  **Regression considerations:** Retain offline behavior, audio recovery, cue captions and reviewed art.
  **Acceptance criteria:** Record before/after device/browser profiles; demonstrate a measured benefit for each optimization without artwork or offline regressions.
  **Validation:** Representative mobile/headset profiling and suspended/resumed AudioContext tests; no FPS claims without measurement.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** Medium

- [ ] **R16: Publish an explicit static artifact and verify deployed headers**

  **Implementation update (v1.0.113):** [tools/package_release.js](tools/package_release.js) packages 26 runtime/license files plus a manifest; CI uploads the artifact. [tests/distribution.spec.js](tests/distribution.spec.js) verifies absent development files, local response headers, cached startup after server shutdown, and missing-base/initial-push version behavior. Hosted HTTPS/subpath/two-version verification remains open.

  **Priority:** Medium
  **Category:** Architecture
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Deployment and release automation
  **Affected files:** [README.md](README.md), [.github/workflows/quality.yml](.github/workflows/quality.yml), [_headers](_headers), [tools/check_sw_version.js](tools/check_sw_version.js)
  **Evidence:** CONFIRMED README instructs publishing the repository root. Prior production review identifies fail-open missing-base validation and absent deployed-host smoke evidence; no exposed secrets or actual host failure demonstrated.
  **Problem:** Runtime and development artifacts lack an explicit publishing boundary; local checks do not establish deployed headers or atomic updates.
  **Impact:** Unnecessary files may be published and mixed/stale releases may escape validation.
  **Recommended solution:** Create an allowlisted copy-only release directory; fail CI for missing expected base refs with explicit first-push handling; smoke-test HTTPS headers, subpaths, offline startup and two-version updates.
  **Sierra-design consideration:** Keep static deployment and local play; no backend or bundler is required.
  **Regression considerations:** Preserve asset licenses, service-worker scope, saved progress on the same origin and optional VR permissions.
  **Acceptance criteria:** Only approved runtime/license assets are deployed; ASSETS all exist; dev files are unavailable; stale/missing versions fail CI; host-header/update results are recorded.
  **Validation:** Artifact allowlist test and smoke checks against a designated test deployment before production release.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** High

- [x] **R17: Detect silent procedural drawing failures**

  **Resolution (v1.0.113):** Test-only Canvas setter/geometry guards sweep all rooms and selected guard, rescue and ending phases with contextual diagnostics. Invalid-color and NaN negative controls are detected. This is representative coverage, not exhaustive sampling of every frame or object state; existing visual comparisons remain unchanged.

  **Priority:** Medium
  **Category:** Testing
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Procedural Canvas integrity
  **Affected files:** [tests/architecture.spec.js](tests/architecture.spec.js), [tests/visual.spec.js](tests/visual.spec.js), [js/art.js](js/art.js)
  **Evidence:** CONFIRMED coverage gap: room sweep detects exceptions and visuals compare expected images; neither rejects all invalid canvas colors or non-finite coordinates at the drawing boundary.
  **Problem:** Canvas can silently keep a previous color or omit malformed geometry, which a new baseline could accept.
  **Impact:** A missing/miscolored puzzle object can ship without a JavaScript exception; this entry does not assert a newly observed broken prop.
  **Recommended solution:** Instrument canvas setters/numeric arguments in tests and sweep representative room states and cinematic times with reproducible seeds.
  **Sierra-design consideration:** Guard intentional hard-edged procedural art without changing palette or rendering style.
  **Regression considerations:** Allow valid offscreen/clipped geometry and normal transforms; keep instrumentation out of production.
  **Acceptance criteria:** Injected invalid color/NaN fails with room/helper context; valid room and cutscene sweeps pass.
  **Validation:** Positive scene sweep and explicit negative controls, alongside unchanged visual comparisons.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** High

- [ ] **R18: Offer portable save backup and guarded deletion**

  **Implementation update (v1.0.114):** Slot deletion now requires an inline Delete/Keep confirmation, with Keep initially focused; cancel preserves data. Empty Load buttons are disabled and modal focus survives refresh/deletion. Cross-browser tests exercise cancellation, confirmed removal and Tab wrapping. Export/import remains unimplemented, so this combined item stays open.

  **Priority:** Low
  **Category:** Save/Restore
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Player progress safety
  **Affected files:** [js/engine.js](js/engine.js#L4529), [index.html](index.html), [README.md](README.md)
  **Evidence:** CONFIRMED localStorage-only persistence and direct slot deletion without confirmation/undo; origin restrictions are documented.
  **Problem:** Players cannot back up or transfer progress through the game UI, and a mistaken deletion is immediate.
  **Impact:** Browser cleanup, origin changes or accidental deletion can lose progress permanently.
  **Recommended solution:** Add export/import through R12's bounded schema and confirmation or undo for deletion; do not add cloud accounts.
  **Sierra-design consideration:** Recommended progress protection preserves manual saving; autosave/checkpoints would be a separate optional design change.
  **Regression considerations:** Import must not bypass schema validation or overwrite a slot without explicit intent.
  **Acceptance criteria:** Export imports on a clean origin; incompatible files fail without mutation; accidental deletion is recoverable or confirmed.
  **Validation:** Export/import round trip, malformed-file rejection and actual slot deletion/cancellation interactions.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** Low

- [x] **R19: Align desert hints with reachable inventory outcomes**

  Priority: Low
  Category: UX
  Area: Adaptive hints
  Affected files: [js/rooms/kerona.js](js/rooms/kerona.js#L10), [tests/game.spec.js](tests/game.spec.js)
  Problem: The desert hint recommends searching for a medkit whenever none is carried, but the wreck medkit is unavailable after healing Korvak. After the crystal is sold, inventory absence can also suggest returning for a depleted crystal.
  Impact: Successful players can receive impossible or obsolete next-step guidance.
  Recommended solution: Base hints on progression flags and reachable next actions, not only current possession; prioritize immediate exposure risk.
  Acceptance criteria: Test pre/post healing, collected/sold crystal and emergency-water states; every hint recommends a currently possible useful action.
  Resolution (Sierra review, 2026-09-06): Survival water takes priority; medkit advice requires an available wreck pickup; got_crystal distinguishes uncollected from sold. Six-state hint regression and unchanged exposure-death tests pass on both projects. Evidence: CONFIRMED. Confidence: High. Player impact: Medium. Sierra consideration: preserve danger and optional scoring while making requested hints truthful. Regression: keep hints score-neutral and inventory unchanged.
  Estimated effort: Small
  Business value: Medium
  Technical debt reduction: Low

### Existing Items Retained Without Duplication

- AST-based content validation: still open; R05 fixes a concrete bug but does not replace regex parsing.
- Firefox/WebKit functional projects: still open; only Chromium and Pixel 5 emulation were executed.
- Timing-sensitive tests: still open; new deterministic tests do not remove historical sleeps.
- Module size limits: merged the engine extraction and enforceable-budget recommendation into the existing item.
- CI visual coverage: still open; R11 addresses local failures, not Linux baseline availability.
- Physical headset release validation: still High; R09 does not substitute for device comfort testing.

### Verification Record

- Final `npm run check:ci`: 117 passed, 5 skipped; static gate passed.
- Both scored walkthroughs: 378/378, victory reached without score/flag fabrication.
- Earlier full `npm run check`: 112 passed, 11 skipped, 3 visual failures listed in R11.
- Added regressions reproduced defects before repair where applicable; focused post-fix runs passed.
- `npm audit --json`: zero reported advisories across the installed/locked dependency graph.
- Desktop and 390px Enhanced presentation inspected; narrow viewport had no horizontal overflow.
- No hardware headset, Firefox/WebKit, deployed host, or Chrome DevTools performance trace verified in this environment.

---

## Sierra Adventure Review - 2026-09-06

This review separates intentional Sierra difficulty from implementation defects.
CONFIRMED means directly demonstrated; LIKELY requires further runtime validation;
SPECULATIVE ideas are not automatically backlog work.

- [x] **S01: Preserve the previous command when the player types AGAIN**

  **Priority:** High
  **Category:** Parser
  **Confidence:** High
  **Player impact:** High
  **Area:** Classic and touch parser repetition
  **Affected files:** [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  **Evidence:** CONFIRMED: keyboard LOOK SHELVES then AGAIN raises Maximum call stack size exceeded in Playwright.
  **Problem:** Submission overwrites lastCommand with AGAIN before the repeat branch recursively executes lastCommand.
  **Impact:** A normal adventure-parser command causes an uncaught runtime error instead of replaying the previous action.
  **Recommended solution:** Preserve history on repeat submission in both input paths, guard self-replay, and respond usefully when no command exists.
  **Sierra-design consideration:** Retains AGAIN and F3; this is accidental parser friction, not puzzle difficulty.
  **Regression considerations:** Ordinary commands still update history; repeated AGAIN must remain safe; F3 still recalls the actual command.
  **Acceptance criteria:** Keyboard and touch repeats match the preceding response without page errors; empty history does not recurse.
  **Validation:** Real-keyboard regression, touch form submission and empty-history check.
  **Resolution:** Preserved lastCommand on both AGAIN submission paths and guarded self-replay. Keyboard/touch/empty-history tests pass on desktop and mobile in the full gate.
  **Estimated effort:** Small
  **Game-design value:** High
  **Technical debt reduction:** Medium

- [x] **S02: Recover missing alternate-route supplies after an armed flagship arrival**

  **Priority:** Critical
  **Category:** Progression
  **Confidence:** High
  **Player impact:** High
  **Area:** Kerona to flagship point of no return
  **Affected files:** [js/rooms/endgame.js](js/rooms/endgame.js), [tests/full-game.spec.js](tests/full-game.spec.js)
  **Evidence:** CONFIRMED by a new-game walkthrough: leave without cartridge/kit, obtain emergency water, buy weapon and nav chip, skip freighter, board, use console, try airlock. Return to outpost is refused.
  **Problem:** The alternate console route requires Kerona items but the airlock only permits unarmed retreat.
  **Impact:** A living, saveable run becomes impossible to complete despite the explicit promise of a cartridge-free workaround.
  **Recommended solution:** Permit retreat when neither the cartridge nor all recoverable alternative prerequisites are available; preserve progression and one-time launch scoring.
  **Sierra-design consideration:** Unintentional dead end, not a warned classic challenge. Retain the harder workaround and optional rescue requirements rather than bypassing the field.
  **Regression considerations:** Armed, equipped players still must recover the drive; unarmed retreat and maximum score remain valid; relaunch does not score twice.
  **Acceptance criteria:** The failing new-game route returns to Kerona, collects missing supplies, rescues prisoners, bypasses the console and wins without injected progression flags.
  **Validation:** Complete alternative and maximum-score walkthroughs on desktop and mobile.
  **Resolution:** Supply-dependent airlock retreat implemented. New-game recovery route wins on both projects without injected progression; eight-case prerequisite matrix preserves equipped endgame restrictions and relaunch scoring.
  **Estimated effort:** Small
  **Game-design value:** High
  **Technical debt reduction:** High

- [x] **S03: Make conditional narration describe the actual puzzle state**

  **Resolution (v1.0.113):** Water-source, freighter supplies/manifest, solved brig and alternative-console copy now reflects actual flags. The wreck's medkit response also retains the emergency-water clue. Conditional-response fixtures and both solution routes cover these changes without new rewards or prerequisites.

  **Priority:** Low
  **Category:** Narrative
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Recovery, freighter exploration, brig and console feedback
  **Affected files:** [js/rooms/kerona.js](js/rooms/kerona.js), [js/rooms/endgame.js](js/rooms/endgame.js)
  **Evidence:** CONFIRMED in authored handlers: Rock Formation credits kit tablets even after crash-ration recovery; repeat Hull Breach claims nothing remains before Pipz gives items; Console LOOK after the improvised solution claims a cartridge is plugged in. Cell Control Panel LOOK also hardcodes red/locked text, but normal rescue returns to the flagship and blocks revisits: that clause is latent solved-state copy inconsistency, not demonstrated reachable post-rescue misdirection.
  **Problem:** Static response text contradicts supported alternate and completed states.
  **Impact:** Players doubt successful actions or stop searching before receiving essential supplies.
  **Recommended solution:** Branch these responses on used_kit/inventory, pipz_gave_items/got_manifest, field_bypassed_without_cartridge and brig_cells_open. Keep useful clues without declaring unearned completion.
  **Sierra-design consideration:** Retain the narrator's jokes; jokes should not falsify critical world state.
  **Regression considerations:** Do not add scores, items or prerequisites; keep original cartridge-route copy where true.
  **Acceptance criteria:** Table-driven response checks cover first/repeat visits, both water sources, both field solutions and closed/open cells.
  **Validation:** State fixtures plus the two complete walkthroughs.
  **Estimated effort:** Small
  **Game-design value:** Medium
  **Technical debt reduction:** Low

- [x] **S04: Separate collecting the puddle from deliberately drinking it**

  **Resolution (v1.0.113):** Shared GET/touch semantics are safe across both overlapping targets. A generic per-hotspot original-parser-verb hook preserves explicit DRINK as fatal; deliberate drinking USE remains fatal. Real pointer-boundary and parser-intent tests verify GET, touch, drinking and restart.

  **Priority:** Medium
  **Category:** Puzzle
  **Confidence:** High
  **Player impact:** Medium
  **Area:** Opening-room overlapping hotspots and verb semantics
  **Affected files:** [js/rooms/ship.js](js/rooms/ship.js#L700), [js/engine.js](js/engine.js), [tests/game.spec.js](tests/game.spec.js)
  **Evidence:** CONFIRMED in hotspot rectangles/handlers and isolated execution: Purple Puddle GET returns dead=false, Drink Puddle GET returns dead=true. Drink Puddle overlaps the bottom of Purple Puddle and wins last-to-first selection. The parser collapses drink and touch into use. Coordinate/intent regressions remain required before implementation.
  **Problem:** A small positional difference can turn collecting into fatal ingestion without that intent.
  **Impact:** An early death may teach distrust of the interface instead of respect for an obvious hazard.
  **Recommended solution:** Keep deliberate drinking fatal; make GET consistent across the overlap and distinguish intentional ingestion from generic touch/use where needed. Add pointer-boundary and parser-intent tests before changing dispatch.
  **Sierra-design consideration:** This is a verb-contract issue, not a request to remove joke deaths, warning labels, restart or manual saves.
  **Regression considerations:** Explicit DRINK and deliberate drinking interaction must retain their authored death; LOOK must not kill or award twice.
  **Acceptance criteria:** GET across both puddle regions has consistent non-ingestion semantics; intentional drinking remains fatal and restart/restore works.
  **Validation:** Enhanced coordinate clicks and Classic commands, followed by death recovery.
  **Estimated effort:** Medium
  **Game-design value:** Medium
  **Technical debt reduction:** Medium

### Sierra Review Reconciliation

- Four new findings: S01 High and S02 Critical resolved; S03 Low and S04 Medium open.
- Existing R11 and R19 resolved without duplicate findings. R10 corrected from High progression blocker to Medium animation/hint persistence defect.
- Final open inventory: 17 (0 Critical, 2 High, 13 Medium, 2 Low). High items are R09 WebXR lifecycle and physical-headset release validation.
- Full `npm run check`: 133 passed, 11 skipped; static and cache-version checks passed, VERSION v1.0.112.
- Max-score and cartridge-free recovery walkthroughs pass on Chromium desktop and Pixel 5 emulation. Handler-level walkthroughs are not exhaustive real-pointer/parser journeys.
- See [Sierra adventure report](reviews/2026-09-06-sierra-adventure-review.md) and [game model](reviews/2026-09-06-game-model.md) for independent game/software assessments, evidence boundaries and priorities.

