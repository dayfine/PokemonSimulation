'use strict';
/* CLI: node run.cjs --fights ryme,tulip --levels 70,80,90,100 --n 200 [--plans plans.json] [--variant name] --out results.json */
const fs = require('fs');
const path = require('path');
const {runFight} = require('./sim.cjs');

const ROOT = path.join(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data', 'games', 'sv', 'battles');
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i >= 0 ? process.argv[i + 1] : d; };

const bosses = JSON.parse(fs.readFileSync(path.join(DATA, 'bosses.json'), 'utf8'));
const team = JSON.parse(fs.readFileSync(path.join(DATA, 'team.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(arg('plans', path.join(DATA, 'plans.json')), 'utf8'));

/** The plan for a fight: defaults, then the fight's plan, then an optional named variant. */
// variant: undefined = the adopted plan (the report's unless the fight names an `adopt` variant),
// 'report' = the report's plan, otherwise a named alternate.
function planFor(id, variant) {
  const fight = plans.fights[id] || {};
  const base = {...plans.defaults, ...fight};
  const name = variant === undefined || variant === null ? fight.adopt : variant === 'report' ? null : variant;
  const v = name ? fight.variants && fight.variants[name] : null;
  if (name && !v) throw new Error(`unknown variant ${name} for ${id}`);
  const p = {...base, ...(v || {})};
  const rest = plans.defaults.order.filter(m => !p.order.includes(m));
  return {...p, order: [...p.order, ...rest]};
}

function summarize(id, level, plan, n, seed0) {
  const agg = {fight: id, level, n, wins: 0, turns: 0, items: 0, faints: 0, ko: {}, lossFoesLeft: 0};
  for (let i = 0; i < n; i++) {
    const r = runFight({boss: bosses[id], team, plan, level, seed: seed0 + i});
    agg.wins += r.win; agg.turns += r.turns; agg.faints += r.ourFainted.length;
    agg.items += Object.values(r.used).reduce((a, b) => a + b, 0);
    if (!r.win) agg.lossFoesLeft += r.foesLeft;
    for (const k of r.koBy) { const key = `${k.by} -> ${k.ours}`; agg.ko[key] = (agg.ko[key] || 0) + 1; }
  }
  const top = Object.entries(agg.ko).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => ({ko: k, per100: +(100 * v / n).toFixed(1)}));
  return {fight: id, level, n, win: agg.wins / n, wins: agg.wins, avgTurns: +(agg.turns / n).toFixed(1),
    avgItems: +(agg.items / n).toFixed(2), avgFaints: +(agg.faints / n).toFixed(2), topKOs: top};
}

if (require.main === module) {
  const fights = (arg('fights', Object.keys(bosses).join(','))).split(',');
  const levels = arg('levels', '70,80,90,100').split(',').map(Number);
  const n = Number(arg('n', 200));
  const variant = arg('variant', null);
  const out = [];
  for (const id of fights) {
    if (!bosses[id]) throw new Error(`unknown fight ${id}`);
    const plan = planFor(id, variant);
    for (const level of levels) {
      const s = summarize(id, level, plan, n, 1000 + level * 7919);
      s.variant = variant || plans.fights[id].adopt || 'report';
      out.push(s);
      console.log(`${id.padEnd(20)} ${s.variant.padEnd(14)} Lv${level} win ${(100 * s.win).toFixed(1).padStart(5)}%  turns ${s.avgTurns}  items ${s.avgItems}  faints ${s.avgFaints}  ${s.topKOs.slice(0, 2).map(k => `${k.ko} ${k.per100}`).join('; ')}`);
    }
  }
  const o = arg('out', null);
  if (o) fs.writeFileSync(o, JSON.stringify(out, null, 1));
}
module.exports = {planFor, summarize, bosses, team, plans};
