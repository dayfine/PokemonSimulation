# BB League Champion Kieran

Stage: Indigo Disk. Format: **doubles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Bulbapedia Kieran: "Kieran is the only Champion whose Championship match with the player is a Double Battle".

Sources: <https://bulbapedia.bulbagarden.net/wiki/Kieran> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/blueberryelitefour.shtml>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Dragonite | 80 | Multiscale | Expert Belt | — | Breaking Swipe, Hurricane, Extreme Speed, Thunder |
| Politoed | 80 | Drizzle | Wacan Berry | — | Ice Beam, Helping Hand, Weather Ball, Psychic |
| Porygon-Z | 81 | Adaptability | Life Orb | — | Hyper Beam, Shadow Ball, Thunderbolt, Ice Beam |
| Grimmsnarl | 81 | Prankster | Focus Sash | — | Reflect, Light Screen, Spirit Break, Sucker Punch |
| Incineroar | 81 | Intimidate | Sitrus Berry | — | Darkest Lariat, Flare Blitz, Fake Out, Brick Break |
| Hydrapple | 82 | Supersweet Syrup | Assault Vest | Fighting | Fickle Beam, Tera Blast, Earth Power, Gyro Ball |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Battle plan

- **Lead:** Sylveon (left) and Iron Hands (right).
- **Party order (faint replacements):** Sylveon → Iron Hands → Skeledirge → Gholdengo → Azumarill → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** Sylveon → Tera Fairy, on its first move.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: Sylveon Hyper Voice + Iron Hands Drain Punch. Adopted alternate `sy_ih_tera` over the report's plan (see below).

## Expected win rate

Adopted plan (`sy_ih_tera`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 175/200 (87.5%) | 82.2%–91.4% | 7.7 | 2.23 | 3.5 | Politoed: Psychic -> Iron Hands (54.5); Porygon-Z: Shadow Ball -> Skeledirge (44.5) |
| 80 | 199/200 (99.5%) | 97.2%–99.9% | 6.4 | 1.38 | 2.12 | Politoed: Psychic -> Iron Hands (46.5); Porygon-Z: Shadow Ball -> Skeledirge (37.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 4.9 | 0.88 | 0.9 | Porygon-Z: Hyper Beam -> Iron Hands (59.5); Politoed: Psychic -> Iron Hands (8.5) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 4.6 | 0.71 | 0.51 | Porygon-Z: Hyper Beam -> Iron Hands (43); Grimmsnarl: Spirit Break -> Iron Hands (5) |

Same plan against an AI that always picks its best-damage move: Lv70 90.5%, Lv80 99.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (87.5%) our Pokémon most often fall to: `Politoed: Psychic -> Iron Hands` 54.5 per 100, `Porygon-Z: Shadow Ball -> Skeledirge` 44.5 per 100, `Incineroar: Flare Blitz -> Gholdengo` 36.5 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 78.0% | 100.0% | 100.0% | 100.0% |
| sy_az | 79.0% | 99.5% | 100.0% | 100.0% |
| sy_gh | 78.5% | 100.0% | 100.0% | 100.0% |
| sy_ih_tera (adopted) | 87.5% | 99.5% | 100.0% | 100.0% |
