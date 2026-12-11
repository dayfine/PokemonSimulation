# Scarlet / Violet (Gen 9) boss-battle simulator

Runs SV boss battles on Pokémon Showdown `gen9` under GamePilot's battle script: each Pokémon repeats
its first usable move, switches only on a faint, heals below a set HP fraction, and Terastallizes one
named member once. Singles, doubles and multi battles (an NPC ally in our second slot, refilled from
its own party) are modelled; see [the SV boss plans](../../docs/battles/sv/README.md) for the model,
rosters and results.

| File | Responsibility |
|---|---|
| `sim.cjs` | One battle: team building, slot ownership, our policy, foe and ally AI, boss HP multipliers and boosts. |
| `run.cjs` | CLI: fights × levels × N battles for the adopted plan, the report's plan or a named alternate. |
| `write_docs.cjs` | Writes the per-boss plan pages and the summary table from `results.json`. |
| `test/*.test.cjs` | Formats, reproducibility, multi slots, HP multipliers. |

```sh
npm ci --omit=optional --prefix engines/sv-showdown
npm test --prefix engines/sv-showdown
node engines/sv-showdown/run.cjs --fights lacey,kieran_champion --levels 70,80 --n 200
```

`SV_AI_BEST` sets how often the foe and ally AI take their best-damage move (default 0.7).
