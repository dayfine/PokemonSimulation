# Nemona (Mochi Mayhem, Loyalty Plaza)

Stage: Mochi Mayhem. Format: **singles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii Mochi Mayhem: "Kieran says he will hold them off while you battle with Nemona" (single battle).

Sources: <https://bulbapedia.bulbagarden.net/wiki/Nemona> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/mochimayhem.shtml>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Lycanroc | 86 | Sand Rush | none | — | Accelerock, Drill Run, Stone Edge, Stealth Rock |
| Kommo-o | 86 | Soundproof | none | — | Clangorous Soul, Drain Punch, Thunder Punch, Earthquake |
| Goodra | 86 | Sap Sipper | none | — | Dragon Pulse, Muddy Water, Ice Beam, Sludge Bomb |
| Milotic | 86 | Competitive | none | — | Draining Kiss, Surf, Ice Beam, Mud Shot |
| Pawmot | 86 | Volt Absorb | none | — | Double Shock, Close Combat, Ice Punch, Quick Attack |
| Meowscarada | 87 | Overgrow | none | Dark | Flower Trick, Thunder Punch, Shadow Claw, Play Rough |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Battle plan

- **Lead:** Iron Hands.
- **Party order (faint replacements):** Iron Hands → Azumarill → Sylveon → Skeledirge → Gholdengo → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.

Why: Report (Mochi Mayhem): Sylveon or Skeledirge, slot 1. Adopted alternate `ih_lead` over the report's plan (see below).

## Expected win rate

Adopted plan (`ih_lead`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 41/200 (20.5%) | 15.5%–26.6% | 25.9 | 8.51 | 5.39 | Kommo-o: Earthquake -> Iron Hands (72.5); Kommo-o: Thunder Punch -> Azumarill (47.5) |
| 80 | 196/200 (98.0%) | 95.0%–99.2% | 21.4 | 7.97 | 2.6 | Goodra: Dragon Pulse -> Iron Hands (49.5); Goodra: Sludge Bomb -> Azumarill (45.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 12.1 | 2.71 | 0.18 | Milotic: Surf -> Iron Hands (5.5); Pawmot: Double Shock -> Azumarill (5) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 9.4 | 0.52 | 0.09 | Pawmot: Close Combat -> Iron Hands (2.5); Meowscarada: Play Rough -> Iron Hands (1.5) |

Same plan against an AI that always picks its best-damage move: Lv70 0.5%, Lv80 78.5%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (20.5%) our Pokémon most often fall to: `Kommo-o: Earthquake -> Iron Hands` 72.5 per 100, `Kommo-o: Thunder Punch -> Azumarill` 47.5 per 100, `Goodra: Sludge Bomb -> Azumarill` 46 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 1.0% | 38.5% | 97.0% | 100.0% |
| az_lead | 17.0% | 91.5% | 100.0% | 100.0% |
| ih_lead (adopted) | 20.5% | 98.0% | 100.0% | 100.0% |
| az_lead_tera | 18.5% | 88.0% | 99.5% | 100.0% |
| sy_lead | 0.5% | 41.0% | 98.5% | 100.0% |
