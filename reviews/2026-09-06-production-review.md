# Principal Production Review - 2026-09-06

> Follow-up: the [Sierra adventure review](2026-09-06-sierra-adventure-review.md) supersedes release status below. Its final full gate passed (133 passed, 11 skipped), R11/R19 were resolved, and the guard-clock claim was corrected: it delays animation/hints, not console eligibility. The original results below remain as the earlier review record.

## Executive Summary

Star Sweeper is a complete, single-player browser adventure, not a service or SaaS product. Its core puzzle chain reaches victory at the declared 378-point maximum on both tested viewport projects. The code has meaningful browser tests, static validation, offline support and an appropriately small deployment model. It also has accumulated lifecycle defects and maintenance debt despite several previous reviews marking related areas resolved.

This pass made eight targeted improvements, added executable regressions, preserved the user's pre-existing changes, and recorded eleven new follow-ups. The final functional/static gate passes: **117 passed, 5 skipped**. The earlier full release gate remains **not green**: three visual cases fail. No baseline was regenerated or tolerance raised. Release should wait for visual reconciliation and the two remaining High code findings; the optional VR feature also requires the existing physical-headset sign-off.

This is an evidence-based review of important authored modules and their controlling paths, not a proof of absence of defects. It does not claim every rendering statement or vendored Three.js implementation was audited. The request to continue until no meaningful improvements remain cannot be certified: hardware checks, product decisions and staged architecture work remain.

## Project Understanding

| Dimension | Assessment |
|---|---|
| Type/domain | Retro narrative puzzle game; local single-player entertainment |
| Users | Desktop parser enthusiasts, point-and-click players, touch users, optional WebXR headset users |
| Languages | JavaScript, HTML/CSS, JSON; procedural Canvas 2D art and Web Audio |
| Framework/runtime | Browser APIs and vendored Three.js 0.185.1; Node development tools, no runtime install or build step |
| Architecture | Ordered scripts, queued room registration, reusable GameEngine, shared content transactions and art, per-act room groups |
| Deployment | Static HTTPS hosting; service worker/manifest for offline installation; localStorage for five save slots |
| Main workflow | Select interface, follow intro, explore and collect items, converse/trade, escape and recover drive, save/restore/restart |
| Maturity | Feature-complete small game with strong happy-path testing; not yet a consistently green production release process |
| Assumptions | Single active game instance; no multiplayer, accounts, backend, payments or sensitive business records; content is trusted, saves are not |

Files inspected include [index.html](../index.html), [js/engine.js](../js/engine.js), [js/content.js](../js/content.js), [js/game.js](../js/game.js), [js/registry.js](../js/registry.js), [js/art.js](../js/art.js), [js/palette.js](../js/palette.js), [js/sound.js](../js/sound.js), [js/vr.js](../js/vr.js), all four room modules' relevant progression/lifecycle paths, worker registration/cache logic, manifest/headers, validation/server scripts, all five test files, CI, package metadata, README and previous backlog. Vendor internals were treated as an external dependency.

## Biggest Strengths

- The real scored walkthrough exercises authored puzzle actions without assigning score or progression flags. Both runs reach 378/378.
- Shared economy/healing rules reduce divergence between parser, hotspot and conversation routes.
- Own-property checks at key save boundaries and textContent-based DOM rendering reduce prototype and HTML injection risk.
- The no-build static deployment is appropriate for this bounded product. A framework rewrite or backend would increase operating cost without a demonstrated player benefit.
- Room registration, service-worker assets, lint and architecture tests give an existing safety net for incremental extraction.
- Offline reload, stalled navigation, storage failure, touch mode, accessibility mirrors and WebGL rendering already have test coverage.

## Critical Issues

No new Critical issue was demonstrated. This is not security certification. The highest remaining risks are High: VR partial startup cleanup, the saved guard animation clock, current visual gate failures and physical headset validation. See R09-R11 and the existing headset item in [BACKLOG.md](../BACKLOG.md).

## High Priority Improvements

1. **R10, guard animation persistence:** [endgame.js](../js/rooms/endgame.js#L651) compares a saved absolute guard_shoot_start against an unsaved animTimer. A fresh load can wait the age of the original session before progression resumes. Persist relative progress or settle the animation on load, with a legacy migration and fresh-page regression.
2. **R09, WebXR lifecycle:** [vr.js](../js/vr.js#L197) can acquire a session and then lose its reference when renderer/reference-space setup fails, without ending it. Startup has no in-flight guard and capability discovery can finish after destroy. Introduce cancellation-safe lifecycle state and injected-failure tests.
3. **R11, visual release failures:** the full gate reported 577 differing pixels for engine-room-resolved, 1086 for victory-overlay and 8724 for classic-parser-window. These match prior recorded failures, but provenance was not independently re-tested on a clean historical checkout during this pass. Review actual/expected/diff images before accepting any baseline change.
4. **Existing headset sign-off:** browser mocks cannot prove stereo comfort, physical controller mapping, room-scale behavior or sustained frame time.

Already fixed High defects: transient scripted saves (R01) and conversation history leaking between runs (R02).

## Medium Priority Improvements

- R12: bounded save schema, default item metadata restoration, stable persisted dialog IDs and explicit migrations.
- R13: shared touch activation and consistent native-input/dialog keyboard ownership.
- R14: full screen-reader, zoom, visible-focus and reduced-motion journey validation beyond axe severity filtering.
- R15: profile optional VR startup, render work and suspended audio scheduling before optimizing.
- R16: allowlisted release artifact, strict expected-base cache guard and real deployed update/header smoke tests.
- R17: guard against silent invalid canvas colors and non-finite drawing geometry.
- Existing: AST content validation, Firefox/WebKit CI, deterministic test waits, module extraction/size budgets and CI visual coverage.

## Low Priority Improvements

- R18: portable save export/import and deletion confirmation or undo, without introducing cloud accounts.
- R19: progression-aware desert hints; the current hint can recommend an unavailable medkit after healing Korvak or a depleted crystal after sale.
- R08 documentation drift was corrected in this pass rather than left as an open task.

## Implemented Changes

| Item | Before | After | Evidence |
|---|---|---|---|
| R01 | Scripted states could overwrite valid saves | One eligibility helper rejects cutscene, sequence and conversation states | Regression reproduced overwrite/modal opening; post-fix desktop/mobile tests pass |
| R02 | Chosen dialog options were process-local state | dialogChoices saved, registered keys restored, restart/legacy reset | Restart, early/late slot and legacy lifecycle regression |
| R03 | Fixed pixels per animation frame | Both player movement paths multiply by dt relative to 60 Hz | 30/60/120 Hz equal-time test and real doorway tests |
| R04 | HTTP 5xx bypassed cache; cache promises were untracked | 5xx fallback and event.waitUntil for writes | Deterministic worker tests plus browser offline/stall tests |
| R05 | Score validator read undefined metadata | Correct nested metadata and finite/nonnegative check | Subprocess mutation to maxScore 1000000 must fail |
| R06 | Modal key handling fell through | Modal owns Escape/Tab/native activation and returns | Background narration/dialog isolation and focus tests |
| R07 | Infinity passed typeof-number validation | Number.isFinite rejects it before world mutation | JSON 1e400 added to corrupt-save matrix |
| R08 | Stale room ownership/size/save documentation | README matches module ownership and current save behavior | Path/content review and whitespace check |

The movement change retains the authored 60 Hz speed rather than introducing a physics engine. The save extension does not invalidate old slots; older files start without recorded conversation history. Blocking saves during unfinished scripts is deliberately simpler than serializing executable closures. The cache change retains network-first navigation and the existing three-second timeout.

## Engineering Principles

| Principle | What works | Weakness and next action |
|---|---|---|
| Correct | Maximum-score and alternate-route checks | Lifecycle coverage missed histories/clocks; R02 fixed, R10/R12 remain |
| Reliable | Offline/storage recovery paths | VR partial startup and visual gate; R09/R11 |
| Maintainable | Content separated from engine | Oversized engine/room groups; existing extraction item |
| Readable | Named public APIs and module headings | Dense art and duplicate input branches; extraction and R13 |
| Simple | Static assets, no backend | Keep copy-only deployment and avoid framework rewrite; R16 |
| Modular | Queue registration and shared rules | Per-act grouping remains large; ratcheting size gate |
| Reusable | Configurable engine and centralized activation | Mutable registries/persistence need clearer ownership; R12/R13 |
| Secure | CSP, textContent, own-property checks | Save bounds and artifact scope; R12/R16 |
| Performant | No full-frame readback in normal 2D path | Optional runtime eager load and unmeasured sustained cost; R15 |
| Scalable | Static CDN delivery, no server session state | Content/team scale is the constraint, not request throughput; extraction/R16 |
| Observable | Console diagnostics and Playwright traces | No reproducible device performance baseline; R15, avoid adding unsolicited telemetry |
| Testable | Playwright and VM/subprocess seams | Regex contract and sleeps; existing AST/determinism items |
| Accessible | DOM narration/options and focus trap | Complete assistive workflow not proven; R13/R14 |
| Consistent | Shared progression transactions | Touch precedence and persisted metadata drift; R12/R13 |
| Robust | Sanitized coordinates and inventory IDs | Unbounded nested flags/partial async state; R09/R12 |
| Well documented | Controls, commands and release checklist | R08 corrected stale ownership; R11/R16 make release instructions dependable |
| Easy to extend | Room factories and game definition | Manual registration and large files; existing AST/size work |
| Easy to debug | Retained browser traces | Deterministic draw-integrity failures missing; R17 |
| Easy to deploy | No compilation required | Root publication is too broad; R16 |
| Easy to operate | No backend/database/on-call service | Verify update and header behavior on actual host; R16 |

## Refactor Opportunities

Keep the architecture, tighten the boundaries. Extract persistence and dialog/input responsibilities behind the existing GameEngine methods, then split one room per module and art by shared subject. Update page/cache/validator registrations together. Use behavior tests and reviewed screenshots to demonstrate pure moves.

Measured nonblank line counts were approximately 4544 for the engine, 2587 for Kerona, 1922 for ship rooms, 1904 for shared art and 1620 for endgame. These already exceed the intended 1500-line threshold. A ratcheting budget can stop growth before all legacy files are split. Do not enforce a new absolute limit that makes every unrelated contribution fail immediately.

For the validator, use a parser such as Acorn with literal-reference checks and explicit diagnostics for dynamic references; do not pretend an AST alone can prove arbitrary JavaScript behavior. Retain the runtime registration tests and scored walkthrough.

## Cleanup Opportunities

Merge duplicate touch dispatch into the shared activation API (R13), remove obsolete documentation as modules move (R08/extraction), and publish only runtime assets rather than screenshots/tooling (R16). No blanket deletion of apparently unused globals is recommended: shared procedural helpers are consumed across ordered script files. No dependency upgrade is justified solely by age without compatibility evidence.

## Performance Optimizations

| Opportunity | Evidence and expected benefit | Effort/tradeoff |
|---|---|---|
| Lazy optional VR | Three.js files total 750950 uncompressed source bytes; unconditional module script parses them even on non-XR clients | Medium; separate capability loader and explicit offline VR policy; network savings depend on cache/compression |
| Defer VR canvases | VRSystem creates six canvases before async capability result | Small within R15; defer allocations until supported/entry without delaying user-gesture session request |
| Static perspective surfaces | drawPerspectiveSurface resets scratch dimensions and repaints on each call | Medium; cache only proven-static content, invalidate on puzzle state; measure call cost first |
| Suspended ambient audio | Interval checks mute/context existence but not running state | Small within R15; avoid scheduling accumulation, preserve resume behavior |
| Frame-rate consistency | Equal-time movement varied 2x between 30/60 Hz | Implemented R03; gameplay correctness improvement, not a claimed FPS gain |

Core Web Vitals, cold network load, memory growth and sustained mobile/headset FPS were **not measured**. No Chrome DevTools trace tool was available. Configure chrome-devtools-mcp for the next trace-based pass; do not infer production performance from local loopback load times. Disk/network impact of deployment should be measured against the allowlisted artifact, not the entire development checkout.

## Security Improvements

Threat model: static same-origin code with untrusted local save strings, browser permission failures and deployment supply-chain/configuration risks. Authentication, authorization roles, CSRF, SQL injection, database encryption and server tenancy are not applicable to the current product. No need to invent those systems.

The dependency audit returned zero reported advisories for the current locked graph. This does not prove vendored code or future versions are vulnerability-free. Keep the pinned vendor version/license and lockfile consistent. No credentials were needed or printed, and no exposed secret was demonstrated.

R07 closes numeric-overflow acceptance. R12 should bound and normalize save structures before mutations. R16 should limit public artifact contents, fail expected release-base errors and verify actual response CSP/framing/MIME/referrer headers. The supplied meta CSP cannot provide frame-ancestors, and some static hosts ignore the header file; documentation acknowledges that limitation.

## Reliability and Recovery

R04 improves installed-game availability on server failures; cache quota rejection remains best-effort so it cannot turn a usable online response into a failure. R01 prevents writing non-restorable closures but does not cover the separate guard-clock problem R10. R02 isolates conversation history, while R12 covers broader schema/migration correctness.

Keep optional VR failure from compromising desktop play (R09). Validate upgrade behavior with two real builds, not only a synthetic banner test (R16). Prefer local diagnostics and optional exported state for debugging over collecting player telemetry by default. Cloud health checks and distributed tracing would be disproportionate for this static application.

## UX Improvements

Preserve Classic and Enhanced modes and the existing art direction. Desktop and 390px Enhanced presentation were inspected; the narrow viewport had no horizontal overflow. The small canvas HUD is still difficult to read at that scale, so R14 requires actual low-vision/zoom testing rather than declaring accessibility from screenshots.

R06 fixes modal keyboard ownership. R13 should complete native-control and touch consistency. R19 makes hints depend on achievable progression, and R18 protects progress without adding account friction. R14 includes visible keyboard focus for dialog choices and announcement duplication checks. Optional in-headset save UI is not required to ship desktop improvements; its current exit-to-save workflow is explicitly documented.

## Test Review

- Strong: meaningful scored gameplay integration, alternate final-console route, corrupt-save cases, real doorway input, offline behavior, WebGL pixel check and visual matrix.
- Limit: the full walkthrough invokes some engine/hotspot APIs, so it proves puzzle logic more strongly than an entirely pointer-driven journey. Retain both logic integration and targeted real-input tests.
- Missing: R09 injected async failures, R10 fresh-page animation save, R12 schema/migration matrix, R13 native control ownership, R14 manual assistive journey and R17 silent draw guards.
- Existing gaps: Firefox/WebKit, fixed sleeps, Linux/hosted visual baselines and physical headset verification.
- Gate integrity: R05 now has a deliberately invalid metadata mutation test, not only a happy-path validator run. Deterministic worker tests cover HTTP 5xx and cache lifetime without flaky timing delays.

## Documentation Improvements

R08 corrects module ownership, size targets and save restrictions/compatibility. This report and the dated backlog give each finding an acceptance criterion and effort/value estimate. R16 should make release packaging and environment requirements executable. Retain the backlog as history, but do not treat past checked boxes as proof: this review found defects in previously described coverage areas.

## Technical Debt Summary

The most expensive debt is concentrated in lifecycle ownership, oversized modules and test/release trust, not framework choice. Eight findings were resolved and eleven new actions remain. Six existing open items were retained; the engine-size recommendation was merged into the existing extraction item. No unrelated art rewrite or global reformat was performed.

## Future Risks

Over the next year, positional dialog keys and loosely typed flags will make save compatibility harder (R12), room/engine growth will slow safe changes (existing extraction item), browser-only Chromium coverage will hide platform regressions (existing browser item), and stale baselines will normalize ignoring red gates (R11). WebXR/browser changes need cancellation and physical validation (R09/headset item). Host changes can invalidate offline, origin-bound saves and headers (R16/R18).

Over three years, retain evergreen browser APIs and the static model unless product requirements genuinely demand a backend. Upgrade pinned tools/vendor runtime deliberately with lockfile, license, functional and visual checks. Add stable save migrations before substantial story changes. Scale the content team through smaller ownership units rather than adding build complexity first.

## Top 10 Highest Value Improvements

Ranked remaining work, balancing player impact, risk reduction, maintainability and delivery effort:

| Rank | Work | Business/engineering value | Priority and reason |
|---|---|---|---|
| 1 | R10 save-safe guard animation | High / High | High; protects late-game progress |
| 2 | R11 reviewed green visual gate | High / High | High; restores confidence in every release |
| 3 | R09 cancellation-safe VR lifecycle | High / High | High; prevents leaked/partial sessions |
| 4 | Existing physical headset validation | Medium / High | High for VR release; only hardware establishes comfort |
| 5 | R12 versioned bounded save schema | High / High | Medium; protects long-term compatibility and state integrity |
| 6 | R13 native input ownership | High / High | Medium; unifies keyboard/touch/XR behavior |
| 7 | R16 allowlisted verified deployment | High / High | Medium; reduces release/configuration risk |
| 8 | Existing Firefox/WebKit and CI visuals | Medium / High | Medium; closes platform blind spots |
| 9 | Existing incremental module extraction | Medium / High | Medium; improves reviewability and contributor productivity |
| 10 | R14 accessible player journeys | High / Medium | Medium; establishes usability beyond automated DOM scans |

Sequence: fix/verify release blockers first, then persistence/input boundaries and release automation, then extraction and measured performance work. R15 should produce measurements before larger rendering optimizations. R17 supports every subsequent art change. R18/R19 are bounded product improvements, not reasons to expand into a platform rewrite.

## Backlog Summary

| Priority | New findings | Resolved this pass | New open | All open including prior items |
|---|---:|---:|---:|---:|
| Critical | 0 | 0 | 0 | 0 |
| High | 5 | 2 | 3 | 4 |
| Medium | 11 | 5 | 6 | 11 |
| Low | 3 | 1 | 2 | 2 |
| Total | 19 | 8 | 11 | 17 |

All findings map to R01-R19 or a named retained item in [BACKLOG.md](../BACKLOG.md). Recommendations sharing one ownership boundary were merged rather than duplicated.

## Overall Engineering Score

Scores are qualitative, scoped to this small static game after these fixes, not a measured industry benchmark.

| Dimension | Score / 10 | What prevents a higher score when below 8 |
|---|---:|---|
| Architecture | 7 | Engine and multiple content files exceed size targets; input/state ownership still crosses boundaries |
| Code Quality | 7 | Duplicate touch dispatch, incomplete async cancellation and positional persistent identifiers |
| Maintainability | 6 | Large files, regex validation and stale release baselines increase change risk |
| Performance | 7 | Optional runtime loaded eagerly; no sustained device frame-time or memory baseline |
| Security | 8 | Appropriate static threat model, CSP and safe DOM paths; R12/R16 remain defense-in-depth work |
| Reliability | 7 | Guard-clock restoration, partial XR failure handling and red visual gate remain unresolved |
| Testing | 7 | Chromium-only functional coverage, timing-sensitive helpers, three visual failures and no silent-draw guard |
| Documentation | 8 | Current ownership and limitations corrected; detailed release/backlog guidance exists |
| Developer Experience | 7 | Full documented gate is red; large modules and regex invariants complicate diagnosis |
| User Experience | 7 | Progress backup absent, hints can be stale, native control ownership and assistive journey remain incomplete |
| Scalability | 8 | Static CDN model scales delivery appropriately; content maintainability, not server throughput, limits growth |
| Overall Product Quality | 7 | Complete core journey, but remaining persistence/VR and release-verification gaps prevent production sign-off |

## Verification and Limitations

Final implementation: `npm run check:ci` passed, **117 passed / 5 skipped**, including both **378/378** walkthroughs. Earlier `npm run check` completed with **112 passed / 11 skipped / 3 failed visual cases**; subsequent focused regressions and the final functional gate passed. Tests added after that full run account for the differing totals. Static checks and editor diagnostics were clean; the cache version moved from the base v1.0.109 to v1.0.111. The dependency audit reported zero advisories.

No physical headset, deployed production host, Firefox/WebKit engine, or Chrome DevTools trace was available for verification. No visual baseline was changed. Existing user changes were preserved; nothing was committed or deployed. Preview: http://127.0.0.1:8088.