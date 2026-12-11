'use strict';
/*
 * Scarlet/Violet boss battles under GamePilot's battle policy, on Pokémon Showdown gen9.
 *
 * Formats:
 *   singles  one active per side.
 *   doubles  Showdown doubles; both player slots are ours.
 *   multi    Showdown doubles with slot ownership: player slot a is ours, slot b is the NPC ally's
 *            (replacements come from that trainer's own party). The foe side is either one wild
 *            Pokémon (2 vs 1: a placeholder in foe slot b faints before turn 1, because Showdown
 *            rejects a one-Pokémon doubles side) or two trainers, slot a and slot b each with
 *            their own party (2 vs 2).
 *
 * Our policy (the script's, not optimal play): each of our actives uses the first move in its
 * plan order that has PP and is not disabled; single-target moves aim at the left-most live foe;
 * switch only when a Pokémon faints (next in plan order); use a healing item on an active below
 * the plan's HP fraction while the bag lasts (the item takes that active's turn); Terastallize
 * one named member once, on its first move or from a given turn.
 */
const path = require('path');
const {Battle, Dex} = require('pokemon-showdown');

const D = Dex.mod('gen9');
const STATS = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'];
const evs = e => Object.fromEntries(STATS.map(s => [s, (e && e[s]) || 0]));
const ivs = n => Object.fromEntries(STATS.map(s => [s, n]));
const HEAL = {potion: 20, superpotion: 60, hyperpotion: 120, maxpotion: Infinity};

// Foe AI. Bosses: 70% the move and target with the highest expected damage, otherwise a random
// sensible move. Fake Out on a Pokémon's first turn; Protect-like moves 20% (doubles) or 10%.
const AI_BEST = Number(process.env.SV_AI_BEST || 0.7);
const PROTECT = new Set(['protect', 'spikyshield', 'detect', 'kingsshield', 'banefulbunker', 'silktrap', 'endure']);
const STATUS_ON_CLEAN = new Set(['toxic', 'willowisp', 'thunderwave', 'spore', 'sleeppowder', 'yawn', 'stunspore', 'glare', 'leechseed']);
const ABILITY_IMMUNE = {levitate: 'Ground', flashfire: 'Fire', waterabsorb: 'Water', stormdrain: 'Water', dryskin: 'Water',
  voltabsorb: 'Electric', lightningrod: 'Electric', motordrive: 'Electric', sapsipper: 'Grass', eartheater: 'Ground', wellbakedbody: 'Fire'};

function rng32(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

function moveType(user, move) {
  if (move.id === 'hypervoice' && user.hasAbility('pixilate')) return 'Fairy';
  if (move.id === 'ivycudgel') return user.species.types[1] || 'Grass';
  if (move.id === 'terablast' && user.terastallized) return user.terastallized;
  return move.type;
}

function effectiveness(battle, user, target, move) {
  const type = moveType(user, move);
  if (!target.runImmunity(type)) return 0;
  const ab = target.getAbility().id;
  if (ABILITY_IMMUNE[ab] === type && !user.hasAbility('moldbreaker')) return 0;
  if (target.hasAbility('terashell') && target.hp === target.maxhp) return 0.5;
  return 2 ** target.runEffectiveness({...move, type});
}

function expectedDamage(battle, user, target, move) {
  if (!move.basePower || move.category === 'Status' || !target || target.fainted) return 0;
  let bp = move.basePower;
  if (move.id === 'ragefist') bp = Math.min(350, 50 + 50 * (user.timesAttacked || 0));
  const eff = effectiveness(battle, user, target, move);
  const type = moveType(user, move);
  const stab = user.hasType(type) ? 1.5 : 1;
  const [a, d] = move.category === 'Physical' ? ['atk', 'def'] : ['spa', 'spd'];
  const acc = move.accuracy === true ? 1 : move.accuracy / 100;
  return bp * stab * eff * acc * user.getStat(a, false, true) / Math.max(1, target.getStat(d, false, true));
}

function usableMoves(pokemon, reqActive) {
  return pokemon.moveSlots.map((s, i) => ({slot: s, i, move: D.moves.get(s.id),
    disabled: reqActive ? !!(reqActive.moves[i] && reqActive.moves[i].disabled) : !!s.disabled}))
    .filter(x => x.slot.pp > 0 && !x.disabled);
}

function live(list) { return list.filter(p => p && !p.fainted && p.hp > 0); }

function sensible(battle, user, x, foes, allies) {
  const id = x.move.id;
  if (x.move.category !== 'Status') return true;
  if (STATUS_ON_CLEAN.has(id)) return foes.some(f => !f.status && !(id === 'leechseed' && f.volatiles.leechseed));
  if (['reflect', 'lightscreen', 'tailwind', 'auroraveil', 'stealthrock', 'stickyweb'].includes(id)) {
    const cond = id === 'stealthrock' || id === 'stickyweb' ? foes[0] && foes[0].side.sideConditions[id] : user.side.sideConditions[id];
    return !cond;
  }
  if (id === 'trickroom') return !battle.field.pseudoWeather.trickroom;
  if (['sunnyday', 'raindance', 'sandstorm', 'snowscape'].includes(id)) return battle.field.weather !== D.moves.get(id).weather;
  if (['helpinghand', 'ragepowder', 'followme', 'dragoncheer', 'decorate'].includes(id)) return allies.length > 0;
  if (id === 'rest') return user.hp < user.maxhp / 2;
  if (['recover', 'roost', 'slackoff', 'moonlight', 'lifedew'].includes(id)) return user.hp < user.maxhp * 0.6;
  if (PROTECT.has(id) || id === 'fakeout') return false; // handled separately
  return true;
}

// Pick a move index and target for an AI-controlled active (foe or NPC ally).
function aiChoice(battle, user, reqActive, foes, allies, rand, doubles) {
  const usable = usableMoves(user, reqActive);
  if (!usable.length) return {i: 0, target: 1};
  const fake = usable.find(x => x.move.id === 'fakeout');
  if (fake && user.activeMoveActions === 0) return {i: fake.i, target: pickTarget(battle, user, foes, fake.move, rand)};
  const prot = usable.find(x => PROTECT.has(x.move.id) && x.move.id !== 'endure');
  const last = user.lastMove && PROTECT.has(user.lastMove.id);
  if (prot && !last && rand() < (doubles ? 0.2 : 0.1)) return {i: prot.i};
  if (rand() < AI_BEST) {
    let best = null;
    for (const x of usable) {
      if (x.move.category === 'Status') continue;
      const spread = ['allAdjacentFoes', 'allAdjacent'].includes(x.move.target);
      if (spread) {
        const hit = foes.filter(f => f && !f.fainted);
        let d = hit.reduce((s, f) => s + expectedDamage(battle, user, f, x.move), 0) * (hit.length > 1 ? 0.75 : 1);
        if (x.move.target === 'allAdjacent') d -= allies.reduce((s, a) => s + expectedDamage(battle, user, a, x.move), 0) * 0.75;
        if (!best || d > best.d) best = {i: x.i, d};
      } else {
        for (const f of foes) {
          if (!f || f.fainted) continue;
          const d = expectedDamage(battle, user, f, x.move) * (f.hp <= expectedDamage(battle, user, f, x.move) / 3 ? 1.2 : 1);
          if (!best || d > best.d) best = {i: x.i, d, target: f};
        }
      }
    }
    if (best && best.d > 0) return {i: best.i, target: best.target ? slotOf(best.target) : undefined};
  }
  const ok = usable.filter(x => x.move.id !== 'fakeout' && !PROTECT.has(x.move.id) && sensible(battle, user, x, foes, allies)
    && (x.move.category === 'Status' || foes.some(f => f && !f.fainted && effectiveness(battle, user, f, x.move) > 0)));
  const pool = ok.length ? ok : usable;
  const x = pool[Math.floor(rand() * pool.length)];
  return {i: x.i, target: pickTarget(battle, user, foes, x.move, rand)};
}

// A move whose target became fixed mid-battle (Tera Starstorm in Stellar Form) takes no target.
function stripTarget(c) { return c.replace(/^(move \d+) -?\d( terastallize)?$/, '$1$2'); }
function slotOf(p) { return p.position + 1; }
function pickTarget(battle, user, foes, move, rand) {
  const l = foes.filter(f => f && !f.fainted);
  if (!l.length) return 1;
  return slotOf(l[Math.floor(rand() * l.length)]);
}
function needsTarget(move, doubles, user) {
  if (move.id === 'terastarstorm' && user && user.species.name === 'Terapagos-Stellar') return false;
  return doubles && ['normal', 'any', 'adjacentFoe', 'adjacentAlly', 'adjacentAllyOrSelf'].includes(move.target);
}

function buildMember(m, level) {
  return {name: m.name || m.species, species: m.species, level, ability: m.ability, item: m.item || '', nature: m.nature || 'Hardy',
    evs: evs(m.evs), ivs: ivs(m.iv === undefined ? 31 : m.iv), moves: m.moves.slice(0, 4), teraType: m.tera || undefined, gender: ''};
}

function npc(m) { return buildMember({...m, iv: 31}, m.level); }

/** Run one battle. Returns a result record. */
function runFight({boss, team, plan, level, seed}) {
  const format = boss.format;
  const doubles = format !== 'singles';
  const rand = rng32(seed * 2654435761 + 12345);
  const order = plan.order;
  const ours = order.map(id => {
    const m = team.members[id];
    const moves = (plan.moves && plan.moves[id]) || m.moves;
    return {...buildMember({...m, moves}, level), _id: id, _order: moves.map(x => D.moves.get(x).id)};
  });
  const ally = (boss.partner && boss.partner.team || []).map(npc);
  // Player side party and slot ownership.
  let p1team, p1owner;
  if (format === 'multi') {
    p1team = [ours[0], ally[0], ...ours.slice(1), ...ally.slice(1)];
    p1owner = [0, 1, ...ours.slice(1).map(() => 0), ...ally.slice(1).map(() => 1)];
  } else { p1team = ours; p1owner = ours.map(() => 0); }
  // Foe side.
  const foeA = boss.foes.map(npc), foeB = (boss.foe2 || []).map(npc);
  let p2team, p2owner, placeholder = false;
  if (format === 'multi' && foeA.length === 1 && !foeB.length) {
    p2team = [foeA[0], {...buildMember({species: 'Magikarp', moves: ['Splash'], ability: 'Swift Swim'}, 1), name: 'Placeholder'}];
    p2owner = [0, 1]; placeholder = true;
  } else if (foeB.length) {
    p2team = [foeA[0], foeB[0], ...foeA.slice(1), ...foeB.slice(1)];
    p2owner = [0, 1, ...foeA.slice(1).map(() => 0), ...foeB.slice(1).map(() => 1)];
  } else { p2team = foeA; p2owner = foeA.map(() => -1); }

  const bag = {[plan.heal ? plan.heal.item : 'none']: plan.heal ? plan.heal.count : 0};
  const used = {};
  const fmt = new Dex.Format({name: 'SV boss', mod: 'gen9', gameType: doubles ? 'doubles' : 'singles', ruleset: [],
    onPokesimBag(pokemon) {
      const item = plan.heal.item;
      bag[item]--; used[item] = (used[item] || 0) + 1;
      this.add('-message', `Player used ${item} on ${pokemon.name}`);
      this.heal(Math.min(HEAL[item], pokemon.maxhp), pokemon);
    }});
  const battle = new Battle({format: fmt, seed: [seed & 0xffff, (seed >>> 16) + 1, 7, 11], strictChoices: false,
    p1: {name: 'Player', team: p1team}, p2: {name: boss.name, team: p2team}});
  battle.p1.pokemon.forEach((p, i) => { p.owner = p1owner[i]; p.origIdx = i; p.planOrder = p1team[i]._order || null; p.ourId = p1team[i]._id; });
  battle.p2.pokemon.forEach((p, i) => { p.owner = p2owner[i]; p.origIdx = i; p.plannedTera = p2team[i].teraType; });
  // Our moves have no PP Ups unless the plan says so.
  if (!plan.ppUps) for (const p of battle.p1.pokemon) if (p.owner === 0) for (const s of p.moveSlots) { const b = D.moves.get(s.id).pp; s.pp = s.maxpp = b; }
  if (placeholder) { battle.p2.active[1].faint(); battle.faintMessages(); }
  if (boss.tera_at_start) for (const p of battle.p2.active) if (p && p.plannedTera && p.canTerastallize) battle.actions.terastallize(p);
  const foeStart = new Set();
  const prepareFoe = p => {
    if (!p || foeStart.has(p)) return;
    foeStart.add(p);
    for (const [k, v] of Object.entries(boss.start_boosts || {})) p.boosts[k] = v;
  };
  const scaleFoe = p => {
    if (!p || p.scaled || (p.plannedTera && boss.hp_mult && !p.terastallized)) return;
    p.scaled = true;
    if (boss.hp_mult) {
      const frac = p.hp / p.maxhp; p.maxhp = p.baseMaxhp = Math.floor(p.maxhp * boss.hp_mult); p.hp = Math.max(1, Math.round(frac * p.maxhp));
    }
    if (boss.spa_mult) { p.storedStats.spa = Math.floor(p.storedStats.spa * boss.spa_mult); }
  };
  let teraDone = false, cheered = false;
  const koBy = [];
  let guard = 0;
  const ourAlive = () => battle.p1.pokemon.some(p => p.owner === 0 && !p.fainted);
  while (!battle.ended && guard++ < 400) {
    battle.p2.active.forEach(prepareFoe);
    battle.p2.active.forEach(p => p && !p.fainted && scaleFoe(p));
    const r1 = battle.p1.activeRequest, r2 = battle.p2.activeRequest;
    if (r1 && r1.forceSwitch || r2 && r2.forceSwitch) {
      if (r1 && r1.forceSwitch) chooseReplacements(battle.p1, r1.forceSwitch);
      if (r2 && r2.forceSwitch) chooseReplacements(battle.p2, r2.forceSwitch);
      battle.commitChoices();
      continue;
    }
    if (!r1 || r1.wait) { battle.commitChoices(); continue; }
    // Player side.
    const p1choices = [], heals = [];
    battle.p1.active.forEach((p, slot) => {
      if (!p || p.fainted) { p1choices.push('pass'); return; }
      const req = r1.active[slot];
      const foes = live(battle.p2.active);
      if (p.owner === 1) { // NPC ally
        const c = aiChoice(battle, p, req, foes, live(battle.p1.active).filter(a => a !== p), rand, doubles);
        p1choices.push(choiceString(p, req, c, doubles)); return;
      }
      if (plan.heal && bag[plan.heal.item] > 0 && p.hp < plan.heal.below * p.maxhp) {
        heals.push(p); p1choices.push(firstMoveString(p, req, doubles, battle)); return;
      }
      let idx = -1;
      for (const id of p.planOrder) {
        const i = p.moveSlots.findIndex(s => s.id === id);
        if (i >= 0 && p.moveSlots[i].pp > 0 && !(req.moves[i] && req.moves[i].disabled)) { idx = i; break; }
      }
      if (idx < 0) idx = 0;
      if (p.getLockedMove() || req.moves.length === 1) { p1choices.push('move 1'); return; } // charging, recharge, rampage
      const move = D.moves.get(p.moveSlots[idx] ? p.moveSlots[idx].id : 'struggle');
      let s = `move ${idx + 1}`;
      if (needsTarget(move, doubles, p)) {
        const t = battle.p2.active.find(f => f && !f.fainted);
        s += ` ${t ? slotOf(t) : 1}`;
      }
      if (plan.tera && !teraDone && p.ourId === plan.tera.member && req.canTerastallize && battle.turn >= (plan.tera.turn || 1)) {
        s += ' terastallize'; teraDone = true;
      }
      p1choices.push(s);
    });
    if (!battle.p1.choose(p1choices.join(', '))) {
      if (process.env.SV_DEBUG) console.error('p1', p1choices, battle.p1.choice.error);
      if (!battle.p1.choose(p1choices.map(stripTarget).join(', '))) battle.p1.choose('default');
    }
    if (heals.length) {
      battle.p1.choice.actions = battle.p1.choice.actions.map(a => heals.includes(a.pokemon)
        ? {choice: 'event', event: 'PokesimBag', pokemon: a.pokemon, priority: 6, speed: a.pokemon.getStat('spe')} : a);
    }
    // Foe side.
    const p2choices = battle.p2.active.map((p, slot) => {
      if (!p || p.fainted) return 'pass';
      const req = r2.active[slot];
      const c = aiChoice(battle, p, req, live(battle.p1.active), live(battle.p2.active).filter(a => a !== p), rand, doubles);
      const tera = p.plannedTera && req.canTerastallize && !p.side.pokemon.some(x => x.terastallized) ? ' terastallize' : '';
      return choiceString(p, req, c, doubles) + tera;
    });
    if (!battle.p2.choose(p2choices.join(', '))) {
      if (process.env.SV_DEBUG) console.error('p2', p2choices, battle.p2.choice.error);
      if (!battle.p2.choose(p2choices.map(stripTarget).join(', '))) battle.p2.choose('default');
    }
    const before = battle.log.length;
    battle.commitChoices();
    attributeKOs(battle.log.slice(before), koBy);
    if (boss.cheer && !cheered && battle.p1.active.some(p => p && p.owner === 0 && !p.fainted && p.hp < p.maxhp / 2)) {
      cheered = true;
      for (const p of battle.p1.active) if (p && !p.fainted) p.boosts[boss.cheer.stat] = Math.min(6, p.boosts[boss.cheer.stat] + boss.cheer.stages);
    }
    if (format === 'multi' && !ourAlive()) break;
  }
  const win = battle.winner === 'Player' && ourAlive();
  return {win, turns: battle.turn, used, koBy,
    ourFainted: battle.p1.pokemon.filter(p => p.owner === 0 && p.fainted).map(p => p.ourId),
    foesLeft: battle.p2.pokemon.filter(p => !p.fainted && p.name !== 'Placeholder').length,
    foeMaxHp: battle.p2.pokemon.filter(p => p.name !== 'Placeholder').map(p => p.maxhp),
    log: battle.log};
}

// A placeholder move for an active whose turn is replaced by a bag item.
function firstMoveString(p, req, doubles, battle) {
  const t = battle.p2.active.find(f => f && !f.fainted);
  let i = req.moves.findIndex(m => !m.disabled && (m.pp === undefined || m.pp > 0));
  if (i < 0) i = 0;
  const move = D.moves.get(req.moves[i].id);
  return needsTarget(move, doubles) ? `move ${i + 1} ${t ? slotOf(t) : 1}` : `move ${i + 1}`;
}

function choiceString(p, req, c, doubles) {
  if (p.getLockedMove() || req.moves.length === 1) return 'move 1';
  const move = D.moves.get(p.moveSlots[c.i] ? p.moveSlots[c.i].id : 'struggle');
  let s = `move ${c.i + 1}`;
  if (needsTarget(move, doubles, p)) {
    const ally = p.side.active.find(a => a && a !== p && !a.fainted);
    if (move.target === 'adjacentAlly') { if (!ally) return 'move 1' + (doubles ? ' 1' : ''); s += ` ${-(ally.position + 1)}`; }
    else s += ` ${c.target || 1}`;
  }
  return s;
}

// Forced replacements. A slot whose trainer has nobody left stays empty, as in a Multi Battle;
// Showdown would demand any benched Pokémon, so the pass is granted by hand.
function chooseReplacements(side, force) {
  const picks = replacements(side, force);
  side.clearChoice();
  picks.forEach((pick, slot) => {
    if (!force[slot]) side.choosePass();
    else if (pick) side.chooseSwitch(String(pick));
    else {
      if (!side.choice.forcedPassesLeft) {
        side.choice.forcedPassesLeft++;
        side.choice.forcedSwitchesLeft = Math.max(0, side.choice.forcedSwitchesLeft - 1);
      }
      side.choosePass();
    }
  });
}

function replacements(side, force) {
  const taken = new Set();
  return force.map((need, slot) => {
    if (!need) return null;
    const active = side.active[slot];
    const owner = active ? active.owner : (slot === 0 ? 0 : 1);
    const cands = side.pokemon.filter((p, i) => i >= side.active.length && !p.fainted && !taken.has(p)
      && (owner === -1 || p.owner === owner) && p.name !== 'Placeholder').sort((a, b) => a.origIdx - b.origIdx);
    if (!cands.length) return null;
    taken.add(cands[0]);
    return side.pokemon.indexOf(cands[0]) + 1;
  });
}

function attributeKOs(lines, koBy) {
  let lastMove = null;
  for (const l of lines) {
    const m = l.match(/^\|move\|p2[ab]: ([^|]+)\|([^|]+)\|/);
    if (m) lastMove = `${m[1]}: ${m[2]}`;
    const f = l.match(/^\|faint\|p1[ab]: (.+)$/);
    if (f) koBy.push({ours: f[1], by: lastMove || 'residual'});
  }
}

module.exports = {runFight, D};
