# Arven and Penny (Mochi Mayhem, with Kieran)

Stage: Mochi Mayhem. Format: **multi** (ally: Kieran). Planned level: Lv100; adopted plan wins 100.0% there.

Format source: Bulbapedia Arven "Fourth battle": "Arven joins Penny in a Multi Battle against the player and Kieran during Mochi Mayhem" (2 vs 2, each trainer one slot).

Sources: <https://bulbapedia.bulbagarden.net/wiki/Arven> (via web.archive.org/web/2024id_ or 2025id_); <https://bulbapedia.bulbagarden.net/wiki/Penny> (via web.archive.org/web/2024id_ or 2025id_); <https://www.serebii.net/scarletviolet/mochimayhem.shtml>.

## Opponent

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Greedent | 82 | Cheek Pouch | none | — | Bullet Seed, Body Slam, Psychic Fangs, High Horsepower |
| Cloyster | 82 | Skill Link | none | — | Rock Blast, Icicle Spear, Liquidation, Light Screen |
| Mabosstiff | 83 | Intimidate | none | — | Crunch, Psychic Fangs, Fire Fang, Play Rough |

Second foe trainer (slot b):

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Umbreon | 84 | Synchronize | none | — | Dark Pulse, Quick Attack, Baby-Doll Eyes, Psychic |
| Leafeon | 84 | Leaf Guard | none | — | Leaf Blade, Quick Attack, Baby-Doll Eyes, X-Scissor |
| Sylveon | 85 | Cute Charm | none | — | Moonblast, Quick Attack, Baby-Doll Eyes, Shadow Ball |

Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.

## Ally: Kieran

Controlled by the same AI as the foes; replacements come from this party, in order.

| Pokémon | Lv | Ability | Item | Tera | Moves |
|---|---:|---|---|---|---|
| Poliwrath | 85 | Water Absorb | Wacan Berry | — | Close Combat, Belly Drum, Liquidation, Ice Punch |
| Dragonite | 85 | Multiscale | Expert Belt | — | Breaking Swipe, Hurricane, Extreme Speed, Thunder |
| Porygon-Z | 86 | Adaptability | Life Orb | — | Hyper Beam, Shadow Ball, Thunderbolt, Ice Beam |
| Grimmsnarl | 86 | Prankster | Focus Sash | — | Reflect, Light Screen, Spirit Break, Sucker Punch |
| Incineroar | 86 | Intimidate | Sitrus Berry | — | Darkest Lariat, Flare Blitz, Fake Out, Brick Break |
| Hydrapple | 87 | Supersweet Syrup | Assault Vest | — | Fickle Beam, Tera Blast, Earth Power, Gyro Ball |

## Battle plan

- **Lead:** Sylveon, beside Kieran.
- **Party order (faint replacements):** Sylveon → Skeledirge → Iron Hands → Gholdengo → Azumarill → Annihilape.
- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):
  - Sylveon: Hyper Voice > Moonblast > Shadow Ball > Calm Mind — spread, no target
  - Skeledirge: Torch Song > Shadow Ball > Earth Power > Slack Off — aims at the left-most live foe
  - Iron Hands: Drain Punch > Thunder Punch > Close Combat > Belly Drum — aims at the left-most live foe
  - Gholdengo: Shadow Ball > Make It Rain > Flash Cannon > Recover — aims at the left-most live foe
  - Azumarill: Liquidation > Play Rough > Ice Punch > Belly Drum — aims at the left-most live foe
  - Annihilape: Rage Fist > Drain Punch > Close Combat > Bulk Up — aims at the left-most live foe
- **Tera:** none.
- **Healing:** bag items are allowed in SV trainer and boss battles. 10 Hyper Potions (120 HP); use one on an active of ours below 35% HP (it takes that Pokémon's turn). No status cures.
- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.

Why: Report (Mochi Mayhem): Sylveon or Skeledirge, slot 1.

## Expected win rate

Adopted plan (`report`), 200 battles per level, foe AI best-damage 70%:

| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |
|---:|---:|---:|---:|---:|---:|---|
| 70 | 200/200 (100.0%) | 98.1%–100.0% | 7.7 | 1.41 | 1.17 | Leafeon: Leaf Blade -> Poliwrath (66); Sylveon: Moonblast -> Dragonite (51.5) |
| 80 | 200/200 (100.0%) | 98.1%–100.0% | 6.6 | 1.09 | 0.43 | Leafeon: Leaf Blade -> Poliwrath (69); Sylveon: Moonblast -> Dragonite (37.5) |
| 90 | 200/200 (100.0%) | 98.1%–100.0% | 4.6 | 0.21 | 0.01 | Leafeon: Leaf Blade -> Poliwrath (66.5); Mabosstiff: Psychic Fangs -> Poliwrath (12.5) |
| 100 | 200/200 (100.0%) | 98.1%–100.0% | 4.1 | 0.01 | 0 | Leafeon: Leaf Blade -> Poliwrath (67.5); Mabosstiff: Psychic Fangs -> Poliwrath (11) |

Same plan against an AI that always picks its best-damage move: Lv70 100.0%, Lv80 100.0%, Lv90 100.0%, Lv100 100.0%.

## Risky turns

At Lv70 (100.0%) our Pokémon most often fall to: `Leafeon: Leaf Blade -> Poliwrath` 66 per 100, `Sylveon: Moonblast -> Dragonite` 51.5 per 100, `Mabosstiff: Crunch -> Skeledirge` 21 per 100.
