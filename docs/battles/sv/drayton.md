# Drayton (BB Elite Four, Dragon)

Stage: Indigo Disk. Format: **doubles**. Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Serebii League Club battles (rematch): "Battle Type: Double Battle" for all four BB Elite Four; SI/Nintendo Life BB Elite Four guides: "they are all double battles".

Sources: <https://bulbapedia.bulbagarden.net/wiki/Drayton> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/blueberryelitefour.shtml>; <https://www.serebii.net/scarletviolet/leagueclubbattles.shtml>; <https://videogames.si.com/guides/pokemon-scarlet-violet-dlc-elite-four>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Dragonite | 78 | Multiscale | Yache Berry | — | Extreme Speed, Thunder Punch, Ice Spinner, Tailwind |
| Flygon | 78 | Levitate | Life Orb | — | Earthquake, Stone Edge, Fire Punch, Breaking Swipe |
| Haxorus | 79 | Mold Breaker | Focus Sash | — | Earthquake, Breaking Swipe, Iron Head, Dragon Dance |
| Sceptile | 79 | Unburden | Weakness Policy | — | Dragon Cheer, Leaf Storm, X-Scissor, Acrobatics |
| Kingdra | 79 | Swift Swim | Expert Belt | — | Rain Dance, Ice Beam, Hydro Pump, Hurricane |
| Archaludon | 80 | Stamina | Assault Vest | Dragon | Electro Shot, Draco Meteor, Flash Cannon, Snarl |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

Note: Archaludon knows Dragon Pulse in the first battle and Draco Meteor in rematches; Bulbapedia lists Draco Meteor in the table, so Draco Meteor is modelled (the harder case).

## Battle plan

- **Lead:** Sylveon (left) and Azumarill (right).
- **Party order (faint replacements):** Sylveon → Azumarill → Iron Hands → Skeledirge → Gholdengo → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Azumarill: Play Rough > Liquidation > Ice Punch > Belly Drum — aims at the left-most live foe
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: Sylveon Hyper Voice + Azumarill Play Rough, Iron Hands third.

## Expected win rate

Adopted plan (`report`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 129/200 (64.5%) | 57.7%–70.8% | 8.8 | 2.71 | 4.7 | Kingdra: Hydro Pump -> Skeledirge (51.5); Dragonite: Thunder Punch -> Azumarill (48.5) |
| 80 | 198/200 (99.0%) | 96.4%–99.7% | 7.7 | 2.65 | 2.79 | Sceptile: Leaf Storm -> Azumarill (89); Haxorus: Iron Head -> Sylveon (80) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 6.2 | 2.09 | 1.68 | Sceptile: Leaf Storm -> Azumarill (81); Haxorus: Iron Head -> Sylveon (38) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 5 | 1.51 | 0.98 | Sceptile: Leaf Storm -> Azumarill (48); Haxorus: Iron Head -> Sylveon (20.5) |

Same plan against an AI that always picks its best-damage move: Lv70 21.0%, Lv80 98.5%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (64.5%) our Pokémon most often fall to: `Kingdra: Hydro Pump -> Skeledirge` 51.5 per 100, `Dragonite: Thunder Punch -> Azumarill` 48.5 per 100, `Haxorus: Iron Head -> Sylveon` 47.5 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 64.5% | 99.0% | 100.0% | 100.0% |
| sy_ih | 31.0% | 94.0% | 100.0% | 100.0% |
| sy_az_liq | 64.5% | 99.0% | 100.0% | 100.0% |
| sy_gh | 31.5% | 98.0% | 100.0% | 100.0% |
