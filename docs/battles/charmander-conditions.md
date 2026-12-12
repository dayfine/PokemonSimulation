# FRLG AutoStory battle study: Charmander FireRed route

A companion to the [Pokeguy Squirtle handoff](pokeguy-conditions.md), modeling a planned
solo **Charmander → Charmeleon → Charizard** FireRed route (for a Suicune roaming save) in
the same Gen 3 Showdown engine (`engines/frlg-showdown`) with live EXP/EV/level-up tracking
and 95% simultaneous confidence sequences across all **73 trainer battles**.

## Route differences from Pokeguy's Squirtle run

- **Synthetic baseline:** Hardy (neutral) nature, IV 15 across all six stats, solo EXP (no
  switching, Lucky Egg, or Exp. Share). Unlike Pokeguy's recorded speedrun, this is a
  planned route designed for automation and tested directly in simulation.
- **Extra Viridian Forest trainers before Brock:** Adds four Viridian Forest Bug Catchers
  (Rick, Doug, Anthony, Charlie) alongside Sammy so Charmander learns **Metal Claw** (Lv13)
  before Brock (and highlights that Lv16 Charmeleon is needed for a 100% Brock win rate).
- **Reordered Cerulean (Misty after S.S. Anne):** Cascade Badge is only required to *use*
  Cut outside battle, not to reach Vermilion. This route clears `cerulean-rival`, Nugget
  Bridge, Route 25, Dig Rocket (TM28 Dig), Route 6, and S.S. Anne (TM31 Brick Break + HM01
  Cut + 3 Rare Candies) *before* fighting Misty at Lv28.
- **Reordered Celadon (Erika early):** Clears Celadon Gym (`celadon-tamia`, `celadon-lori`,
  `erika`) right upon reaching Celadon (before Rocket Hideout, Pokemon Tower, Koga, and
  Blaine). Two Rare Candies unlock **Flamethrower** (Lv34), and Erika triggers **Charizard**
  evolution at Lv36 (learning **Wing Attack**).
- **Coverage TMs:** Mega Kick (Route 4 tutor) → Dig (TM28) → Brick Break (TM31, S.S. Anne /
  Celadon) → Flamethrower (Lv34) → Wing Attack (Lv36) → Earthquake (TM26, Viridian Gym) →
  Dragon Claw (TM02, Victory Road 1F, Special in Gen 3).
- **Rival teams:** All seven rival/champion encounters use pret's `*_SQUIRTLE` teams.

## Run locally

```sh
PYTHONPATH=src python3 -m pokesim.cli.frlg_run_battles \
  --data data/runs/charmander-firered \
  --workers 6 --battles 500 --interval-width 0.10 \
  --out docs/battles/charmander-trainers.json
```

## Long-map trainer series

Long maps are fought as continuous trainer sequences on bag medicine (no Pokemon Center
between trainers inside the map). Healing stops are placed before each series and before
major boss fights.

| Series | Fights | Levels | Total EXP | Min single-fight win rate | Notes |
|---|---:|---|---:|---:|---|
| Viridian Forest | 5 | Lv7→12 | 958 | 100.0% | 5 Bug Catchers in sequence on Potions/Antidotes (feeds EXP toward Brock). |
| Route 3 | 3 | Lv15→17 | 1,103 | 100.0% | 3 trainers in sequence; Charmander hits Lv16 and evolves into Charmeleon after Greg. |
| Mt. Moon | 3 | Lv17→19 | 1,451 | 100.0% | 3 mandatory cave trainers on bag medicine; teaches Mega Kick outside on Route 4. |
| Nugget Bridge & Route 25 | 10 | Lv20→23 | 4,325 | 100.0% | 10 trainers in sequence *before* Misty (reordered Cerulean); builds level/cash and opens Route 24/25 Oddish. |
| Rock Tunnel | 11 | Lv29→33 | 9,810 | 93.8% | 11-trainer stretch from Cerulean through Rock Tunnel to Celadon; Hikers Allen/Oliver/Dudley threaten Rock Throw (2x). |
| Celadon Gym (early) | 3 | Lv33→36 | 4,550 | 100.0% | Reordered right after Celadon arrival; 2 Rare Candies hit Lv34 Flamethrower and Erika evolves Charizard at Lv36. |
| Celadon Rocket Hideout | 5 | Lv36→39 | 6,888 | 100.0% | 4 Grunts in sequence, heal before Giovanni; Charizard sweeps 100%. |
| Pokemon Tower | 7 | Lv39→41 | 8,568 | 100.0% | Heal after Tower Rival, then 3 Channelers + scripted Marowak + 3 Rockets (healing pad on 5F available). |
| Viridian Gym | 3 | Lv46→49 | 16,579 | 29.8% | Takashi + Warren in sequence, heal before Giovanni; Rhyhorn's 4x Rock Blast is the main hazard. |
| Indigo Plateau Gauntlet | 5 | Lv50→56 | 54,293 | 5.0% | 5 consecutive boss fights with no Pokemon Center (bag Full Restores, X items, Max Elixirs between rooms). |

## All 73 battles in route order

Battle styles follow `player-strategies.md`: **A** = attack-only, **B** = solo recovery
(heals/cures from bag), **C** = goal-based X-item setup layered on B.

| # | Fight | Series / Area | Style | Level | EXP (before→after) | Entry HP | Moves | Win rate | 95% sim. CI |
|---:|---|---|---|---|---|---:|---|---:|---:|
| 1 | `lab-rival` | Standalone | A (attack) | Lv5→6 | 135→205 | 19/19 | Scratch, Growl | 94.2% | 87.9%–97.8% |
| 2 | `forest-rick` | Viridian Forest | A (attack) | Lv7→8 | 252→385 | 23/23 (healed) | Scratch, Growl, Ember | 100.0% | 90.3%–100.0% |
| 3 | `forest-doug` | Viridian Forest | A (attack) | Lv8→10 | 385→647 | 21/25 | Scratch, Growl, Ember | 100.0% | 90.3%–100.0% |
| 4 | `forest-anthony` | Viridian Forest | A (attack) | Lv10→11 | 647→816 | 24/29 | Scratch, Growl, Ember | 100.0% | 90.3%–100.0% |
| 5 | `forest-charlie` | Viridian Forest | A (attack) | Lv11→12 | 816→1,111 | 26/31 | Scratch, Growl, Ember | 100.0% | 90.3%–100.0% |
| 6 | `forest-sammy` | Viridian Forest | A (attack) | Lv12→12 | 1,111→1,210 | 28/33 | Scratch, Growl, Ember | 100.0% | 90.3%–100.0% |
| 7 | `pewter-liam` | Standalone | B (recovery) | Lv12→14 | 1,210→1,612 | 33/33 (healed) | Scratch, Growl, Ember | 100.0% | 90.3%–100.0% |
| 8 | `brock` | Standalone | B (recovery) | Lv14→15 | 1,612→2,156 | 37/37 (healed) | Scratch, Growl, Ember, Metal Claw | 5.8% | 2.2%–12.1% |
| 9 | `route3-colton` | Route 3 | A (attack) | Lv15→15 | 2,156→2,491 | 39/39 (healed) | Scratch, Growl, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 10 | `route3-greg` | Route 3 | A (attack) | Lv15→16 | 2,491→2,966 | 33/39 | Scratch, Growl, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 11 | `route3-james` | Route 3 | A (attack) | Lv16→17 | 2,966→3,259 | 40/47 | Scratch, Growl, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 12 | `mtmoon-josh` | Mt. Moon | A (attack) | Lv17→17 | 3,259→3,616 | 49/49 (healed) | Scratch, Growl, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 13 | `mtmoon-rocket` | Mt. Moon | B (recovery) | Lv17→18 | 3,616→3,923 | 41/49 | Scratch, Growl, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 14 | `mtmoon-miguel` | Mt. Moon | B (recovery) | Lv18→19 | 3,923→4,710 | 43/51 | Scratch, Growl, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 15 | `cerulean-rival` | Standalone | B (recovery) | Lv19→20 | 4,710→5,806 | 54/54 (healed) | Scratch, Mega Kick, Ember, Metal Claw | 80.8% | 71.9%–88.0% |
| 16 | `bridge-cale` | Nugget Bridge & Route 25 | A (attack) | Lv20→20 | 5,806→6,333 | 56/56 (healed) | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 17 | `bridge-ali` | Nugget Bridge & Route 25 | A (attack) | Lv20→21 | 6,333→6,889 | 47/56 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 18 | `bridge-timmy` | Nugget Bridge & Route 25 | B (recovery) | Lv21→21 | 6,889→7,354 | 49/58 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 19 | `bridge-reli` | Nugget Bridge & Route 25 | B (recovery) | Lv21→22 | 7,354→7,760 | 49/58 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 20 | `bridge-ethan` | Nugget Bridge & Route 25 | A (attack) | Lv22→22 | 7,760→8,045 | 51/61 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 21 | `bridge-rocket` | Nugget Bridge & Route 25 | B (recovery) | Lv22→22 | 8,045→8,415 | 51/61 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 22 | `route25-wayne` | Nugget Bridge & Route 25 | B (recovery) | Lv22→22 | 8,415→8,808 | 51/61 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 23 | `route25-kelsey` | Nugget Bridge & Route 25 | B (recovery) | Lv22→23 | 8,808→9,189 | 51/61 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 24 | `route25-flint` | Nugget Bridge & Route 25 | A (attack) | Lv23→23 | 9,189→9,546 | 53/63 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 25 | `route25-haley` | Nugget Bridge & Route 25 | A (attack) | Lv23→23 | 9,546→10,131 | 53/63 | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 26 | `cerulean-dig-rocket` | Standalone | B (recovery) | Lv23→24 | 10,131→10,820 | 63/63 (healed) | Scratch, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 27 | `route6-jeff` | Standalone | B (recovery) | Lv24→24 | 10,820→11,415 | 56/66 | Dig, Mega Kick, Ember, Metal Claw | 100.0% | 90.3%–100.0% |
| 28 | `ssanne-rival` | Standalone | B (recovery) | Lv25→26 | 11,735→13,761 | 68/68 (healed) | Dig, Mega Kick, Ember, Brick Break | 90.0% | 82.7%–95.1% |
| 29 | `misty` | Standalone | B (recovery) | Lv28→28 | 17,242→18,581 | 75/75 (healed) | Dig, Mega Kick, Ember, Brick Break | 53.0% | 42.7%–63.1% |
| 30 | `vermilion-tucker` | Standalone | A (attack) | Lv28→28 | 18,581→18,984 | 75/75 (healed) | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 31 | `surge` | Standalone | B (recovery) | Lv28→29 | 18,984→20,389 | 75/75 (healed) | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 32 | `route9-alicia` | Rock Tunnel | A (attack) | Lv29→29 | 20,389→21,637 | 77/77 (healed) | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 33 | `route9-conner` | Rock Tunnel | A (attack) | Lv29→30 | 21,637→22,406 | 65/77 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 34 | `rocktunnel-ashton` | Rock Tunnel | B (recovery) | Lv30→30 | 22,406→23,320 | 68/80 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 35 | `rocktunnel-winston` | Rock Tunnel | B (recovery) | Lv30→30 | 23,320→23,849 | 68/80 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 36 | `rocktunnel-martha` | Rock Tunnel | A (attack) | Lv30→31 | 23,849→24,517 | 68/80 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 37 | `rocktunnel-allen` | Rock Tunnel | A (attack) | Lv31→31 | 24,517→24,977 | 69/82 | Dig, Mega Kick, Ember, Brick Break | 95.2% | 88.8%–98.6% |
| 38 | `rocktunnel-oliver` | Rock Tunnel | B (recovery) | Lv31→31 | 24,977→26,268 | 69/82 | Dig, Mega Kick, Ember, Brick Break | 93.8% | 87.6%–97.6% |
| 39 | `rocktunnel-sofia` | Rock Tunnel | A (attack) | Lv31→32 | 26,268→27,167 | 69/82 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 40 | `rocktunnel-dudley` | Rock Tunnel | A (attack) | Lv32→32 | 27,167→28,544 | 72/85 | Dig, Mega Kick, Ember, Brick Break | 98.8% | 90.3%–100.0% |
| 41 | `rocktunnel-dana` | Rock Tunnel | A (attack) | Lv32→32 | 28,544→29,407 | 72/85 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 42 | `route8-rich` | Rock Tunnel | A (attack) | Lv32→33 | 29,407→30,199 | 72/85 | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 43 | `celadon-tamia` | Celadon Gym (early) | A (attack) | Lv33→33 | 30,199→31,063 | 87/87 (healed) | Dig, Mega Kick, Ember, Brick Break | 100.0% | 90.3%–100.0% |
| 44 | `celadon-lori` | Celadon Gym (early) | A (attack) | Lv35→35 | 36,435→36,939 | 78/92 | Dig, Mega Kick, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 45 | `erika` | Celadon Gym (early) | A (attack) | Lv35→36 | 36,939→40,121 | 92/92 (healed) | Dig, Mega Kick, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 46 | `hideout-poster-guard` | Celadon Rocket Hideout | A (attack) | Lv36→36 | 40,121→40,848 | 109/109 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 47 | `hideout-key-grunt` | Celadon Rocket Hideout | A (attack) | Lv36→36 | 40,848→41,604 | 92/109 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 48 | `hideout-left-guard` | Celadon Rocket Hideout | A (attack) | Lv36→36 | 41,604→43,167 | 92/109 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 49 | `hideout-right-guard` | Celadon Rocket Hideout | A (attack) | Lv36→37 | 43,167→44,652 | 92/109 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 50 | `hideout-giovanni` | Celadon Rocket Hideout | B (recovery) | Lv39→39 | 52,127→54,484 | 117/117 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 51 | `tower-rival` | Pokemon Tower | C (SpA+2, Spe, Guard) | Lv39→40 | 54,484→57,384 | 117/117 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 52 | `tower-tammy` | Pokemon Tower | A (attack) | Lv40→40 | 57,384→58,005 | 120/120 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 53 | `tower-jennifer` | Pokemon Tower | A (attack) | Lv40→40 | 58,005→58,492 | 102/120 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 54 | `tower-emilia` | Pokemon Tower | A (attack) | Lv40→40 | 58,492→58,979 | 102/120 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 55 | `tower-rocket1` | Pokemon Tower | A (attack) | Lv40→40 | 59,510→61,001 | 102/120 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 56 | `tower-rocket2` | Pokemon Tower | A (attack) | Lv40→41 | 61,001→62,202 | 102/120 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 57 | `tower-rocket3` | Pokemon Tower | A (attack) | Lv41→41 | 62,202→63,583 | 103/122 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 58 | `fuchsia-kirk` | Standalone | A (attack) | Lv41→42 | 63,583→66,574 | 122/122 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 59 | `koga` | Standalone | C (SpA+2, Spe) | Lv42→42 | 66,574→71,284 | 125/125 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 88.6% | 81.0%–94.1% |
| 60 | `blaine` | Standalone | C (Atk+2, Spe) | Lv42→43 | 71,284→77,278 | 125/125 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 89.4% | 82.0%–94.6% |
| 61 | `silph-rival` | Standalone | C (SpA+2, Atk+1, Spe, Guard) | Lv43→44 | 77,278→83,312 | 128/128 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 91.8% | 85.0%–96.3% |
| 62 | `silph-boardroom-grunt` | Standalone | A (attack) | Lv44→45 | 83,312→85,455 | 111/131 | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 63 | `silph-giovanni` | Standalone | C (SpA+2, Spe, Guard) | Lv45→46 | 85,455→90,474 | 134/134 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 64 | `sabrina` | Standalone | C (SpA+2, Spe, Guard) | Lv46→46 | 90,474→95,567 | 137/137 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 65 | `viridian-takashi` | Viridian Gym | A (attack) | Lv46→47 | 95,567→98,658 | 137/137 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 100.0% | 90.3%–100.0% |
| 66 | `viridian-warren` | Viridian Gym | B (recovery) | Lv47→48 | 98,658→104,316 | 119/140 | Dig, Wing Attack, Flamethrower, Brick Break | 52.6% | 42.3%–62.7% |
| 67 | `giovanni-gym` | Viridian Gym | B (recovery) | Lv48→49 | 104,316→112,146 | 143/143 (healed) | Dig, Wing Attack, Flamethrower, Brick Break | 29.8% | 21.0%–39.7% |
| 68 | `route22-rival` | Standalone | C (SpA+4, Spe, Guard) | Lv49→50 | 112,146→121,256 | 146/146 (healed) | Earthquake, Wing Attack, Flamethrower, Brick Break | 64.6% | 54.4%–73.9% |
| 69 | `lorelei` | Indigo Plateau Gauntlet | C (SpA+4, Spe) | Lv50→51 | 121,256→131,378 | 149/149 (healed) | Earthquake, Dragon Claw, Flamethrower, Brick Break | 5.0% | 1.6%–11.2% |
| 70 | `bruno` | Indigo Plateau Gauntlet | C (SpA+3, Spe) | Lv51→52 | 131,378→139,290 | 152/152 (healed) | Earthquake, Dragon Claw, Flamethrower, Brick Break | 17.8% | 10.9%–26.5% |
| 71 | `agatha` | Indigo Plateau Gauntlet | C (SpA+3, Spe, Guard) | Lv52→53 | 139,290→149,021 | 155/155 (healed) | Earthquake, Dragon Claw, Flamethrower, Brick Break | 77.0% | 67.6%–84.8% |
| 72 | `lance` | Indigo Plateau Gauntlet | C (SpA+4, Spe) | Lv53→55 | 149,021→160,230 | 157/157 (healed) | Earthquake, Dragon Claw, Flamethrower, Brick Break | 5.8% | 2.2%–12.1% |
| 73 | `champion` | Indigo Plateau Gauntlet | C (SpA+4, Spe, Guard) | Lv55→56 | 160,230→175,549 | 163/163 (healed) | Earthquake, Dragon Claw, Flamethrower, Brick Break | 29.0% | 20.3%–38.9% |

## Hardest fights and bottleneck analysis

Every fight below 90% in the baseline 73-battle run (seed 1, Hardy IV15), sorted by win rate:

| Rank | Fight | Level | Style | Win rate | 95% sim. CI | Primary loss foes |
|---:|---|---:|---|---:|---:|---|
| 1 | `lorelei` | Lv50 | C (SpA+4, Spe) | 5.0% | 1.6%–11.2% | dewgong (319), slowbro (90), lapras (5) |
| 2 | `brock` | Lv14 | B (recovery) | 5.8% | 2.2%–12.1% | onix (452) |
| 3 | `lance` | Lv53 | C (SpA+4, Spe) | 5.8% | 2.2%–12.1% | aerodactyl (385), gyarados (62), dragonite (5) |
| 4 | `bruno` | Lv51 | C (SpA+3, Spe) | 17.8% | 10.9%–26.5% | onix (244), hitmonchan (84), machamp (82) |
| 5 | `champion` | Lv55 | C (SpA+4, Spe, Guard) | 29.0% | 20.3%–38.9% | blastoise (324), rhydon (13), pidgeot (10) |
| 6 | `giovanni-gym` | Lv48 | B (recovery) | 29.8% | 21.0%–39.7% | rhyhorn (346), nidoqueen (5) |
| 7 | `viridian-warren` | Lv47 | B (recovery) | 52.6% | 42.3%–62.7% | rhyhorn (237) |
| 8 | `misty` | Lv28 | B (recovery) | 53.0% | 42.7%–63.1% | starmie (235) |
| 9 | `route22-rival` | Lv49 | C (SpA+4, Spe, Guard) | 64.6% | 54.4%–73.9% | blastoise (144), pidgeot (20), growlithe (13) |
| 10 | `agatha` | Lv52 | C (SpA+3, Spe, Guard) | 77.0% | 67.6%–84.8% | arbok (73), gengar (39), golbat (3) |
| 11 | `cerulean-rival` | Lv19 | B (recovery) | 80.8% | 71.9%–88.0% | rattata (52), squirtle (44) |
| 12 | `koga` | Lv42 | C (SpA+2, Spe) | 88.6% | 81.0%–94.1% | weezing (53), muk (4) |
| 13 | `blaine` | Lv42 | C (Atk+2, Spe) | 89.4% | 82.0%–94.6% | arcanine (34), rapidash (19) |

## Sensitivity sweeps & Elite Four planning conclusions

Targeted 60–80 trial sweeps (same Hardy IV15 profile, seed 1) show what actually fixes each
bottleneck and where solo Charizard under the current A/B/C policy hits hard walls:

| Fight | Baseline | Swept condition | Measured win rate | Takeaway |
|---|---|---|---|---|
| `brock` | Lv14 Charmander (5.8%) | Lv15 Charmander / **Lv16 Charmeleon** | 83.3% / **100.0%** (60/60) | Grinding to Lv16 Charmeleon before Brock eliminates Onix Rock Tomb losses. |
| `misty` | Lv28 Charmeleon (53.0%) | Lv30 / Lv32 Charmeleon | 55.0% / 65.0% (60 trials) | Starmie's Water Pulse + Recover walls solo Charmeleon; bring Route 24/25 Oddish (or a helper) for 95%+. |
| `viridian-warren` | Lv47 Charizard (52.6%) | **Lv50 Charizard** | **100.0%** (60/60) | Extra 3 levels prevent Rhyhorn 4x Rock Blast KOs. |
| `giovanni-gym` | Lv48 Charizard (29.8%) | Lv52 Tier B / Lv52 SpA+3 | 38.3% / 46.2% | Lead Rhyhorn's 4x Rock Blast punishes both no-setup and setup; needs Earthquake, Sunny Day + SolarBeam, or a Water helper. |
| `route22-rival` | Lv49 Charizard SpA+4 (64.6%) | Lv53 SpA+4 | 72.5% (58/80) | Blastoise Hydro Pump survives non-STAB Dragon Claw until higher SpA/level. |
| `lorelei` | Lv50 Charizard SpA+4 (5.0%) | Lv62 Atk+2 / Lv62 SpA+2 / Lv58 SpA+5 | 30.0% / 33.3% / 33.8% | **Hardest E4 wall:** Dewgong/Slowbro/Lapras resist Fire and hit 2x with Surf during setup. |
| `bruno` | Lv51 Charizard SpA+3 (17.8%) | Lv59 SpA+3 | 65.0% (52/80) | Lead Onix has 4x Rock Tomb + Roar; policy needs to OHKO Onix first and set up on Hitmonchan. |
| `agatha` | Lv52 Charizard SpA+3 (77.0%) | Lv60 SpA+1 | **86.7%** (52/60) | Favorable with Flamethrower + Earthquake; Guard Spec + Full Heals manage status/evasion. |
| `lance` | Lv53 Charizard SpA+4 (5.8%) | Lv58 SpA+4 → **Lv61 SpA+4** | 7.5% → **78.8%** (63/80) | Sharp threshold at Lv61: +4 Dragon Claw OHKOs Aerodactyl (130 Spe, 4x AncientPower) after X Speed on Gyarados. |
| `champion` | Lv55 Charizard SpA+4 (29.0%) | Lv60 SpA+4 | 35.0% (28/80) | Blastoise Lv63 Hydro Pump survives +4 Dragon Claw; needs Lv65+, Sunny Day + SolarBeam, or a second attacker. |

### What this means for AutoStory with Charmander

1. **Early/mid-game reordering works cleanly:** Early **Erika** (100.0%), **Surge** with Dig
   (100.0%), **Hideout Giovanni** (100.0%), **Tower Rival** (100.0%), **Silph Giovanni**
   (100.0%), **Sabrina** (100.0%), **Koga** (88.6%), **Blaine** (89.4%), and **Silph Rival**
   (91.8%) all clear cleanly on a single Charizard.
2. **Two early-game fixes:** Grind to **Lv16 Charmeleon** before Brock (100%), and use the
   **Route 24/25 Oddish** (already caught for Cut) to handle Misty's Starmie.
3. **The Elite Four & Viridian Gym cannot reuse Blastoise's solo Lv51–55 plan:** Even at
   Lv58–62, solo Charizard with X-items alone struggles against Lorelei (Water/Ice),
   Giovanni/Bruno's 4x Rock leads, and Champion Blastoise. Three concrete paths to 95%+:
   - **Sunny Day (TM11, Safari Zone) + SolarBeam (TM22, Mansion):** Halves Water damage from
     Lorelei/Blastoise, gives a 1-turn 120 BP Grass move (4x on Rhyhorn/Rhydon/Onix, 2x on
     Lorelei and Blastoise), and boosts Flamethrower by 1.5x. Requires adding weather setup
     support to `planning.py`.
   - **Second attacker for Water/Rock walls:** Pair Charizard with a trained Silph Co.
     **Lapras** (Surf/Ice Beam/Thunderbolt, also covers HM Surf/Strength/Waterfall) or
     **Zapdos** for Lorelei, Giovanni, and Champion Blastoise.
   - **Higher League entry level (Lv63–66+)** via Rare Candies / Victory Road grind, plus a
     lead-KO-before-setup rule on Bruno (OHKO Onix before setting up on Hitmonchan).

