'use strict';
/*
 * Writes docs/battles/sv/<fight>.md (one battle plan per boss) and the summary table between the
 * markers in docs/battles/sv/README.md, from data/games/sv/battles/*.json and
 * docs/battles/sv/results.json. Run: node engines/sv-showdown/write_docs.cjs
 */
const fs = require('fs');
const path = require('path');
const {planFor, bosses, team, plans} = require('./run.cjs');
const {D} = require('./sim.cjs');

const ROOT = path.join(__dirname, '..', '..');
const DOCS = path.join(ROOT, 'docs', 'battles', 'sv');
const results = JSON.parse(fs.readFileSync(path.join(DOCS, 'results.json'), 'utf8'));
const LEVELS = [70, 80, 90, 100];
const NAME = Object.fromEntries(Object.entries(team.members).map(([k, m]) => [k, m.species]));

/** Planned level: the report levels to about 75 for Paldea and to 100 before the Indigo Disk. */
const STAGE = {
  ryme: 'Paldea', tulip: 'Paldea', grusha: 'Paldea', rika: 'Paldea', poppy: 'Paldea', larry: 'Paldea', hassel: 'Paldea',
  geeta: 'Paldea', nemona_champion: 'Paldea', arven_final: 'Paldea', penny_final: 'Paldea', ai_sada: 'Paldea', ai_turo: 'Paldea',
  carmine_plaza: 'Teal Mask', kieran_plaza: 'Teal Mask', kieran_den: 'Teal Mask', ogerpon: 'Teal Mask',
  titan_okidogi: 'Teal Mask', titan_munkidori: 'Teal Mask', titan_fezandipiti: 'Teal Mask',
  crispin: 'Indigo Disk', amarys: 'Indigo Disk', lacey: 'Indigo Disk', drayton: 'Indigo Disk', kieran_champion: 'Indigo Disk',
  terapagos_kieran: 'Indigo Disk', terapagos_stellar: 'Indigo Disk',
  arven_penny: 'Mochi Mayhem', nemona_mochi: 'Mochi Mayhem', pecharunt: 'Mochi Mayhem'};
for (const id of Object.keys(bosses)) if (id.startsWith('az_')) STAGE[id] = 'Paldea';
const PLANNED = {'Paldea': 70, 'Teal Mask': 80, 'Indigo Disk': 100, 'Mochi Mayhem': 100};

function wilson(k, n) {
  const z = 1.96, p = k / n, d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
const pct = x => `${(100 * x).toFixed(1)}%`;
const run = (id, variant, ai, level) => results.runs.find(r => r.fight === id && r.variant === variant && r.ai === ai && r.level === level);
const adoptedName = id => plans.fights[id].adopt || 'report';

function moveCell(m) { return m.moves.join(', '); }
function foeTable(list) {
  const rows = list.map(p => `| ${p.species} | ${p.level} | ${p.ability} | ${p.item || 'none'} | ${p.tera || (p.tera_when_caught ? `(${p.tera_when_caught} when caught)` : '—')} | ${moveCell(p)} |`);
  return ['| Pokémon | Lv | Ability | Item | Tera | Moves |', '|---|---:|---|---|---|---|', ...rows].join('\n');
}

function planLines(id, plan, boss) {
  const doubles = boss.format !== 'singles';
  const lines = [];
  const lead = boss.format === 'doubles' ? `${NAME[plan.order[0]]} (left) and ${NAME[plan.order[1]]} (right)`
    : boss.format === 'multi' ? `${NAME[plan.order[0]]}, beside ${boss.partner.trainer}` : NAME[plan.order[0]];
  lines.push(`- **Lead:** ${lead}.`);
  lines.push(`- **Party order (faint replacements):** ${plan.order.map(m => NAME[m]).join(' → ')}.`);
  lines.push('- **Move order per member** (the script repeats the first; it moves on only when that move has no PP or is disabled):');
  for (const m of plan.order) {
    const mv = (plan.moves && plan.moves[m]) || team.members[m].moves;
    const first = D.moves.get(mv[0]);
    const tgt = !doubles ? '' : ['allAdjacentFoes', 'allAdjacent'].includes(first.target) ? ' — spread, no target' : ' — aims at the left-most live foe';
    lines.push(`  - ${NAME[m]}: ${mv.join(' > ')}${tgt}`);
  }
  lines.push(`- **Tera:** ${plan.tera ? `${NAME[plan.tera.member]} → Tera ${team.members[plan.tera.member].tera}, on its first move${plan.tera.turn > 1 ? ` from turn ${plan.tera.turn}` : ''}` : 'none'}.`);
  lines.push(`- **Healing:** bag items are allowed in SV trainer and boss battles. ${plan.heal.count} Hyper Potions (120 HP); use one on an active of ours below ${Math.round(100 * plan.heal.below)}% HP (it takes that Pokémon's turn). No status cures.`);
  if (doubles) lines.push('- **Doubles targeting:** single-target moves aim at the left-most live foe; if that foe faints before the move, Showdown (like the game) moves it to the other foe. None of our slot-1 moves hits the ally.');
  return lines.join('\n');
}

function resultTable(id, variant, ai) {
  const rows = LEVELS.map(L => {
    const r = run(id, variant, ai, L);
    if (!r) return null;
    const [lo, hi] = wilson(r.wins, r.n);
    const ko = r.topKOs.slice(0, 2).map(k => `${k.ko} (${k.per100})`).join('; ') || '—';
    return `| ${L} | ${r.wins}/${r.n} (${pct(r.win)}) | ${pct(lo)}–${pct(hi)} | ${r.avgTurns} | ${r.avgItems} | ${r.avgFaints} | ${ko} |`;
  }).filter(Boolean);
  return ['| Our level | Wins | 95% Wilson | Turns | Potions | Our faints | Most frequent KOs of ours (per 100 battles) |',
    '|---:|---:|---:|---:|---:|---:|---|', ...rows].join('\n');
}

function riskyText(id) {
  const v = adoptedName(id);
  const low = LEVELS.map(L => run(id, v, 'mixed', L)).find(r => r && r.win < 1) || run(id, v, 'mixed', 70);
  const ko = low.topKOs.slice(0, 3).map(k => `\`${k.ko}\` ${k.per100} per 100`).join(', ');
  return ko ? `At Lv${low.level} (${pct(low.win)}) our Pokémon most often fall to: ${ko}.` : `No Pokémon of ours fainted at Lv${low.level}.`;
}

function writeFight(id) {
  const b = bosses[id];
  const plan = planFor(id);
  const v = adoptedName(id);
  const stage = STAGE[id], planned = PLANNED[stage];
  const at = run(id, v, 'mixed', planned);
  const out = [];
  out.push(`# ${b.name}`, '');
  out.push(`Stage: ${stage}${b.version ? ` (${b.version} only)` : ''}. Format: **${b.format}**${b.format === 'multi' ? ` (ally: ${b.partner.trainer})` : ''}. Planned level: Lv${planned}; adopted plan wins ${pct(at.win)} there.`, '');
  out.push(`Format source: ${b.format_source}.`, '');
  out.push('Sources: ' + b.sources.map(s => s.startsWith('http') ? `<${s.split(' ')[0]}>${s.includes(' ') ? ' ' + s.slice(s.indexOf(' ') + 1) : ''}` : s).join('; ') + '.', '');
  out.push('## Opponent', '');
  out.push(foeTable(b.foes));
  if (b.foe2) out.push('', 'Second foe trainer (slot b):', '', foeTable(b.foe2));
  out.push('', 'Foe IVs 31, EVs 0, Hardy unless stated (sources do not give them). The ace with a Tera type Terastallizes on its first move.');
  const extra = [];
  if (b.hp_mult) extra.push(`HP ×${b.hp_mult}`);
  if (b.spa_mult) extra.push(`Sp. Atk ×${b.spa_mult}`);
  if (b.start_boosts) extra.push(`starts at ${Object.entries(b.start_boosts).map(([k, s]) => `+${s} ${k}`).join(', ')}`);
  if (b.cheer) extra.push(`first time one of ours ends a turn below half HP: +${b.cheer.stages} ${b.cheer.stat} to both allies`);
  if (b.tera_at_start) extra.push('Terastallizes before turn 1');
  if (extra.length) out.push('', `Boss rules modelled: ${extra.join('; ')}.`);
  for (const n of b.notes || []) out.push('', `Note: ${n}`);
  for (const n of b.unmodelled || []) out.push('', `**Not modelled:** ${n}`);
  if (b.partner) {
    out.push('', `## Ally: ${b.partner.trainer}`, '', 'Controlled by the same AI as the foes; replacements come from this party, in order.', '', foeTable(b.partner.team));
  }
  out.push('', '## Battle plan', '', planLines(id, plan, b));
  out.push('', `Why: ${plans.fights[id].why}.${v !== 'report' ? ` Adopted alternate \`${v}\` over the report's plan (see below).` : ''}`);
  out.push('', '## Expected win rate', '', `Adopted plan (\`${v}\`), 200 battles per level, foe AI best-damage 70%:`, '', resultTable(id, v, 'mixed'));
  const best = LEVELS.map(L => run(id, v, 'best', L)).filter(Boolean);
  if (best.length) out.push('', `Same plan against an AI that always picks its best-damage move: ${best.map(r => `Lv${r.level} ${pct(r.win)}`).join(', ')}.`);
  out.push('', '## Risky turns', '', riskyText(id));
  const vars = Object.keys(plans.fights[id].variants || {});
  if (vars.length) {
    out.push('', '## Alternates tested', '', '| Plan | Lv70 | Lv80 | Lv90 | Lv100 |', '|---|---:|---:|---:|---:|');
    for (const name of ['report', ...vars]) {
      const cells = LEVELS.map(L => { const r = run(id, name, 'mixed', L); return r ? pct(r.win) : '—'; });
      const desc = name === 'report' ? 'report' : `${name}${name === v ? ' (adopted)' : ''}`;
      out.push(`| ${desc} | ${cells.join(' | ')} |`);
    }
  }
  fs.writeFileSync(path.join(DOCS, `${id}.md`), out.join('\n') + '\n');
  return {id, b, v, planned, at};
}

function summary(rows) {
  const out = ['| Boss | Stage | Format | Plan | Lv70 | Lv80 | Lv90 | Lv100 |', '|---|---|---|---|---:|---:|---:|---:|'];
  for (const {id, b, v, planned} of rows) {
    const cells = LEVELS.map(L => {
      const r = run(id, v, 'mixed', L);
      const s = pct(r.win);
      return L === planned ? `**${s}**` : s;
    });
    out.push(`| [${b.name}](${id}.md) | ${STAGE[id]} | ${b.format} | ${v} | ${cells.join(' | ')} |`);
  }
  return out.join('\n');
}

const order = Object.keys(STAGE).sort((a, b) => ['Paldea', 'Teal Mask', 'Indigo Disk', 'Mochi Mayhem'].indexOf(STAGE[a]) - ['Paldea', 'Teal Mask', 'Indigo Disk', 'Mochi Mayhem'].indexOf(STAGE[b]));
const rows = order.map(writeFight);
const readme = path.join(DOCS, 'README.md');
const text = fs.readFileSync(readme, 'utf8');
const [a, b] = ['<!-- summary:start -->', '<!-- summary:end -->'];
fs.writeFileSync(readme, text.slice(0, text.indexOf(a) + a.length) + '\n' + summary(rows) + '\n' + text.slice(text.indexOf(b)));
console.log(`wrote ${rows.length} plans`);
