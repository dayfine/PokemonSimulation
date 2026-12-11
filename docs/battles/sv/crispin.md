# Crispin (BB Elite Four, Fire)

Stage: Indigo Disk. Format: **doubles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii League Club battles (rematch): "Battle Type: Double Battle" for all four BB Elite Four; SI/Nintendo Life BB Elite Four guides: "they are all double battles".

Sources: <https://bulbapedia.bulbagarden.net/wiki/Crispin> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/blueberryelitefour.shtml>; <https://www.serebii.net/scarletviolet/leagueclubbattles.shtml>; <https://videogames.si.com/guides/pokemon-scarlet-violet-dlc-elite-four>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Rotom-Heat | 77 | Levitate | Rocky Helmet | — | Will-O-Wisp, Overheat, Thunderbolt, Hex |
| Talonflame | 77 | Flame Body | Focus Sash | — | Sunny Day, Brave Bird, Flare Blitz, Roost |
| Exeggutor | 78 | Harvest | Sitrus Berry | — | Leech Seed, Psyshock, Protect, Solar Beam |
| Camerupt | 78 | Solid Rock | Expert Belt | — | Earth Power, Heat Wave, Ancient Power, Zen Headbutt |
| Magmortar | 78 | Flame Body | Passho Berry | — | Psychic, Thunderbolt, Heat Wave, Sunny Day |
| Blaziken | 79 | Speed Boost | Assault Vest | Fire | Stone Edge, Focus Blast, Temper Flare, Shadow Claw |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Battle plan

- **Lead:** Azumarill (left) and Iron Hands (right).
- **Party order (faint replacements):** Azumarill → Iron Hands → Skeledirge → Sylveon → Gholdengo → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: Azumarill Liquidation + Iron Hands.

## Expected win rate

Adopted plan (`report`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 175/200 (87.5%) | 82.2%–91.4% | 9.2 | 2.91 | 3.21 | Rotom: Thunderbolt -> Azumarill (63); Blaziken: Stone Edge -> Skeledirge (47) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 6.8 | 1.13 | 1.55 | Rotom: Thunderbolt -> Azumarill (56); Exeggutor: Solar Beam -> Azumarill (40.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 7.2 | 2.19 | 0.89 | Exeggutor: Solar Beam -> Azumarill (61); Rotom: Thunderbolt -> Azumarill (6.5) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 5.8 | 1.68 | 0.54 | Exeggutor: Solar Beam -> Azumarill (30.5); Camerupt: Earth Power -> Iron Hands (15.5) |

Same plan against an AI that always picks its best-damage move: Lv70 75.5%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (87.5%) our Pokémon most often fall to: `Rotom: Thunderbolt -> Azumarill` 63 per 100, `Blaziken: Stone Edge -> Skeledirge` 47 per 100, `Magmortar: Psychic -> Iron Hands` 35 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 87.5% | 100.0% | 100.0% | 100.0% |
| az_sy | 56.5% | 99.5% | 100.0% | 100.0% |
| az_gh | 81.0% | 99.5% | 100.0% | 100.0% |
