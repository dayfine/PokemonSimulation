# Terapagos Stellar Form (wild, with Carmine then Kieran)

Stage: Indigo Disk. Format: **multi** (ally: Carmine, then Kieran). Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii Underdepths: "you have to battle it alongside Carmine and Kieran"; Bulbapedia Carmine/Kieran "Area Zero Multi Battle partner" (2 allies vs 1 wild).

Sources: <https://www.serebii.net/scarletviolet/areazerounderdepths.shtml>; <https://bulbapedia.bulbagarden.net/wiki/Carmine> (via web.archive.org/web/2024id_ or 2025id_); <https://bulbapedia.bulbagarden.net/wiki/Kieran> (via web.archive.org/web/2024id_ or 2025id_).

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Terapagos | 85 | Tera Shift | none | Stellar | Tera Starstorm, Zen Headbutt, Earth Power, Water Pulse |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

Boss rules modelled: HP ×4; Sp. Atk ×0.9; Terastallizes before turn 1.

**Not modelled:** The raid-style barrier (shield) that only Terastallized attacks break, and the barrier removing our Tera, are not modelled: the result is an upper bound.

**Not modelled:** Carmine is scripted to lose by the end of the first phase and Kieran then joins; modelled as one ally slot fed Carmine's Sinistcha then Kieran's team.

**Not modelled:** Serebii says it changes to Psychic then Water type after each barrier; not modelled (Normal-type Stellar Form throughout).

## Ally: Carmine, then Kieran

Controlled by the same AI as the foes; replacements come from this party, in order.

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Sinistcha | 75 | Hospitality | none | — | Matcha Gotcha, Life Dew, Shadow Ball, Rage Powder |
| Hydrapple | 82 | Supersweet Syrup | none | — | Syrup Bomb, Fickle Beam, Dragon Cheer, Body Press |
| Dragonite | 80 | Multiscale | none | — | Hurricane, Thunder, Extreme Speed, Breaking Swipe |
| Porygon-Z | 81 | Adaptability | none | — | Hyper Beam, Shadow Ball, Thunderbolt, Ice Beam |
| Grimmsnarl | 81 | Prankster | none | — | Sucker Punch, Spirit Break, Reflect, Light Screen |
| Incineroar | 81 | Intimidate | none | — | Flare Blitz, Darkest Lariat, Fake Out, Brick Break |

## Battle plan

- **Lead:** Iron Hands, beside Carmine, then Kieran.
- **Party order (faint replacements):** Iron Hands → Skeledirge → Azumarill → Sylveon → Gholdengo → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** Iron Hands → Tera Fighting, on its first move.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: as above.

## Expected win rate

Adopted plan (`report`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 200/200 (100.0%) | 98.1%–100.0% | 9.3 | 2.67 | 2.02 | Terapagos: Tera Starstorm -> Iron Hands (96.5); Terapagos: Earth Power -> Skeledirge (86.5) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 5.2 | 0.08 | 0.64 | Terapagos: Tera Starstorm -> Sinistcha (86.5); Terapagos: Tera Starstorm -> Iron Hands (45) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 3.8 | 0 | 0.01 | Terapagos: Tera Starstorm -> Sinistcha (74); Terapagos: Zen Headbutt -> Sinistcha (2.5) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 3.2 | 0.01 | 0.01 | Terapagos: Tera Starstorm -> Sinistcha (63); Terapagos: Earth Power -> Sinistcha (0.5) |

Same plan against an AI that always picks its best-damage move: Lv70 100.0%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (100.0%) our Pokémon most often fall to: `Terapagos: Tera Starstorm -> Iron Hands` 96.5 per 100, `Terapagos: Earth Power -> Skeledirge` 86.5 per 100, `Terapagos: Tera Starstorm -> Sinistcha` 75.5 per 100.
