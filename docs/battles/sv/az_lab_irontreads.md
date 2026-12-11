# Zero Lab (Violet): wild Iron Treads with Nemona

Stage: Paldea (violet only). Format: **multi** (ally: Nemona). Planned level: Lv70; adopted plan wins 100.0% there.

Format source: Bulbapedia Area Zero "Multi Battle partners": "Several mandatory Multi Battles with various wild Pokémon occur as part of the story"; partner pages (Nemona, Arven, Penny) name the opponents (2 allies vs 1 wild).

Sources: <https://bulbapedia.bulbagarden.net/wiki/Area_Zero> (via web.archive.org/web/2024id_ or 2025id_); <https://bulbapedia.bulbagarden.net/wiki/Nemona> (via web.archive.org/web/2024id_ or 2025id_).

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Iron Treads | 64 | Quark Drive | none | — | Heavy Slam, Earthquake, Knock Off, Wild Charge |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Ally: Nemona

Controlled by the same AI as the foes; replacements come from this party, in order.

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Lycanroc | 65 | Sand Rush | none | — | Accelerock, Drill Run, Stone Edge, Stealth Rock |
| Goodra | 65 | Sap Sipper | none | — | Dragon Pulse, Muddy Water, Ice Beam, Sludge Bomb |
| Orthworm | 65 | Earth Eater | none | — | Iron Tail, Body Press, Earthquake, Rock Blast |
| Pawmot | 65 | Volt Absorb | none | — | Double Shock, Close Combat, Ice Punch, Quick Attack |
| Meowscarada | 66 | Overgrow | none | — | Flower Trick, Thunder Punch, Shadow Claw, Play Rough |

## Battle plan

- **Lead:** Skeledirge, beside Nemona.
- **Party order (faint replacements):** Skeledirge → Sylveon → Iron Hands → Gholdengo → Azumarill → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Not in the report ("any lead, slot 1"): default order.

## Expected win rate

Adopted plan (`report`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 200/200 (100.0%) | 98.1%–100.0% | 1 | 0 | 0 | Iron Treads: Earthquake -> Lycanroc (8); Iron Treads: Heavy Slam -> Lycanroc (4) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 1 | 0 | 0 | Iron Treads: Earthquake -> Lycanroc (8); Iron Treads: Heavy Slam -> Lycanroc (5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 1 | 0 | 0 | Iron Treads: Earthquake -> Lycanroc (7.5); Iron Treads: Heavy Slam -> Lycanroc (1) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 1 | 0 | 0 | — |

Same plan against an AI that always picks its best-damage move: Lv70 100.0%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (100.0%) our Pokémon most often fall to: `Iron Treads: Earthquake -> Lycanroc` 8 per 100, `Iron Treads: Heavy Slam -> Lycanroc` 4 per 100.
