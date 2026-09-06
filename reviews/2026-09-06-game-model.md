# Star Sweeper: Adventure Model

Review date: 2026-09-06. Runtime cache version: v1.0.112.

This is a reconstruction of registered content and its controlling gameplay handlers, not a formal model-checking proof. Room/hotspot names were extracted from the running registry; literal flags and scoring calls were cross-checked with a JavaScript AST. Walkthroughs verify two complete routes without assigning progression flags, inventory rewards or score. They invoke real actions/dialogs/exits but bypass some pointer targeting and walking. See [the review](2026-09-06-sierra-adventure-review.md) for evidence limits and recommendations.

## Premise and Structure

Wilkins, an overlooked janitor on the ISS Constellation, survives a Draknoid raid, escapes to Kerona, obtains coordinates and a weapon, infiltrates the flagship and recovers the Quantum Drive. Rescuing Korvak and the Vance family adds humanity to the galactic stakes. The family reunion is an ending variant, not a separate mandatory campaign.

The design is a compact three-act inventory adventure: ship escape, Kerona exploration/economy, flagship recovery. Classic parser, Enhanced point-and-click and optional first-person WebXR share the game state. Manual save/restore, lethal curiosity, comic failure, optional LOOK points and low-status heroism are intentional Sierra conventions.

## Room Graph

```mermaid
flowchart LR
  Closet[Broom Closet] <--> Corridor
  Corridor <--> Lab[Science Lab]
  Corridor <--> Engine[Engine Room]
  Corridor <--> Pod[Pod Bay]
  Pod -->|irreversible launch| Desert
  Desert <--> Cave
  Cave <--> Outpost
  Outpost <--> Cantina
  Outpost <--> Shop[Trading Post]
  Outpost <--> Dock[Docking Bay]
  Outpost -->|nav chip| Flagship
  Flagship -->|missing essential supplies| Outpost
  Flagship --> Brig
  Brig --> Flagship
  Flagship -->|guard defeated and field down| Victory
```

The brig corridor refuses another visit once prisoners are rescued. Outpost return is a recovery route, not a general completed-quest shuttle service. Ordinary desert side edges refuse lethal wandering; northward travel needs survival supplies or emergency water. The original ship cannot be revisited after launching.

## Room Purpose and Dependencies

| Room ID | Purpose and atmosphere | Objects/NPCs that change progression | Connections and gates |
|---|---|---|---|
| broom_closet | Establish job, narrator and first tool puzzle; confined maintenance space | Mop yields handle; door accepts handle | Corridor after prying; handle consumed |
| corridor | Raid aftermath and ship hub | Dr. Chen's keycard; blast evidence | Closet, lab, engine room, keycard-gated pod bay |
| science_lab | Explain stolen technology amid wrecked research | Cartridge from data port or terminal USE | Return to corridor; primary solution item can be missed |
| engine_room | Optional rescue and tool preparation; damaged reactor | Korvak, cutter, cabinet medkit, conduit fire | Return to corridor; no mandatory rescue gate |
| pod_bay | Irreversible act boundary; evacuation urgency | Survival kit; pod | Return before launch; warn once for missing specs and kit |
| desert | Survival pressure and environmental storytelling | Emergency water via pod USE; optional wreck medkit | Cave requires protection; 45-second exposure without it |
| cave | Shelter, discovery and economic resource | One xenon crystal; paintings/mushrooms | Desert and outpost; cannot farm crystals |
| outpost | Hub linking social, economic and rescue branches | Shuttle; ambient wandering creature | Cave, cantina, shop, docking bay; nav chip required to launch |
| cantina | Information/barter and comic local life | Grix sells ale; Zorthak trades coordinates | Outpost; pilot departs after chip grant |
| shop | Convert exploration reward into practical equipment | Tiny buys crystal; Pulsar Ray | Outpost; 30-credit weapon; expensive displays are red herrings |
| docking_bay | Consequences of raid and family-rescue motivation | Pipz gives badge/chip; manifest pickup; breach inspection | Outpost; first-entry crash cutscene; freighter is not a separate room |
| draknoid_brig | Rescue payoff and alternate console prerequisite | Jorv, Mella, two crew; badge/cutter release | Flagship; release returns automatically; no revisit after rescue |
| draknoid_ship | Guard, field and drive climax | Guard, console, drive, airlock | Brig; supply-recovery retreat; victory after guard and field |

## Puzzle Matrix

| Puzzle | Required? | Prerequisites and solution | Clues/feedback | Failure and ordering |
|---|---|---|---|---|
| Closet door | Yes | Get handle; use on door | Tool description says prying; jammed door feedback | No consumable loss until successful use |
| Pod access | Yes | Get Chen's keycard; enter pod bay | Security door/card identification | Lab and rescue remain available before launch |
| Retrieve specifications | Primary route only | GET cartridge or USE terminal | Labeled drive data; lab damage; launch warning | Missing item cannot be recovered after launch; alternate route exists |
| Korvak rescue | Optional | Open cabinet, GET medkit, use on Korvak or choose healing dialogue | Korvak names cabinet; emergency override or cutter opens it | Healing first still grants cutter, but misses earlier dialogue's 15 points |
| Fire suppression | Optional | Open cabinet; USE conduit fire (or authored cabinet action) | Fire directs player to cabinet | No spreading-fire countdown; fire disappears only after suppression |
| Survive desert | Yes | Carry kit or USE crashed pod for emergency water/shade | Heat narration; repaired hint prioritizes water | Exposure death after >45000 simulated ms; cave rejects unprotected crossing |
| Finance equipment | Yes | GET crystal; give Tiny crystal for 50 credits | Crystal value; merchant's trade dialogue | Ray 30 + ale 10 leaves 10; no confirmed money dead end |
| Obtain coordinates | Yes | Buy ale; give Zorthak; finish dialogue/cutscene grant | Bartender and pilot both explain drink bargain | Pilot leaves only after nav grant; chip remains reusable |
| Reach flagship | Yes | USE nav chip on landing pad or USE pad while carrying it | Coordinates description and pad computer | Missing ray warns once; unarmed retreat remains available |
| Defeat guard | Yes | USE ray on guard or USE guard while carrying it | Explicit weapon feedback; pilot recommends shop | WALK guard while alive kills; shooting scores once |
| Free prisoners | Optional with cartridge; required without | Badge on reader/panel/cells OR cutter on left cells | Pipz's family/badge; brig hint | Badge consumed, cutter retained; 30 points once |
| Lower field, primary | One of two solutions | Guard defeated; cartridge on console (or USE) | Data port requests specs | Cartridge consumed; +25; field is no longer targetable |
| Lower field, improvised | One of two solutions | Guard defeated, rescued_prisoners, manifest and frequency chip; USE console or either item | Manifest/chip pairing and console's records/signal/detention clue | +5, no consumed records; missing Kerona prerequisites now allow retreat |
| Recover drive | Yes | Guard defeated and field down; GET/USE drive | Field feedback and final hint | +20 once; victory cutscene; rescued family changes ending |

The harder solution has authored clues but is less direct than the cartridge slot. A first-time player study is needed to establish whether the detention-cadence clue is sufficient; this is a LIKELY difficulty hotspot, not a confirmed unsolvable puzzle.

## Inventory Ledger

| Item ID | Source | Use | Consumption / persistence |
|---|---|---|---|
| mop_handle | Closet mop GET | Pry closet door | Consumed on successful pry |
| keycard | Chen in corridor | Pod bay access | Retained |
| cartridge | Lab terminal/data port | Primary field solution | Consumed by console |
| plasma_cutter | Korvak dialogue or healing fallback | Cabinet seal; brig bars | Reusable; optional if badge available |
| medkit | Engine cabinet; alternate wreck pickup if Korvak not freed | Heal Korvak | Consumed on heal; wreck version is a consolation item after irreversible departure |
| survival_kit | Pod emergency locker | Desert protection | Retained; possession itself stops exposure |
| crystal | Cave formation, once | Sell to Tiny | Consumed for 50 credits |
| credits | Crystal sale | Ray 30, ale 10 | Balance in credits_amount; name/description mutate; removed at zero |
| pulsar_ray | Shop purchase | Defeat guard | Retained; no ammunition economy |
| drink | Grix, 10 credits | Give pilot | Consumed on trade; duplicate held drink blocked |
| nav_chip | Zorthak trade | Shuttle coordinates | Retained for recovery relaunch |
| cargo_manifest | Docking-bay ground | Improvised field solution | Retained; hidden pickup after got_manifest |
| prisoner_badge | Pipz useful-items dialogue | Release cells | Consumed; cutter is alternative |
| frequency_chip | Same Pipz dialogue | Improvised field solution | Retained |

No inventory capacity or general drop mechanic was found in the inspected progression path. Do not infer an economy softlock from repeat ale purchases without a reachable consumption loop. Shared transactions live in [content.js](../js/content.js); caller guards remain important because the rules assume validated prerequisites.

## Characters and Dialogue

Five registered trees: Grix (`bartender`), Zorthak (`zorthak`, greeting/after_drink), Korvak (`korvak`), Pipz (`pipz`), Tiny (`tiny`). Responses can defer item/flag side effects until dismissal. Chosen once-only topics are now saved per run and reset for restart/legacy saves. An active conversation cannot be saved mid-callback.

Dr. Chen provides the keycard and aftermath rather than a conversation tree. Jorv/Mella and two injured crewmates speak through brig/rescue handlers. Blorp, Skritch and Crystar give optional cantina flavor/LOOK awards; the outpost creature is an animated ambient interaction. The guard supplies explicit threat, failure and defeat responses. The narrator carries much of Wilkins's characterization through professional pride and reluctant heroism.

Pipz's rescue plea pays off in the victory reunion if rescued_prisoners is true. `pipz_thanked` is score-neutral. The rescue can be solved before killing the guard because Brig Corridor does not gate on guard_defeated; this is not a victory bypass because console and drive still require the guard. Whether to make the guard block the brig is a design decision, not a verified software defect.

## Score Contract

The declared and demonstrated maximum is 378. The literal source award sum is 524 because it includes alternative handlers and mutually exclusive paths; it is not a reachable-score proof.

| Milestone in best-run test | Cumulative score |
|---|---:|
| Closet solved | 15 |
| Corridor examined/card obtained | 33 |
| Lab | 51 |
| Korvak/cabinet/fire | 98 |
| Kit/window/pod launch | 136 |
| Desert observations | 141 |
| Cave crystal/observations | 161 |
| Outpost arrival/poster | 174 |
| Freighter/Pipz/manifest | 204 |
| Trading | 227 |
| Cantina/coordinates | 252 |
| Shuttle launch | 267 |
| Guard/insignia/brig corridor | 298 |
| Cells inspected/prisoners freed | 333 |
| Primary field/drive | 378 |

Optional LOOK awards reward exploration. Cutter dialogue before healing earns 15 that healing's fallback grant does not; early rescue remains successful without that score. Wreck medkit +3 and Korvak healing +20 are deliberately exclusive. Improvised field gives 5 instead of primary 25, and skipping the lab also misses its cartridge pickup points. Hints do not reduce score. Launch award is guarded across retreat/relaunch; field, rescue, purchases and drive have one-time guards or hidden pickups.

## Death, Timing and Irreversibility

- Fatal authored hazards: deliberate Drink Puddle USE or explicit parser DRINK, reactor GET or second USE, second mushroom USE, WALK into live guard, unequipped desert exposure. Since v1.0.113, GET/touch are consistently nonfatal across both puddle targets (S04 resolved).
- Reactor and mushroom repeat deaths have explicit warnings; the guard threatens the player and requests a weapon. Keep these intentional dangers. Force-field contact gives a nonfatal shock animation; wrong items generally get specific feedback or narrator defaults.
- The desert owns the one progression-threatening countdown found: >45000 ms without kit/used_kit. Alarm lights, reactor flicker and fire visuals do not imply an implemented ship-destruction clock. Do not invent a global deadline in documentation.
- Guard defeat uses a 7500 ms in-room animation. Since v1.0.113 it saves guard_shoot_elapsed, independent of the rendering clock; legacy timestamp-only saves settle on room entry (R10 resolved). Saving is permitted because this is not a cutscene/sequence. guard_defeated immediately permits console/drive actions.
- Main cutscenes: phased waking/raid intro; pod launch 6000 ms; shuttle launch 6000 ms/retreat 4000 ms; first freighter visit 9000 ms; brig rescue 6500 ms; victory escape/reunion 10000 ms. Local mini-animations include closet prop/mop actions, pool refresh, pilot drink, jukebox and field shock. The guard animation is not skippable through the generic cutscene API.
- Scripted sequences and cutscenes lock relevant input and finish side effects on skip. Intro uses phase-local narration pauses. Tests skip many cinematics to validate callbacks; they do not establish every natural-time frame's correctness.
- Irreversible decisions: pod departure; healing and the associated missed dialogue award; crystal sale; pilot departure; badge consumption; field shutdown; drive pickup/ending. Missing survival kit and cartridge now have validated recovery solutions. Optional ship-side points remain missable by design.

## State Inventory

Literal authored content flags, grouped by purpose (cross-checked across game, content, art and room scripts):

- Ship: `alarm_active`, `closet_door_open`, `has_mop_handle`, `got_keycard_corridor`, `pod_bay_unlocked`, `got_cartridge`, `got_kit`, `pod_warn_cartridge`, `pod_warn_kit`, `pod_launched`.
- Korvak/fire: `cabinet_opened`, `got_medkit`, `fire_suppressed`, `korvak_freed`, `korvak_gave_cutter`, `korvak_left`, `warn_reactor`.
- Kerona: `desert_entered`, `desert_timer`, `used_kit`, `got_medkit_wreck`, `got_crystal`, `reached_outpost`, `warn_mushroom`, `credits_amount`, `bought_ray`, `scored_crystal_sale`, `scored_pulsar_ray`, `pilot_has_drink`, `pilot_left`.
- Shuttle: `flew_away`, `flew_unarmed`, `shuttle_warn_ray`, `scored_shuttle_launch`, `unarmed_arrival_notice`.
- Freighter/family: `saw_freighter_crash`, `entered_freighter`, `got_manifest`, `met_pipz`, `pipz_gave_items`, `brig_cells_open`, `rescued_prisoners`, `pipz_thanked`.
- Final puzzle: `guard_defeated`, `guard_shoot_elapsed`, `guard_shoot_px`, `guard_anim_done`, `field_down`, `field_bypassed_without_cartridge`, `grabbed_quantum_drive`. Legacy saves may retain `guard_shoot_start`; it no longer controls animation.
- Exploration awards: `looked_puddle`, `looked_poster`, `looked_blast_marks`, `looked_specimens`, `looked_window`, `looked_korvak`, `looked_crashed_pod`, `looked_bones`, `looked_mushrooms`, `looked_paintings`, `looked_wanted_poster`, `looked_blorp`, `looked_skritch`, `looked_crystar`, `looked_dartboard`, `looked_norefunds`, `looked_ironclad`, `looked_brig_cells`, `looked_brig_corridor`, `looked_insignia`.

Engine state is separate: room/position/facing, inventory, score, dialogChoices, title/dead/won, active dialog/text/sequence/cutscene, input keys, pending movement, barriers, NPC/foreground lists, rendering clocks and interface preferences. Only the save schema's selected fields persist. Room entry reconstructs transient geometry; it must not inadvertently re-award progression. R12 tracks validation/default metadata/stable dialogue identity work.

## Registered Hotspot Inventory

Every registered hotspot name at review time, including scenery and overlapping targets. Explicit handlers vary; absent verbs use engine defaults. Exits and important handlers are analyzed above rather than treating every scenery refusal as a missing feature.

| Room | Registered targets |
|---|---|
| Closet | Door; Shelves; Astro-Shine Bottle; Zero-G Dust Cloths; Purple Bottle; Air Freshener; Detergent Jug; Stack of Rags; Polish Tin; Mop & Bucket; Purple Puddle; Drink Puddle; Safety Poster; Vent Grille; Floor Drain; Alarm Light |
| Corridor | Science Lab; Escape Pod Bay; Supply Closet; Fallen Crew Member; Blast Marks; Sparking Wires; Fire Extinguisher; Deck Sign; Engine Room |
| Lab | Computer Terminal; Data Cartridge; Lab Equipment; Specimen Cases; Microscope; Overturned Chair; Exit; Specimen Tanks; Centrifuge |
| Pod Bay | Escape Pod; Emergency Locker; Space Window; Launch Controls; Empty Pod Bays; Corridor |
| Engine Room | Reactor Core; Left Console; Korvak; Collapsed Beam; Fire Suppression Cabinet; Conduit Fire; Right Console; Corridor Exit |
| Desert | Desert Sand; Crashed Pod; Rock Formation; Desert (East); Desert (West); Alien Plant; Alien Bones; Twin Suns |
| Cave | Crystal Formation; Underground Pool; Tunnel; Cave Entrance; Glowing Mushrooms; Cave Paintings; Stalactites; Bat |
| Outpost | Cantina; Trading Post; Landing Pad; Cave Tunnel; Alien Creature; Wanted Poster; Fuel Barrels; Graffiti; Docking Bay |
| Cantina | Bartender; Alien Pilot; Bottles; Blorp; Skritch; Crystar; Dartboard; Jukebox; Ceiling Fan; Exit |
| Shop | Merchant; Pulsar Ray; Jet Pack; Shield Belt; No Refunds Sign; Exit |
| Docking Bay | Ironclad Star; Hull Breach; Cargo Manifest; Pipz; Outpost Exit |
| Brig | Left Cells; Right Cells; Cell Control Panel; Badge Reader; Main Deck Exit |
| Flagship | Draknoid Guard; Console; Quantum Drive; Force Field; Airlock; Alien Pipes; Draknoid Insignia; Brig Corridor |

## Evidence and Unresolved Questions

CONFIRMED: best-score victory and cartridge-free/no-kit/late-freighter recovery victory on both projects; per-prerequisite retreat matrix; unchanged exposure death; no double launch score; repeated AGAIN safety; progression-aware desert hints; stale guard clock does not block console.

LIKELY, not yet established by player observation: first-time players may need stronger clues connecting detention traffic to the improvised solution; scene microtext may be difficult at narrow widths; frequent comic refusals may flatten the pacing of urgent scenes. Existing accessibility and playtesting priorities cover evaluation, not automatic redesign.

SPECULATIVE and not added as defects: adding a ship countdown, compulsory guard-before-brig routing, extra currency sources, removing missable points, auto-solving the field, or replacing parser/manual-save conventions. These would change the game's design without evidence of necessity.