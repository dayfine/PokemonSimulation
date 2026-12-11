# Pecharunt (Mochi Mayhem, Loyalty Plaza)

Stage: Mochi Mayhem. Format: **singles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii Mochi Mayhem: boss battle against Pecharunt alone, "HP Calculation: *2".

Sources: <https://www.serebii.net/scarletviolet/mochimayhem.shtml>; <https://bulbapedia.bulbagarden.net/wiki/Pecharunt_(Pokémon)> (via web.archive.org/web/2024id_ or 2025id_).

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Pecharunt | 88 | Poison Puppeteer | none | (Poison when caught) | Nasty Plot, Toxic, Malignant Chain, Shadow Ball |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

Boss rules modelled: HP ×2.

Note: Tera Poison and Timid nature are from the caught Pecharunt (Serebii); the boss does not Terastallize in the model.

## Battle plan

- **Lead:** Gholdengo.
- **Party order (faint replacements):** Gholdengo → Skeledirge → Iron Hands → Sylveon → Azumarill → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up
- **Tera:** Gholdengo → Tera Steel, on its first move.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.

Why: Report: Gholdengo Shadow Ball, Skeledirge second. Adopted alternate `gh_tera_steel` over the report's plan (see below).

## Expected win rate

Adopted plan (`gh_tera_steel`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 163/200 (81.5%) | 75.5%–86.3% | 5.6 | 0.85 | 1.7 | Pecharunt: Shadow Ball -> Gholdengo (45.5); Pecharunt: Shadow Ball -> Skeledirge (31.5) |
| 80 | 196/200 (98.0%) | 95.0%–99.2% | 3.2 | 0.1 | 0.36 | Pecharunt: Shadow Ball -> Gholdengo (14); Pecharunt: Shadow Ball -> Skeledirge (6.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 2 | 0 | 0 | — |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 2 | 0 | 0 | — |

Same plan against an AI that always picks its best-damage move: Lv70 98.0%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (81.5%) our Pokémon most often fall to: `Pecharunt: Shadow Ball -> Gholdengo` 45.5 per 100, `Pecharunt: Shadow Ball -> Skeledirge` 31.5 per 100, `Pecharunt: Malignant Chain -> Iron Hands` 29.5 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 40.0% | 76.5% | 100.0% | 100.0% |
| gh_tera_steel (adopted) | 81.5% | 98.0% | 100.0% | 100.0% |
| sk_shadowball | 52.0% | 85.0% | 99.5% | 100.0% |
| sk_sb_tera | 67.5% | 88.0% | 99.0% | 99.5% |
| an_lead | 48.0% | 79.0% | 98.5% | 99.5% |
| az_lead | 34.5% | 68.5% | 94.5% | 99.5% |
