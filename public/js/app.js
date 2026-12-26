{
const app = document.getElementById('app'), live = document.getElementById('say');
const STEPS = { words: ['Words', 'speech-balloon'], choose: ['Choose', 'puzzle-piece'], read: ['Read', 'open-book'], listen: ['Listen', 'ear'] };
const NAMES = Object.keys(STEPS);
const ear = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.5q3 3.5 0 7M18.5 6q5.5 6 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const online = Store.online, S = Store.state, ymd = Store.today, save = () => Store.save();
const isDone = (id, step) => !!S.done[`${id}-${step}`];
const lessonDone = L => NAMES.every(n => isDone(L.id, n));
const nextStep = () => { for (const L of LESSONS) for (const n of NAMES) if (!isDone(L.id, n)) return [L, n]; return null };

// ---- Learning plan: 10 short sessions, two for each lesson ----
// Sessions still to do are laid on the chosen weekdays from today on, so a missed day just moves the plan.
function plan() {
  const list = LESSONS.flatMap(L => [['words', 'choose'], ['read', 'listen']].map((steps, i) => ({ L, steps, n: (L.id - 1) * 2 + i + 1 })));
  const today = ymd(), days = S.plan.days.length ? S.plan.days : [6];
  let d = new Date((S.plan.start > today ? S.plan.start : today) + 'T12:00');
  if (ymd(d) === today && list.some(s => s.steps.every(n => S.done[`${s.L.id}-${n}`] === today))) d.setDate(d.getDate() + 1);
  for (const s of list) {
    s.done = s.steps.every(n => isDone(s.L.id, n));
    if (s.done) { s.date = s.steps.map(n => S.done[`${s.L.id}-${n}`]).sort().pop(); continue }
    while (!days.includes(d.getDay())) d.setDate(d.getDate() + 1);
    s.date = ymd(d); d.setDate(d.getDate() + 1);
  }
  return list;
}
const nice = s => s === ymd() ? 'Today' : new Date(s + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

// ---- Sound ----
// iPhone and iPad only let a page start sound after a touch, so the first touch plays a silent clip
// on the one player that is used for everything. Clips are fetched ahead so they start at once.
const player = new Audio(); let turn = 0, stopNow = null;
const SILENT = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
const unlock = () => { removeEventListener('click', unlock, true); player.src = SILENT; player.play().catch(() => { }) };
addEventListener('click', unlock, true);
const ready = new Map();
async function preload(ids) {
  if (!location.protocol.startsWith('http')) return;
  for (const id of ids) if (!ready.has(id)) {
    ready.set(id, null);
    try { const r = await fetch(`audio/${id}.mp3`); if (!r.ok) throw 0; ready.set(id, URL.createObjectURL(await r.blob())) } catch { ready.delete(id) }
  }
}
function hush() { turn++; player.pause(); stopNow?.(); stopNow = null }
function say(id) {
  hush(); const me = turn;
  return new Promise(ok => {
    const end = good => { player.onended = player.onerror = null; ok(good && me === turn) };
    stopNow = () => end(false);
    player.onended = () => end(true); player.onerror = () => end(true);
    player.src = ready.get(id) || `audio/${id}.mp3`; player.play().catch(e => { if (e.name !== 'AbortError') end(true) });
  });
}
const wordId = w => 'w-' + slug(w);

// ---- Screens ----
let quiet = false;
function show(html, bar) {
  hush();
  app.innerHTML = (bar ? `<div class="bar"><button id="home">Home</button><b>${bar.name}</b><div class="track" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(bar.at * 100)}"><i style="width:${bar.at * 100}%"></i></div></div>` : '') + html;
  if (bar) $('#home').onclick = () => go('home');
  document.body.className = bar ? 'inside' : '';
  if (quiet) return;
  scrollTo(0, 0);
  const h = $('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) }
}
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h };

function home() {
  const nx = nextStep(), days = plan(), kids = LESSONS.map(L => lessonDone(L) ? dino(L.buddy, 'class="hatched" aria-hidden="true"') : egg(L.buddy, 'class="egg" aria-hidden="true"'));
  kids.splice(2, 0, dino('kip', 'class="big" aria-hidden="true"'));
  show(`<header class="hero">${scene('hero').replace('role="img"', 'preserveAspectRatio="xMidYMax slice" aria-hidden="true"')}
    <h1>Dino English</h1><p class="sub">Finish a lesson. Hatch an egg!</p><div class="tools"><button class="gu" id="gu">Grown-ups</button><span id="acct"></span></div>
    <div class="troop">${kids.join('')}</div>
    <button class="btn" id="next">${nx ? `Go! Lesson ${nx[0].id}: ${STEPS[nx[1]][0]}` : 'All done! Play lesson 1 again'}</button></header>
  <div class="wrap"><h2>My learning plan</h2><p class="lede">Five lessons in ten short days. Each day has two parts and takes about 10 to 15 minutes.</p>
  ${LESSONS.map(L => `<section class="lesson" aria-label="Lesson ${L.id}">${lessonDone(L) ? dino(L.buddy, 'aria-hidden="true"') : egg(L.buddy, 'aria-hidden="true"')}
    <div><h3>Lesson ${L.id}: ${L.title}</h3><p class="goals">${L.goals.join(' · ')}</p></div>
    <div class="days">${days.filter(s => s.L === L).map(s => `<div class="day"><b>Day ${s.n}</b> <span>${s.done ? 'Done ' + nice(s.date).replace('Today', 'today') : nice(s.date)}</span>
      <div class="steps">${s.steps.map(n => `<button class="step ${isDone(L.id, n) ? 'done' : nx && nx[0] === L && nx[1] === n ? 'next' : ''}" data-go="l${L.id}-${n}">${pic(isDone(L.id, n) ? 'star' : STEPS[n][1])}${STEPS[n][0]}${isDone(L.id, n) ? '<span class="sr">, done</span>' : ''}</button>`).join('')}</div></div>`).join('')}</div>
  </section>`).join('')}</div>`);
  $('#gu').onclick = () => go('grown-ups'); accountButton();
  $('#next').onclick = () => go(nx ? `l${nx[0].id}-${nx[1]}` : 'l1-words');
  $$('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
}

// ---- Recording how each question went ----
let watching = null;
// `watch` starts when a question appears. Time does not run while the app is in the background.
function watch(q, help = {}) {
  let from = document.hidden ? 0 : Date.now(), spent = 0, key = null;
  const flip = () => { if (document.hidden) { if (from) spent += Date.now() - from; from = 0 } else from = Date.now() };
  document.addEventListener('visibilitychange', flip); watching?.(); watching = () => document.removeEventListener('visibilitychange', flip);
  return {
    help, // counts, added to while the question is open: l lines, w answers, r question again, n story plays
    pick(said) {
      const now = Date.now();
      if (!key) {
        key = now.toString(36) + '-' + Math.random().toString(36).slice(2, 6).padEnd(4, '0');
        S.log[key] = { q, at: now, p: [said], t: Math.round((spent + (from ? now - from : 0)) / 1000), l: 0, w: 0, r: 0, n: 0, ...help };
      } else if (S.log[key] && !S.log[key].p.includes(said)) S.log[key].p.push(said);
      save();
    }
  };
}
const more = (o, k) => { o[k] = (o[k] || 0) + 1 };

// Draws three answers in `el`. Calls back once the right one is found.
function answers(el, x, key, rec, onRight) {
  let misses = 0, over = false;
  const order = shuffle([0, 1, 2]);
  el.innerHTML = order.map(i => `<div class="choice"><button class="pick" data-i="${i}">${x.p ? pic(x.p[i]) : ''}<span>${esc(x.c[i])}</span></button><button class="ear" data-w="${wordId(x.c[i])}" aria-label="Hear: ${esc(x.c[i])}">${ear}</button></div>`).join('');
  $$('.ear', el).forEach(b => b.onclick = () => { if (!over) more(rec.help, 'w'); say(b.dataset.w) });
  $$('.pick', el).forEach(b => b.onclick = async () => {
    if (over || b.disabled) return;
    const i = +b.dataset.i;
    if (!misses) S.first[key] = { ok: i === 0, said: x.c[i], at: Date.now() };
    rec.pick(x.c[i]);
    if (i) {
      misses++; b.classList.add('no'); b.disabled = true; live.textContent = NUDGE; say('nudge');
      if (misses > 1) $('[data-i="0"]', el).classList.add('look');
      return;
    }
    over = true; b.classList.add('yes'); $$('.pick', el).forEach(o => o !== b && (o.disabled = true));
    const n = Math.random() * PRAISE.length | 0; live.textContent = PRAISE[n];
    onRight(PRAISE[n], 'praise-' + n);
  });
}
// After a right answer the Next button may be below the edge of a small screen.
const bringNext = () => $('#on')?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
const nextBtn = (text = 'Next') => `<button class="btn" id="on">${text}</button>`;
function finish(L, step) {
  const before = lessonDone(L); const k = `${L.id}-${step}`; if (!S.done[k]) { S.done[k] = ymd(); S.doneAt[k] = Date.now() } save();
  const all = lessonDone(L), nx = NAMES[NAMES.indexOf(step) + 1], born = all && !before;
  show(`<div class="play center">${all ? dino(L.buddy, 'class="hatch" aria-hidden="true"') : `<div class="stars">${pic('star').repeat(3)}</div>`}
    <h2>${born ? 'Crack! Your egg hatched!' : all ? 'You did it again!' : 'Great job!'}</h2>
    <p class="big">${all ? `Lesson ${L.id} is done.` : `You finished ${STEPS[step][0]}.`}</p>
    <div class="row">${nx ? `<button class="btn" id="on">Next: ${STEPS[nx][0]}</button>` : ''}<button class="btn ${nx ? 'alt' : ''}" id="hm">Home</button></div></div>`, { name: `Lesson ${L.id}`, at: 1 });
  $('#hm').onclick = () => go('home'); if (nx) $('#on').onclick = () => go(`l${L.id}-${nx}`);
  say('praise-0');
}

const PLAY = {
  words(L) {
    const heard = new Set(), bar = { name: 'Words', at: 0 };
    show(`<div class="play"><h2>Tap and say the words</h2><div class="words">${L.words.map(([w, p], i) => `<button class="word" data-i="${i}">${pic(p)}<span>${w}</span></button>`).join('')}</div>
      <div class="row"><button class="btn" id="on" disabled>Play the game</button></div></div>`, bar);
    $$('.word').forEach(b => b.onclick = () => {
      say(wordId(L.words[b.dataset.i][0])); b.classList.add('done'); heard.add(b.dataset.i);
      $('.track i').style.width = heard.size / L.words.length * 50 + '%'; $('#on').disabled = heard.size < L.words.length;
    });
    $('#on').onclick = () => game(shuffle(L.words), 0);
    function game(list, n) {
      if (n === 6) return finish(L, 'words');
      const [w] = list[n], opts = shuffle([list[n], ...shuffle(list.filter(x => x[0] !== w)).slice(0, 2)]);
      show(`<div class="play two"><div class="center"><h2>Listen. Tap the picture.</h2><button class="ear" id="again">${ear}Hear it</button></div>
        <div class="choices">${opts.map(o => `<button class="word" data-w="${o[0]}" aria-label="Picture">${pic(o[1])}<span hidden>${o[0]}</span></button>`).join('')}</div><div class="praise" id="pr"></div></div>`, { name: 'Words', at: .5 + n / 12 });
      const rec = watch(`l${L.id}-w-${slug(w)}`);
      $('#again').onclick = () => { more(rec.help, 'r'); say(wordId(w)) }; say(wordId(w));
      let over = false;
      $$('.word').forEach(b => b.onclick = async () => {
        if (over) return;
        rec.pick(b.dataset.w); $('span', b).hidden = false;
        if (b.dataset.w !== w) { b.style.opacity = .4; return void say(wordId(b.dataset.w)) }
        over = true; b.classList.add('done'); $('#pr').innerHTML = nextBtn(); $('#on').onclick = () => game(list, n + 1); bringNext(); say('praise-' + n % 4);
      });
    }
  },
  choose(L, n = 0) {
    if (n === L.choose.length) return finish(L, 'choose');
    const x = L.choose[n], id = `l${L.id}-c${n}`, gap = '<span class="blank" aria-label="blank">&nbsp;</span>';
    const put = s => esc(s).replace('___', gap);
    show(`<div class="play two"><div class="card center"><h2 class="sr">Question ${n + 1}. Choose the word.</h2>
      ${x.pic ? `<div class="hint">${pic(x.pic)}</div>` : ''}
      ${x.a ? `<div class="talk"><div>${dino('toby', 'aria-hidden="true"')}<p>${put(x.a)}</p></div><div>${dino('kip', 'aria-hidden="true"')}<p>${put(x.q)}</p></div></div>` : `<p class="big">${put(x.q)}</p>`}
      <button class="ear" id="again">${ear}Hear it</button></div>
      <div class="choices" id="ch"></div><div class="praise" id="pr"></div></div>`, { name: 'Choose', at: n / L.choose.length });
    const rec = watch(id);
    $('#again').onclick = () => { more(rec.help, 'r'); say(id + '-q') }; say(id + '-q');
    answers($('#ch'), x, id, rec, async praise => {
      const b = $('.blank'); b.textContent = x.c[0]; b.classList.add('full'); b.removeAttribute('aria-label');
      $('#pr').innerHTML = `<span>${praise}</span>${nextBtn()}`; $('#on').onclick = () => PLAY.choose(L, n + 1); bringNext();
      $('#again').onclick = () => say(id + '-full'); say(id + '-full');
    });
  },
  read(L, n = 0) {
    const parts = L.read.parts; if (n === parts.length) return finish(L, 'read');
    const r = parts[n], id = `l${L.id}-r${n}`;
    show(`<div class="play rd"><h2>${L.read.title}</h2><div class="reading"><div class="card lines">${r.t.map((t, i) => `<button data-s="${i}">${ear}<span>${t}</span></button>`).join('')}</div>
      <div class="cover" id="cv">${egg(L.buddy, 'aria-hidden="true"')}<p>Read and answer. <br>Then see the picture!</p></div></div>
      <div id="qs"></div></div>`, { name: 'Read', at: n / parts.length });
    const lines = {}; // lines heard in this section count as help for each of its questions
    $$('[data-s]').forEach(b => b.onclick = async () => { more(lines, 'l'); $$('.lines .on').forEach(o => o.classList.remove('on')); b.classList.add('on'); await say(`${id}-s${b.dataset.s}`); b.classList.remove('on') });
    ask(0);
    function ask(q) {
      const x = r.qs[q], qid = `${id}-q${q}`;
      $('#qs').innerHTML = `<div class="row"><p class="big">${x.q}</p><button class="ear" aria-label="Hear the question">${ear}</button></div><div class="choices" id="ch"></div><div class="praise" id="pr"></div>`;
      const rec = watch(qid, lines); lines.w = lines.r = 0;
      $('.ear', $('#qs')).onclick = () => { more(rec.help, 'r'); say(qid) };
      answers($('#ch'), x, qid, rec, (praise, clip) => {
        const last = q === r.qs.length - 1;
        if (last) $('#cv').outerHTML = `<div class="pict">${scene(r.scene, r.t.join(' '))}</div>`;
        $('#pr').innerHTML = `<span>${praise}</span>${nextBtn(last ? n === parts.length - 1 ? 'Finish' : 'Read more' : 'Next question')}`;
        $('#on').onclick = () => last ? PLAY.read(L, n + 1) : ask(q + 1); bringNext(); say(clip);
      });
    }
  },
  listen(L) {
    const st = L.listen, N = st.scenes.length; let heard = isDone(L.id, 'listen'), plays = 0;
    story(0);
    function story(back) {
      let i = 0, on = false;
      show(`<div class="play story"><h2>${st.title}</h2><div class="pict" id="sc"></div><div class="dots" aria-hidden="true">${st.scenes.map(() => '<i></i>').join('')}</div>
        <div class="row"><button class="btn" id="pl"></button><button class="btn alt" id="re">From the start</button><button class="btn alt" id="on" ${heard ? '' : 'disabled'}>Questions</button></div></div>`, { name: 'Listen', at: back / (st.qs.length + 1) });
      const draw = () => { $('#sc').innerHTML = scene(st.scenes[i].scene, `Story picture ${i + 1}`); $$('.dots i').forEach((d, k) => d.classList.toggle('on', k === i)) };
      const label = () => $('#pl').textContent = on ? 'Stop' : i ? 'Keep listening' : 'Play the story';
      async function run() {
        on = true; label();
        while (on) {
          draw(); if (!await say(`l${L.id}-story${i}`)) return;
          if (i === N - 1) { plays++; on = false; i = 0; heard = true; const q = $('#on'); q.disabled = false; q.classList.remove('alt'); $('#pl').classList.add('alt'); $('#pl').textContent = 'Listen again'; return }
          i++;
        }
      }
      const halt = () => { on = false; hush(); label() };
      $('#pl').onclick = () => on ? halt() : run();
      $('#re').onclick = () => { halt(); i = 0; run() };
      $('#on').onclick = () => { on = false; ask(back) };
      draw(); label();
    }
    function ask(q) {
      if (q === st.qs.length) return script();
      const x = st.qs[q], qid = `l${L.id}-l-q${q}`;
      show(`<div class="play two"><div class="card center"><h2 class="big">${x.q}</h2><div class="row"><button class="ear" id="again">${ear}Hear it</button><button class="ear" id="st">Back to the story</button></div></div>
        <div class="choices" id="ch"></div><div class="praise" id="pr"></div></div>`, { name: 'Listen', at: (q + 1) / (st.qs.length + 1) });
      const rec = watch(qid, { n: plays });
      $('#again').onclick = () => { more(rec.help, 'r'); say(qid) }; $('#st').onclick = () => story(q); say(qid);
      answers($('#ch'), x, qid, rec, (praise, clip) => { $('#pr').innerHTML = `<span>${praise}</span>${nextBtn()}`; $('#on').onclick = () => ask(q + 1); bringNext(); say(clip) });
    }
    function script() {
      const who = { n: '', kip: 'Kip', luna: 'Luna', toby: 'Toby', bo: 'Bo', dot: L.id === 2 ? 'Bird' : 'Dot', mom: 'Mom', green: 'Mr. Green' };
      show(`<div class="play"><h2>Now read the story together</h2><div class="card script">${st.scenes.flatMap(s => s.s).map(([w, t]) => `<p>${who[w] ? `<b>${who[w]}:</b> ` : ''}${t}</p>`).join('')}</div><div class="row">${nextBtn('Finish')}</div></div>`, { name: 'Listen', at: 1 });
      $('#on').onclick = () => finish(L, 'listen');
    }
  }
};

function grownups() {
  const groups = L => [['Choose', L.choose.map((x, i) => [`l${L.id}-c${i}`, x])], ['Read', L.read.parts.flatMap((p, i) => p.qs.map((x, j) => [`l${L.id}-r${i}-q${j}`, x]))], ['Listen', L.listen.qs.map((x, i) => [`l${L.id}-l-q${i}`, x])]];
  const miss = LESSONS.flatMap(L => groups(L).flatMap(([g, l]) => l.filter(([k]) => S.first[k] && !S.first[k].ok).map(([k, x]) => ({ L, g, x, said: S.first[k].said }))));
  const last = plan().filter(s => !s.done).pop(), A = analyse(S);
  show(`<div class="gp"><h2>For grown-ups</h2>
  <section class="card" id="sync" aria-live="polite"></section>
  <section class="card"><h3>Plan the days</h3><div class="fields"><label for="start">Start date<input type="date" id="start" value="${esc(S.plan.start)}"></label>
    <div><b id="wl">Lesson days</b><div class="wk" role="group" aria-labelledby="wl">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => `<button data-d="${i}" aria-pressed="${S.plan.days.includes(i)}">${d}</button>`).join('')}</div></div></div>
    <p id="ends" style="margin-top:12px">${last ? `At this pace the last lesson is on ${nice(last.date) === 'Today' ? 'today' : nice(last.date)}. A missed day moves the plan by itself.` : 'All ten days are finished.'}</p></section>
  <section class="card"><h3>Right on the first try</h3><div class="res">${LESSONS.map(L => `<div><b>Lesson ${L.id}: ${L.title}</b>${groups(L).map(([g, l]) => { const did = l.filter(([k]) => S.first[k]); return `<span><small>${g}</small><b>${did.length ? `${did.filter(([k]) => S.first[k].ok).length} of ${did.length}` : 'Not yet'}</b></span>` }).join('')}</div>`).join('')}</div></section>
  <section class="card"><h3>Strong and weak points</h3>${A.skills.length ? `<p class="note">First tries, counting the last ${RECENT} answers for each skill.</p><div class="skills">${A.skills.filter(s => s.level !== 'new').map(s => `<div class="${s.level}"><b>${s.name}</b><span class="meter"><i style="width:${Math.round(s.right / s.of * 100)}%"></i></span><span>${s.right} of ${s.of}</span><em>${LEVELS[s.level]}</em></div>`).join('')}</div>
    ${A.skills.some(s => s.level === 'new') ? `<p class="note">Fewer than three answers so far: ${A.skills.filter(s => s.level === 'new').map(s => `${s.name} (${s.right} of ${s.of})`).join('; ')}.</p>` : ''}
    ${A.alone.of ? `<p class="note">Reading: he got ${A.alone.right} of ${A.alone.of} right with no lines or answers read to him by the app.</p>` : ''}` : '<p>Skills such as "a and an" or "telling the time" will show here after the first lesson.</p>'}</section>
  <section class="card"><h3>Plan the next lessons</h3><p>This report lists every skill, what he picked when he missed, how long he took and how much he needed to hear. Paste it to Claude and ask for the next lessons. It has no name in it.</p>
    <div class="row left"><button class="btn" id="copy" ${A.total ? '' : 'disabled'}>Copy report</button><span id="copied" role="status"></span></div><textarea id="report" readonly hidden aria-label="Report"></textarea></section>
  <section class="card"><h3>Practice these again</h3>${miss.length ? `<ul class="miss">${miss.map(m => `<li>${m.x.a ? esc(m.x.a) + ' ' : ''}${esc(m.x.q).replace('___', '____')} <b>${esc(m.x.c[0])}</b> (picked: ${esc(m.said)})${m.x.why ? `<br>${esc(m.x.why)}` : ''}</li>`).join('')}</ul>` : '<p>Missed questions will show here, with the answer that was picked.</p>'}</section>
  <section class="card"><h3>How to help</h3><ul>
    <li>Read: let him try each line first. Then tap the line to hear it.</li>
    <li>Listen: play the whole story once with no help. A second listen is fine.</li>
    <li>If he is stuck, read the question aloud but not the answer.</li>
    ${LESSONS.map(L => `<li>Lesson ${L.id}: ${esc(L.tip)}</li>`).join('')}</ul></section>
  <section class="card"><h3>About the test</h3><p>Eiken Grade 5 has reading and listening parts, all multiple choice. The questions here follow its level and topics but are easier in form: three choices, pictures, and no time limit. The stories are longer than the ones on the test.</p></section>
  <section class="card"><h3>Start over</h3><p>This clears the stars and answers${online.email ? ' on every device that is signed in' : ''}. The lesson days stay.</p><div class="row left" id="rs"><button class="btn alt" id="reset">Clear all progress</button></div></section></div>`, { name: 'Grown-ups', at: LESSONS.flatMap(L => NAMES.filter(n => isDone(L.id, n))).length / 20 });
  syncCard();
  $('#copy').onclick = async () => {
    const text = reportText(S, ymd());
    try { await navigator.clipboard.writeText(text); $('#copied').textContent = 'Copied. Now paste it in the chat.' }
    catch { const t = $('#report'); t.hidden = false; t.value = text; t.focus(); t.select(); $('#copied').textContent = 'Select all of this text and copy it.' }
  };
  $('#start').onchange = e => { if (e.target.value) { S.plan = { ...S.plan, start: e.target.value, at: Date.now() }; save(); grownups() } };
  $$('[data-d]').forEach(b => b.onclick = () => { const d = +b.dataset.d, a = S.plan.days; const n = a.includes(d) ? a.filter(x => x !== d) : [...a, d]; if (!n.length) return; S.plan = { ...S.plan, days: n, at: Date.now() }; save(); const y = scrollY; grownups(); scrollTo(0, y); $(`[data-d="${d}"]`).focus() });
  $('#reset').onclick = () => { $('#rs').innerHTML = '<b>Clear every star and answer?</b><button class="btn" id="yes">Yes, clear</button><button class="btn alt" id="no">Keep</button>'; $('#yes').onclick = () => { Store.clear(); grownups() }; $('#no').onclick = grownups };
}

// The clips one part of a lesson needs, in the order they are heard.
function clipsFor(L, step) {
  const p = `l${L.id}-`, more = ['nudge', ...PRAISE.map((_, i) => 'praise-' + i)], w = x => x.c.map(wordId);
  const r = L.read.parts, st = L.listen;
  return [...{
    words: () => L.words.map(x => wordId(x[0])),
    choose: () => L.choose.flatMap((x, i) => [`${p}c${i}-q`, `${p}c${i}-full`, ...w(x)]),
    read: () => r.flatMap((x, i) => [...x.t.map((_, j) => `${p}r${i}-s${j}`), ...x.qs.flatMap((q, j) => [`${p}r${i}-q${j}`, ...w(q)])]),
    listen: () => [...st.scenes.map((_, i) => `${p}story${i}`), ...st.qs.flatMap((q, i) => [`${p}l-q${i}`, ...w(q)])]
  }[step](), ...more];
}
// The only page shown to someone who has not signed in.
function signInPage() {
  const st = online.status, note = online.error || {
    denied: 'That Google account is not on the allowed list.', setup: 'Sign-in is not set up yet. See SETUP.md in the project.', waiting: 'The server cannot be reached. Check the internet and try again.'
  }[st] || '';
  show(`<div class="gate">${scene('hero').replace('role="img"', 'preserveAspectRatio="xMidYMax slice" aria-hidden="true"')}
    <div class="door">${dino('kip', 'aria-hidden="true"')}<h1>Dino English</h1>
      ${note ? `<p class="err" role="alert">${esc(note)}</p>` : `<p>${st === 'checking' ? 'Opening...' : 'A grown-up needs to sign in first.'}</p>`}
      ${st === 'checking' || st === 'setup' ? '' : st === 'waiting' ? '<button class="btn" id="retry">Try again</button>' : `<button class="btn alt" id="gin">${GOOGLE}Continue with Google</button>`}</div></div>`);
  if ($('#gin')) $('#gin').onclick = async e => { e.currentTarget.disabled = true; if (st === 'denied') await Store.signOut(); Store.signIn() };
  if ($('#retry')) $('#retry').onclick = () => { online.status = 'checking'; signInPage(); Store.sync() };
}
let wasOpen = null;
function route() {
  wasOpen = Store.open();
  if (!wasOpen) return signInPage();
  const h = location.hash.slice(1), m = h.match(/^l([1-5])-(words|choose|read|listen)$/);
  if (m) { const L = LESSONS[m[1] - 1]; PLAY[m[2]](L); preload(clipsFor(L, m[2])) } else if (h === 'grown-ups') grownups(); else home();
}
// The part of the Grown-ups page about saving online.
const GOOGLE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12.1c-.2 1.9-1.6 4.8-4.5 6.7l6.8 5.3C42.5 36.300 45 30.900 45 24.500z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-6.900-5.300c-1.800 1.300-4.300 2.200-7.600 2.200-5.800 0-10.700-3.800-12.500-9.100l-7 5.400C8.100 41.100 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.500 28.500c-.5-1.400-.7-2.900-.7-4.500s.3-3.100.7-4.500l-7.100-5.500C2.900 17 2 20.400 2 24s.9 7 2.400 10z"/><path fill="#EB4335" d="M24 10.400c4.100 0 6.900 1.800 8.500 3.300l6.200-6C34.900 4.200 29.900 2 24 2 15.400 2 8.100 6.900 4.400 14l7.100 5.500c1.800-5.300 6.700-9.100 12.500-9.100z"/></svg>';
function syncCard() {
  const el = $('#sync'); if (!el) return;
  const who = esc(online.email), signedIn = !!online.email;
  const text = {
    checking: 'Checking...', none: 'Progress is saved in this browser only.', setup: 'Saving online is not set up. Progress is saved on this device.',
    saving: `Saving... (${who})`, saved: `Saved online. Signed in as ${who}.`,
    waiting: `Saved on this device. It will go online when the internet is back. (${who})`
  }[online.status];
  el.innerHTML = `<h3>Save progress online</h3><p>${text}</p>${online.error ? `<p class="err" role="alert">${esc(online.error)}</p>` : ''}
    <div class="row left">${signedIn ? '<button class="btn alt" id="gout">Sign out</button>' : ''}</div>`;
  if ($('#gout')) $('#gout').onclick = () => Store.signOut();
}
// The button at the top of the home page: a short word on how saving is going.
function accountButton() {
  const el = $('#acct'); if (!el) return;
  const word = online.email ? { saving: 'Saving...', saved: 'Saved', waiting: 'Offline' }[online.status] : '';
  el.innerHTML = word ? `<button class="gu in" id="top-ok" aria-label="${word}. Signed in as ${esc(online.email)}">${online.status === 'saved' ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2b8f51"/><path d="M6.5 12.5l3.7 3.7 7.3-7.7" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}${word}</button>` : '';
  if (word) $('#top-ok').onclick = () => go('grown-ups');
}
// Progress from another device can arrive at any time. Only the pages that list it are drawn again, never a question.
Store.listen(changed => {
  if (Store.open() !== wasOpen || !wasOpen) return route(); // signed in or out, or something new to say on the sign-in page
  if (changed && !/^#l\d-/.test(location.hash)) { const y = scrollY; quiet = true; route(); quiet = false; scrollTo(0, y) }
  else { syncCard(); accountButton() }
});
addEventListener('hashchange', route);
Store.start();
route();
}
