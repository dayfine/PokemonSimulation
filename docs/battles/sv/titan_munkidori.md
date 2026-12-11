# Titanic Munkidori (Teal Mask, with Carmine)

Stage: Teal Mask. Format: **multi** (ally: Carmine). Planned level: Lv80; adopted plan wins 100.0% there.

Format source: Bulbapedia Titan Pokémon: "Carmine will join the player to help fight the Titanic Loyal Three"; thonky: "Double battle, with Carmine as your partner" (2 allies vs 1 titan).

Sources: <https://bulbapedia.bulbagarden.net/wiki/Titan_Pokémon> (via web.archive.org/web/2024id_ or 2025id_).

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Munkidori | 85 | Toxic Chain | none | — | Psychic, Sludge Wave, Shadow Ball, Nasty Plot |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

Boss rules modelled: HP ×4; starts at +2 spd; first time one of ours ends a turn below half HP: +1 spa to both allies.

Note: Lv85 after The Way Home (the report said Lv70: that is Carmine's level). Four times normal HP, +2 to one stat at the start; the first time our Pokémon ends a turn below half HP Ogerpon cheers +1 for both allies (Bulbapedia).

## Ally: Carmine

Controlled by the same AI as the foes; replacements come from this party, in order.

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Morpeko | 70 | Hunger Switch | Focus Sash | — | Aura Wheel, Lash Out, Thunder Wave, Seed Bomb |
| Swadloon | 70 | Chlorophyll | none | — | Bug Buzz, Sticky Web, Energy Ball, Trailblaze |
| Mightyena | 70 | Intimidate | none | — | Crunch, Howl, Take Down, Fire Fang |
| Sinistcha | 70 | Hospitality | Occa Berry | — | Matcha Gotcha, Shadow Ball, Foul Play, Stun Spore |

## Battle plan

- **Lead:** Gholdengo, beside Carmine.
- **Party order (faint replacements):** Gholdengo → Skeledirge → Iron Hands → Sylveon → Azumarill → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** Gholdengo → Tera Steel, on its first move.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report: Gholdengo Shadow Ball for the Loyal Three. Adopted alternate `gh_tera` over the report's plan (see below).

## Expected win rate

Adopted plan (`gh_tera`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 197/200 (98.5%) | 95.7%–99.5% | 5.8 | 0.06 | 0.1 | Munkidori: Sludge Wave -> Morpeko (89); Munkidori: Sludge Wave -> Swadloon (80) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 5.2 | 0.01 | 0 | Munkidori: Sludge Wave -> Morpeko (88); Munkidori: Sludge Wave -> Swadloon (85.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 4.6 | 0 | 0 | Munkidori: Sludge Wave -> Morpeko (90.5); Munkidori: Sludge Wave -> Swadloon (85) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 4 | 0 | 0 | Munkidori: Sludge Wave -> Morpeko (83); Munkidori: Sludge Wave -> Swadloon (75) |

Same plan against an AI that always picks its best-damage move: Lv70 100.0%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (98.5%) our Pokémon most often fall to: `Munkidori: Sludge Wave -> Morpeko` 89 per 100, `Munkidori: Sludge Wave -> Swadloon` 80 per 100, `Munkidori: Sludge Wave -> Mightyena` 40 per 100.

## Alternates tested

| Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---:|---:|---:|---:|
| report | 94.5% | 98.5% | 100.0% | 100.0% |
| sk_lead | 88.5% | 88.5% | 97.5% | 100.0% |
| an_lead | 97.5% | 100.0% | 100.0% | 100.0% |
| gh_tera (adopted) | 98.5% | 100.0% | 100.0% | 100.0% |
