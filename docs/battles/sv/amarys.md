# Amarys (BB Elite Four, Steel)

Stage: Indigo Disk. Format: **doubles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii League Club battles (rematch): "Battle Type: Double Battle" for all four BB Elite Four; SI/Nintendo Life BB Elite Four guides: "they are all double battles".

Sources: <https://bulbapedia.bulbagarden.net/wiki/Amarys> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/blueberryelitefour.shtml>; <https://www.serebii.net/scarletviolet/leagueclubbattles.shtml>; <https://videogames.si.com/guides/pokemon-scarlet-violet-dlc-elite-four>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Skarmory | 78 | Sturdy | Rocky Helmet | — | Stealth Rock, Whirlwind, Body Press, Dual Wingbeat |
| Dugtrio-Alola | 78 | Tangling Hair | Focus Sash | — | Earthquake, Sucker Punch, Iron Head, Stone Edge |
| Scizor | 79 | Technician | Occa Berry | — | Bullet Punch, Trailblaze, Pounce, Aerial Ace |
| Reuniclus | 79 | Magic Guard | Leftovers | — | Trick Room, Protect, Energy Ball, Psychic |
| Empoleon | 79 | Torrent | Mystic Water | — | Ice Beam, Hydro Pump, Flash Cannon, Grass Knot |
| Metagross | 80 | Clear Body | Expert Belt | Steel | Hard Press, Ice Punch, Zen Headbutt, Brick Break |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Battle plan

- **Lead:** Skeledirge (left) and Iron Hands (right).
- **Party order (faint replacements):** Skeledirge → Iron Hands → Azumarill → Sylveon → Gholdengo → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: Skeledirge + Iron Hands, Azumarill third.

## Expected win rate

Adopted plan (`report`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 162/200 (81.0%) | 75.0%–85.8% | 9.8 | 3.91 | 4.29 | Reuniclus: Psychic -> Iron Hands (46); Dugtrio: Earthquake -> Skeledirge (45) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 7.6 | 3.28 | 1.83 | Reuniclus: Psychic -> Iron Hands (53.5); Empoleon: Hydro Pump -> Skeledirge (41) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 6.1 | 1.99 | 0.91 | Empoleon: Hydro Pump -> Skeledirge (39); Metagross: Zen Headbutt -> Iron Hands (22.5) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 5 | 0.94 | 0.18 | Empoleon: Hydro Pump -> Skeledirge (7.5); Metagross: Zen Headbutt -> Iron Hands (5.5) |

Same plan against an AI that always picks its best-damage move: Lv70 48.5%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (81.0%) our Pokémon most often fall to: `Reuniclus: Psychic -> Iron Hands` 46 per 100, `Dugtrio: Earthquake -> Skeledirge` 45 per 100, `Scizor: Aerial Ace -> Skeledirge` 39.5 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 81.0% | 100.0% | 100.0% | 100.0% |
| az_sk | 71.5% | 100.0% | 100.0% | 100.0% |
| sk_az | 64.5% | 100.0% | 100.0% | 100.0% |
