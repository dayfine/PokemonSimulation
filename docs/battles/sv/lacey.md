# Lacey (BB Elite Four, Fairy)

Stage: Indigo Disk. Format: **doubles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii League Club battles (rematch): "Battle Type: Double Battle" for all four BB Elite Four; SI/Nintendo Life BB Elite Four guides: "they are all double battles".

Sources: <https://bulbapedia.bulbagarden.net/wiki/Lacey> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/blueberryelitefour.shtml>; <https://www.serebii.net/scarletviolet/leagueclubbattles.shtml>; <https://videogames.si.com/guides/pokemon-scarlet-violet-dlc-elite-four>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Whimsicott | 78 | Prankster | Focus Sash | — | Light Screen, Tailwind, Energy Ball, Moonblast |
| Granbull | 78 | Intimidate | Expert Belt | — | Play Rough, Fire Punch, Ice Punch, Stomping Tantrum |
| Primarina | 79 | Liquid Voice | Throat Spray | — | Hyper Voice, Moonblast, Ice Beam, Shadow Ball |
| Slowbro-Galar | 79 | Quick Draw | Sitrus Berry | — | Shell Side Arm, Psychic, Flamethrower, Ice Beam |
| Alcremie | 79 | Sweet Veil | Leftovers | — | Decorate, Recover, Giga Drain, Alluring Voice |
| Excadrill | 80 | Mold Breaker | Assault Vest | Fairy | Tera Blast, Iron Head, Rock Tomb, High Horsepower |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Battle plan

- **Lead:** Skeledirge (left) and Gholdengo (right).
- **Party order (faint replacements):** Skeledirge → Gholdengo → Iron Hands → Sylveon → Azumarill → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Gholdengo: Make It Rain > Shadow Ball > Flash Cannon > Recover — spread, no target
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: Gholdengo Make It Rain + Skeledirge, Azumarill third. Adopted alternate `sk_gh` over the report's plan (see below).

## Expected win rate

Adopted plan (`sk_gh`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 147/200 (73.5%) | 67.0%–79.1% | 8.7 | 2.59 | 4.42 | Excadrill: Iron Head -> Sylveon (58); Excadrill: High Horsepower -> Gholdengo (50) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 6.7 | 1.55 | 1.59 | Excadrill: High Horsepower -> Gholdengo (58); Excadrill: High Horsepower -> Skeledirge (24.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 5.1 | 0.58 | 0.63 | Excadrill: High Horsepower -> Gholdengo (49.5); Excadrill: High Horsepower -> Skeledirge (10) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 4.3 | 0.13 | 0.1 | Excadrill: High Horsepower -> Gholdengo (8.5); Excadrill: High Horsepower -> Skeledirge (1) |

Same plan against an AI that always picks its best-damage move: Lv70 60.5%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (73.5%) our Pokémon most often fall to: `Excadrill: Iron Head -> Sylveon` 58 per 100, `Excadrill: High Horsepower -> Gholdengo` 50 per 100, `Primarina: Shadow Ball -> Skeledirge` 47 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 53.0% | 100.0% | 100.0% | 100.0% |
| gh_ih | 65.0% | 100.0% | 100.0% | 100.0% |
| sk_gh (adopted) | 73.5% | 100.0% | 100.0% | 100.0% |
| gh_sb_sk | 53.0% | 100.0% | 100.0% | 100.0% |
