// Turns the record of answers into strong and weak points, for the Grown-ups page and the report.
{
const node = typeof module !== 'undefined';
const { SKILLS: names, allQuestions: list } = node ? require('./content.js') : { SKILLS, allQuestions };
const { liveCards: cardsOf, cardsFromMisses: fill } = node ? require('./cards.js') : { liveCards, cardsFromMisses };
const RECENT = 8, QUESTIONS = list();
const LEVELS = { weak: 'Needs practice', mid: 'Getting there', strong: 'Strong', new: 'Too early to say' };
const localDay = ms => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '-';

// Fewer than three answers say little, whatever the score.
const level = (right, of) => of < 3 ? 'new' : right / of < .7 ? 'weak' : right / of < .9 ? 'mid' : 'strong';

function analyse(state) {
  const tries = Object.values(state.log || {}).filter(e => QUESTIONS.has(e.q)).map(e => ({ ...e })), // copies, so the saved record stays as it is
     logged = new Set(tries.map(e => e.q));
  // Answers from before the full record existed are only known by their first pick.
  for (const [q, f] of Object.entries(state.first || {})) if (!logged.has(q) && QUESTIONS.has(q)) tries.push({ q, at: f.at, p: [f.said], old: true });
  tries.sort((a, b) => a.at - b.at);
  for (const e of tries) { e.about = QUESTIONS.get(e.q); e.ok = e.p[0] === e.about.right }
  const score = l => ({ right: l.filter(e => e.ok).length, of: l.length });
  const by = f => { const m = new Map(); for (const e of tries) { const k = f(e); m.has(k) ? m.get(k).push(e) : m.set(k, [e]) } return m };
  const order = ['weak', 'mid', 'new', 'strong'];
  const skills = [...by(e => e.about.skill)].map(([id, l]) => { const s = score(l.slice(-RECENT)); return { id, name: names[id], ...s, all: score(l), level: level(s.right, s.of) } })
    .sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level) || a.right / a.of - b.right / b.of);
  const read = tries.filter(e => (e.about.part === 'Read' || e.about.part === 'Story') && !e.old), alone = read.filter(e => !e.l && !e.w && !e.r && !(e.about.part === 'Story' && e.n));
  return { tries, total: tries.length, skills, lessons: [...by(e => e.about.L.id)].sort((a, b) => a[0] - b[0]).map(([id, l]) => ({ id, ...score(l) })), parts: [...by(e => e.about.part)].map(([name, l]) => ({ name, ...score(l), list: l })), days: [...by(e => localDay(e.at))].map(([day, l]) => ({ day, ...score(l) })),
    questions: by(e => e.q), alone: score(alone), read: read.length };
}

function reportText(state, today) {
  const A = analyse(state), out = [], add = (...l) => out.push(...l), all = A.tries, timed = l => l.filter(e => !e.old).map(e => e.t).sort((a, b) => a - b);
  const mid = l => l.length ? l[l.length >> 1] + 's' : '-', avg = (l, k) => { const x = l.filter(e => !e.old); return x.length ? (x.reduce((n, e) => n + (e[k] || 0), 0) / x.length).toFixed(1) : '-' };
  const right = all.filter(e => e.ok).length;
  add(`DINO ENGLISH REPORT, ${today}`, 'Child is preparing for Eiken Grade 5. Use this to plan the next lessons.', '',
    `Answers: ${A.total}. Right on the first try: ${right} (${pct(right, A.total)}).`, `Steps finished: ${Object.keys(state.done).length ? Object.keys(state.done).sort().join(', ') : 'none'}`, '');
  add('BY PART (first try; typical time to the first pick)');
  for (const p of A.parts) add(`- ${p.name}: ${p.right}/${p.of} (${pct(p.right, p.of)}), ${mid(timed(p.list))}` + (p.name === 'Read' ? `, lines heard per question ${avg(p.list, 'l')}` : p.name === 'Story' ? `, lines heard in the story ${avg(p.list, 'l')}, words tapped ${avg(p.list, 'n')}` : p.name === 'Listen' ? `, whole-story plays before answering ${avg(p.list, 'n')}` : ''));
  if (A.read) add(`- Reading with no sound from the app (Read and Story): ${A.alone.of} of ${A.read} questions, ${A.alone.right} right`);
  add('', 'BY LESSON (first try)', ...A.lessons.map(l => `- Lesson ${l.id}: ${l.right}/${l.of} (${pct(l.right, l.of)})`));
  add('', `BY SKILL (last ${RECENT} answers for each, weakest first)`);
  for (const s of A.skills) add(`- ${s.name}: ${s.right}/${s.of}, ${LEVELS[s.level].toLowerCase()}` + (s.all.of > s.of ? ` (all time ${s.all.right}/${s.all.of})` : ''));
  const missed = [...A.questions.values()].filter(l => l.some(e => !e.ok)).sort((a, b) => a.at(-1).ok - b.at(-1).ok || b.at(-1).at - a.at(-1).at);
  add('', 'MISSED QUESTIONS (every first pick in order; * = still missed last time)');
  if (!missed.length) add('- none');
  for (const l of missed) { const x = l[0].about; add(`-${l.at(-1).ok ? '' : ' *'} [L${x.L.id} ${x.part}, ${names[x.skill]}] ${x.text} Right: "${x.right}". Picked: ${l.map(e => e.ok ? 'right' : `"${e.p[0]}"`).join(', ')}`) }
  const slow = [...A.questions.values()].map(l => l.at(-1)).filter(e => !e.old && e.ok && e.t >= 20).sort((a, b) => b.t - a.t).slice(0, 8);
  if (slow.length) add('', 'RIGHT BUT SLOW (20 seconds or more)', ...slow.map(e => `- [L${e.about.L.id} ${e.about.part}, ${names[e.about.skill]}] ${e.about.text} ${e.t}s`));
  const copy = { log: state.log, cards: { ...state.cards } }; fill(copy); const deck = cardsOf(copy).sort((a, b) => a.box - b.box || (a.w < b.w ? -1 : 1));
  add('', 'WORD CARDS (words he misses, or that were added from a story)');
  const open = deck.filter(c => c.box < 4), known = deck.filter(c => c.box >= 4);
  add(`- Practicing: ${open.length ? open.map(c => `${c.w} (step ${c.box} of 4)`).join(', ') : 'none'}`, `- Learned: ${known.length ? known.map(c => c.w).join(', ') : 'none'}`);
  add('', 'BY DAY (first try)', ...A.days.slice(-14).map(d => `- ${d.day}: ${d.right}/${d.of} (${pct(d.right, d.of)})`));
  add('', 'Notes: lessons 1 to 5 have three choices (guessing gives 33%), lessons 6 and up have four (25%). The app cannot tell when a parent reads aloud or helps.');
  return out.join('\n');
}
Object.assign(globalThis, { analyse, reportText, RECENT, LEVELS });
if (node) module.exports = { analyse, reportText };
}
