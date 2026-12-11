# Scarlet/Violet late-game boss plans

Answer: with the proposed fixed team (Skeledirge, Iron Hands, Sylveon, Gholdengo, Azumarill, Annihilape),
and GamePilot's battle script repeating one move per Pokémon, how often does each remaining Paldea,
Teal Mask, Indigo Disk and Mochi Mayhem boss fall, at team levels 70, 80, 90 and 100?

Verdict: **keep the six.** Every fight wins at least 99.5% at its planned level (bold in the table) and
100% from Lv90. Five fights use a plan other than the report's (lead order or a Tera); no move or member
change was needed. The fights that set the levelling target are Mochi Mayhem's Nemona and Pecharunt
(98% at Lv80 with the adopted plans; Lv90 to be safe against a best-damage AI) and the four BB Elite
Four doubles (Lv80+).

Each boss has a battle plan in this folder (`<fight>.md`): format and sources, verified roster, lead and
party order, move order per member, Tera, healing, win rate by level with intervals, the moves that KO us
most often, and the alternates tested. These are model results, not console measurements.

## Summary (adopted plan, 200 battles per cell, foe AI best-damage 70%)

Planned level, in bold: Lv70 for Paldea (the report levels to about 75 before the Elite Four), Lv80 for
the Teal Mask after the credits, Lv100 for the Indigo Disk and Mochi Mayhem (the report levels to 100
before the Indigo Disk).

<!-- summary:start -->
| Boss | Stage | Format | Plan | Lv70 | Lv80 | Lv90 | Lv100 |
|---|---|---|---|---:|---:|---:|---:|
| [Ryme (Montenevera Gym)](ryme.md) | Paldea | doubles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Tulip (Alfornada Gym)](tulip.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Grusha (Glaseado Gym)](grusha.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Rika (Elite Four)](rika.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Poppy (Elite Four)](poppy.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Larry (Elite Four)](larry.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Hassel (Elite Four)](hassel.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Top Champion Geeta](geeta.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Champion Nemona (final, after the Champion Assessment)](nemona_champion.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Arven (Poco Path, Path of Legends finale)](arven_final.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Penny (Starfall Street finale, Naranja/Uva Academy)](penny_final.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [AI Sada (Zero Lab, Scarlet)](ai_sada.md) | Paldea | singles | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [AI Turo (Zero Lab, Violet)](ai_turo.md) | Paldea | singles | report | **99.5%** | 100.0% | 100.0% | 100.0% |
| [Area Zero station 1: wild Glimmora with Nemona](az_glimmora.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Area Zero station 2 (Scarlet): wild Scream Tail with Penny](az_screamtail.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Area Zero station 2 (Violet): wild Iron Bundle with Penny](az_ironbundle.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Area Zero station 3 (Scarlet): wild Great Tusk with Arven](az_greattusk.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Area Zero station 3 (Violet): wild Iron Treads with Arven](az_irontreads.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Zero Lab (Scarlet): wild Great Tusk with Nemona](az_lab_greattusk.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Zero Lab (Violet): wild Iron Treads with Nemona](az_lab_irontreads.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Zero Lab (Scarlet): wild Brute Bonnet with Penny](az_lab_brutebonnet.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Zero Lab (Violet): wild Iron Hands with Penny](az_lab_ironhands.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Zero Lab (Scarlet): wild Flutter Mane with Arven](az_lab_fluttermane.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Zero Lab (Violet): wild Iron Jugulis with Arven](az_lab_ironjugulis.md) | Paldea | multi | report | **100.0%** | 100.0% | 100.0% | 100.0% |
| [Carmine (Loyalty Plaza, Teal Mask finale)](carmine_plaza.md) | Teal Mask | singles | report | 100.0% | **100.0%** | 100.0% | 100.0% |
| [Kieran (4th battle, Loyalty Plaza)](kieran_plaza.md) | Teal Mask | singles | report | 100.0% | **100.0%** | 100.0% | 100.0% |
| [Kieran (5th battle, Dreaded Den, Teal Mask final)](kieran_den.md) | Teal Mask | singles | report | 100.0% | **100.0%** | 100.0% | 100.0% |
| [Ogerpon (Dreaded Den, four masks in a row)](ogerpon.md) | Teal Mask | singles | report | 99.5% | **100.0%** | 100.0% | 100.0% |
| [Titanic Okidogi (Teal Mask, with Carmine)](titan_okidogi.md) | Teal Mask | multi | report | 100.0% | **100.0%** | 100.0% | 100.0% |
| [Titanic Munkidori (Teal Mask, with Carmine)](titan_munkidori.md) | Teal Mask | multi | gh_tera | 98.5% | **100.0%** | 100.0% | 100.0% |
| [Titanic Fezandipiti (Teal Mask, with Carmine)](titan_fezandipiti.md) | Teal Mask | multi | report | 100.0% | **100.0%** | 100.0% | 100.0% |
| [Crispin (BB Elite Four, Fire)](crispin.md) | Indigo Disk | doubles | report | 87.5% | 100.0% | 100.0% | **100.0%** |
| [Amarys (BB Elite Four, Steel)](amarys.md) | Indigo Disk | doubles | report | 81.0% | 100.0% | 100.0% | **100.0%** |
| [Lacey (BB Elite Four, Fairy)](lacey.md) | Indigo Disk | doubles | sk_gh | 73.5% | 100.0% | 100.0% | **100.0%** |
| [Drayton (BB Elite Four, Dragon)](drayton.md) | Indigo Disk | doubles | report | 64.5% | 99.0% | 100.0% | **100.0%** |
| [BB League Champion Kieran](kieran_champion.md) | Indigo Disk | doubles | sy_ih_tera | 87.5% | 99.5% | 100.0% | **100.0%** |
| [Kieran with Terapagos (Area Zero Underdepths)](terapagos_kieran.md) | Indigo Disk | singles | report | 100.0% | 100.0% | 100.0% | **100.0%** |
| [Terapagos Stellar Form (wild, with Carmine then Kieran)](terapagos_stellar.md) | Indigo Disk | multi | report | 100.0% | 100.0% | 100.0% | **100.0%** |
| [Arven and Penny (Mochi Mayhem, with Kieran)](arven_penny.md) | Mochi Mayhem | multi | report | 100.0% | 100.0% | 100.0% | **100.0%** |
| [Nemona (Mochi Mayhem, Loyalty Plaza)](nemona_mochi.md) | Mochi Mayhem | singles | ih_lead | 20.5% | 98.0% | 100.0% | **100.0%** |
| [Pecharunt (Mochi Mayhem, Loyalty Plaza)](pecharunt.md) | Mochi Mayhem | singles | gh_tera_steel | 81.5% | 98.0% | 100.0% | **100.0%** |
<!-- summary:end -->

### Plan changes against the report

| Fight | Report plan | Adopted | Effect |
|---|---|---|---|
| Pecharunt | Gholdengo Shadow Ball lead, Skeledirge second | Same, plus **Gholdengo Tera Steel** on its first move | Lv80: 76.5% → 98.0%. Pecharunt's Shadow Ball is super effective on Ghost-type Gholdengo; Tera Steel removes that |
| Nemona (Mochi Mayhem) | Skeledirge or Sylveon lead | **Iron Hands lead**, then Azumarill, Sylveon, Skeledirge | Lv80: 38.5% → 98.0%. Lycanroc's Stone Edge and Kommo-o's Earthquake beat a Skeledirge lead |
| Titanic Munkidori | Gholdengo Shadow Ball | Same, plus **Gholdengo Tera Steel** | Lv70: 94.5% → 98.5% (Munkidori's Shadow Ball) |
| Lacey | Gholdengo Make It Rain + Skeledirge | **Skeledirge left, Gholdengo (Make It Rain) right**, then Iron Hands | Lv70: 53.0% → 73.5%; 100% from Lv80 either way |
| Champion Kieran | Sylveon Hyper Voice + Iron Hands Drain Punch | Same, plus **Sylveon Tera Fairy** on its first move | Lv70: 78.0% → 87.5%; 100% from Lv80 either way |

Two report details hold up in the model and are worth keeping in mind: Tulip's lead Farigiraf is Normal
type, so Skeledirge's slot-1 Shadow Ball does nothing until its 15 PP run out (the script only moves on
for 0 PP or a disabled move); the fight still wins 100% but takes about 28 turns and 8–9 Hyper Potions at
Lv70. Larry's Staraptor is immune to Rage Fist and Shadow Ball for the same reason.

## Model

Engine: [`engines/sv-showdown/`](../../../engines/sv-showdown/) on Pokémon Showdown 0.11.11 (`gen9`),
the same pinned dependency as the FRLG adapter. Inputs: [`bosses.json`](../../../data/games/sv/battles/bosses.json)
(rosters, formats, sources), [`team.json`](../../../data/games/sv/battles/team.json) and
[`plans.json`](../../../data/games/sv/battles/plans.json). Results: [`results.json`](results.json).

```sh
npm ci --omit=optional --prefix engines/sv-showdown
node engines/sv-showdown/run.cjs --fights pecharunt --levels 70,80,90,100 --n 200   # adopted plan
node engines/sv-showdown/run.cjs --fights pecharunt --variant report                 # the report's plan
node engines/sv-showdown/write_docs.cjs                                              # rewrite these pages
```

Our side follows the script, not optimal play:

- Each of our actives uses the first move in its plan order that has PP and is not disabled. It does not
  move on when the move has no effect (immunity).
- Switch only when a Pokémon faints; the next in plan order comes in.
- 10 Hyper Potions (120 HP); one goes on an active below 35% HP and takes its turn. SV allows bag items
  in trainer and boss battles. No status cures, no revives.
- Tera once per battle, on a named member's first move, when the plan says so.
- Levels 70/80/90/100 for all six; IVs 31; 252 HP and 252 in the attacking stat; Adamant or Modest; the
  report's held items and abilities; no PP Ups. Each fight starts at full HP and PP.

Formats:

- **singles**: one active per side.
- **doubles** (Ryme, the BB Elite Four, Champion Kieran): Showdown doubles, both of our slots ours.
  Single-target moves aim at the left-most live foe; spread moves (Hyper Voice, Make It Rain) hit both.
  If the target faints first the move goes to the other foe, as in the game. None of our slot-1 moves
  hits the ally (no Earthquake, Discharge, Surf).
- **multi** (Area Zero wild Paradox fights, the Titanic Loyal Three, Terapagos Stellar Form, Arven and
  Penny in Mochi Mayhem): Showdown doubles with slot ownership. Our slot is `a`; the NPC ally's slot is
  `b` and is refilled only from the ally's own party (real teams from Bulbapedia). Against one wild
  Pokémon, a placeholder fills foe slot `b` and faints before turn 1 (Showdown rejects a one-Pokémon
  doubles side). Against Arven and Penny, each foe trainer refills its own slot. A slot whose trainer has
  nobody left stays empty. We lose when all six of ours faint, whatever the ally has left.

Foe and ally AI: 70% of the time the move and target with the highest expected damage (spread moves
counted on every target, ally hits subtracted); otherwise a random sensible move (no status on a statused
target, no screen or weather already up). Fake Out on a Pokémon's first turn, Protect-like moves 20% in
doubles and 10% in singles, Helping Hand, Rage Powder and Dragon Cheer as random picks. A boss's ace
with a Tera type Terastallizes on its first move. The always-best-damage AI (`SV_AI_BEST=1`) gives the
second figure on each plan page; under it only Mochi Mayhem Nemona falls below 95% at Lv80 (78.5%), and
every fight is 100% from Lv90.

Not modelled (named on the affected pages): Ryme's audience cheers; the Terapagos Stellar Form barrier
that only Terastallized attacks break and its type changes (Serebii says Normal, then Psychic, then
Water), so that fight's figure is an upper bound; trainer IVs, EVs and natures (unknown: IV 31, EV 0,
Hardy assumed); EXP and levelling inside a fight. The Paradise Protection Protocol after AI Sada/Turo is
fought with the save's own Koraidon/Miraidon, not this team, and is not simulated. Drayton's Terarium-only
trial battles do not allow this team and are out of scope.

## Rosters: verified, with discrepancies from the report

Rosters, levels, abilities, items, moves and Tera types come from Bulbapedia's trainer pages through the
Wayback Machine (`web.archive.org/web/2024id_/` or `2025id_/`), and from Serebii where Bulbapedia was
missing (Grusha) or to confirm a format. Bulbapedia shows an empty move slot as "Curse" with type "???";
those slots are dropped. Each plan page lists its sources.

Confirmed as the report had them: Ryme (doubles, Toxtricity Tera Ghost, Lv41–42), Tulip (Florges Tera
Psychic, Lv44–45), Grusha (Altaria Tera Ice, Lv47–48), Rika (Clodsire Tera Ground, Lv57–58), Poppy
(Tinkaton Tera Steel, Lv58–59), Larry (Flamigo Tera Flying, Lv59–60), Hassel (Baxcalibur Tera Dragon,
Lv60–61), Geeta (Espathra lead, Glimmora Tera Rock, Lv61–62), Nemona (Lycanroc lead, Meowscarada Tera
Grass, Lv65–66), AI Sada and AI Turo (singles, Lv66–67), the four BB Elite Four (doubles, Lv77–80, teams
as listed), Champion Kieran (doubles, Hydrapple Lv82 Tera Fighting), Ogerpon Lv70 with four masks,
Pecharunt Lv88.

Corrections and additions:

| Report | Verified | Source |
|---|---|---|
| Loyal Three Lv70 | **Lv85** after The Way Home (Lv70 is Carmine's level); 4× HP; +2 Def (Okidogi), Sp. Def (Munkidori) or Speed (Fezandipiti) at the start; Ogerpon's cheer gives +1 to both allies once | Bulbapedia Titan Pokémon |
| Loyal Three "titan style, Carmine as ally" | 2 vs 1 Multi Battle with Carmine (Morpeko with Focus Sash, Swadloon, Mightyena, Sinistcha, Lv70) | Bulbapedia Titan Pokémon, Carmine; thonky |
| Ogerpon masks listed Teal first | Order is Hearthflame, Wellspring, Cornerstone, Teal, as four battles "with no interruptions"; each Terastallizes at once | Bulbapedia Ogerpon (game); thonky |
| Terapagos "singles, then multi with Kieran", Normal in both forms | First Kieran's Terapagos alone (Lv85, 2× HP, Tera Shell); then wild Stellar Form (Lv85, 4× HP, Sp. Atk ×0.9, Tera Starstorm) with Carmine as ally, then Kieran; Serebii says it turns Psychic then Water after each barrier, which would let Shadow Ball and Rage Fist land | Serebii Area Zero Underdepths; Bulbapedia Kieran, Carmine |
| Pecharunt: plan says nothing on HP | Boss has 2× HP; moves Nasty Plot, Toxic, Malignant Chain, Shadow Ball | Serebii Mochi Mayhem |
| Mochi Mayhem "Mochi-controlled friends, Lv80s; low risk" | Nemona Lv86–87 (Kommo-o, Milotic, Meowscarada Tera Dark): the hardest fight for this team; Arven and Penny are a 2 vs 2 Multi Battle beside Kieran (Lv82–85) | Bulbapedia Nemona, Arven; Serebii Mochi Mayhem |
| Paradise Protection Protocol "Lv72 Tera Dragon" | Lv72 Koraidon (Heat Rock) / Miraidon (Terrain Extender); Serebii shows Tera Fighting / Electric. Not this team's fight | Serebii The Way Home |
| Area Zero multi battles "low risk" | Confirmed: wild Glimmora, Scream Tail/Iron Bundle, Great Tusk/Iron Treads at Lv62 and Brute Bonnet/Iron Hands, Flutter Mane/Iron Jugulis, Great Tusk/Iron Treads at Lv64, each 2 vs 1 with Nemona, Penny or Arven | Bulbapedia Area Zero |
| Not in the report | Arven's Path of Legends finale (Mabosstiff Tera Dark, Lv58–63) and Penny's Starfall Street finale (Sylveon Tera Fairy, Lv62–63): both 100% at Lv70 | Bulbapedia Arven, Penny |

BB Elite Four format: Serebii's League Club page lists all four rematches as "Double Battle", and the
SI and Nintendo Life BB Elite Four guides say every BB Elite Four battle is a double battle. Champion
Kieran: Bulbapedia, "the only Champion whose Championship match with the player is a Double Battle".
Ryme: Bulbapedia and Serebii, "a Double Battle". AI Sada/Turo: Serebii, "Single Battle".

### Learnsets (Showdown `data/learnsets`, gen9 entries)

All 24 proposed moves are learnable in SV: Skeledirge Torch Song (level), Shadow Ball and Earth Power
(TM), Slack Off (Fuecoco egg move); Iron Hands Drain Punch, Thunder Punch, Close Combat (TM), Belly Drum
(level 84); Sylveon Hyper Voice and Shadow Ball (TM), Moonblast (level 50), Calm Mind (TM); Gholdengo
Shadow Ball and Flash Cannon (TM), Make It Rain (level 56), Recover (level 42), Nasty Plot (TM);
Azumarill Liquidation, Play Rough and Ice Punch (TM), Superpower (level 50), Belly Drum (Azurill egg
move); Annihilape Rage Fist (level 35), Drain Punch and Close Combat (TM), Bulk Up (TM). Abilities:
Pixilate is Sylveon's hidden ability; Huge Power is one of Azumarill's two regular abilities (not hidden).

## Recommended team

Unchanged from the report: Skeledirge @ Shell Bell, Iron Hands @ Punching Glove, Sylveon (Pixilate) @
Metronome, Gholdengo @ Leftovers, Azumarill (Huge Power) @ Mystic Water, Annihilape @ Leftovers, with
the slot-1 moves in `team.json`. Level 80 before the Teal Mask and the BB Elite Four already wins
at least 99%; Mochi Mayhem wants 90 (or 80 with the adopted plans), and 100 leaves every fight at 100%
in the model. The script needs one feature the plans use: Tera on a named member's first move (Pecharunt,
Titanic Munkidori, Champion Kieran, both Terapagos fights).
