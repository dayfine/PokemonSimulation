'use strict';
const test = require('node:test');
const assert = require('node:assert');
const {runFight} = require('../sim.cjs');
const {planFor, bosses, team, summarize} = require('../run.cjs');

const run = (id, level, seed = 1) => runFight({boss: bosses[id], team, plan: planFor(id), level, seed});

test('every boss has a format, sources and a known plan', () => {
  for (const [id, b] of Object.entries(bosses)) {
    assert.ok(['singles', 'doubles', 'multi'].includes(b.format), id);
    assert.ok(b.sources.length && b.format_source, id);
    assert.ok(planFor(id).order.length === 6, id);
  }
});

// Showdown stamps each turn with wall-clock seconds (`|t:|<unix time>`); only those lines may differ.
const withoutClock = log => log.filter(l => !l.startsWith('|t:|'));

test('the same seed reproduces a battle', () => {
  for (const id of ['grusha', 'lacey', 'titan_okidogi', 'arven_penny']) {
    assert.deepStrictEqual(withoutClock(run(id, 80, 7).log), withoutClock(run(id, 80, 7).log), id);
  }
});

test('doubles put two of ours on the field; multi puts the ally in slot b', () => {
  const d = run('ryme', 70).log.filter(l => l.startsWith('|switch|p1')).slice(0, 4).join('\n');
  assert.match(d, /p1a: Sylveon/); assert.match(d, /p1b: Skeledirge/);
  const m = run('titan_okidogi', 70).log;
  assert.ok(m.some(l => /^\|switch\|p1b: Morpeko/.test(l)), 'Carmine leads in slot b');
  assert.ok(m.some(l => /^\|faint\|p2b: Placeholder/.test(l)), 'the 2 vs 1 placeholder leaves before turn 1');
});

test('boss HP multipliers apply (Pecharunt x2, Titanic Okidogi x4)', () => {
  for (const [id, k] of [['pecharunt', 2], ['titan_okidogi', 4]]) {
    const plain = {...bosses[id], hp_mult: undefined};
    const base = runFight({boss: plain, team, plan: planFor(id), level: 100, seed: 3}).foeMaxHp[0];
    const boss = runFight({boss: bosses[id], team, plan: planFor(id), level: 100, seed: 3}).foeMaxHp[0];
    assert.strictEqual(boss, Math.floor(base * k), id);
  }
});

test('the adopted plans win at Lv100', () => {
  for (const id of ['geeta', 'kieran_champion', 'pecharunt']) assert.ok(summarize(id, 100, planFor(id), 20, 1).win >= 0.95, id);
});
