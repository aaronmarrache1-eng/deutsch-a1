/* Deutsch A1 Daily Coach — app logic (no build step, no dependencies) */
(function () {
'use strict';

/* ---------------- helpers ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const fmt = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return fmt(d); };
const diffDays = (a, b) => Math.round((parseD(b) - parseD(a)) / 864e5);
const today = () => fmt(new Date());
const nice = s => parseD(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seeded = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); };

/* ---------------- state ---------------- */
const KEY = 'deutschA1coach:v1';
const DEFAULT = { start: '2026-12-09', days: {}, cards: {}, mistakes: {}, log: {}, settings: { rate: 0.9, cap: 80, typeCards: true } };
let S;
try { S = Object.assign(structuredClone(DEFAULT), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = structuredClone(DEFAULT); }
S.settings = Object.assign({}, DEFAULT.settings, S.settings);
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const logToday = (k, v = 1) => { const t = today(); S.log[t] = S.log[t] || {}; S.log[t][k] = (S.log[t][k] || 0) + v; save(); };

const DAYS = COURSE.days.slice().sort((a, b) => a.n - b.n);
const TOTAL = DAYS.length;
const dayBy = n => DAYS.find(d => d.n === n);
const END = () => addDays(S.start, TOTAL - 1);
const dayState = n => (S.days[n] = S.days[n] || { steps: {} });
const isDone = n => !!(S.days[n] && S.days[n].done);
const currentDay = () => { for (const d of DAYS) if (!isDone(d.n)) return d.n; return TOTAL + 1; };
const expectedDay = () => Math.max(1, Math.min(TOTAL, diffDays(S.start, today()) + 1));
const dateOf = n => addDays(S.start, n - 1);

/* ---------------- text / markdown ---------------- */
const strip = s => String(s).replace(/\*\*|==|\{\{|\}\}|\*/g, '');
function inline(s) {
  s = esc(s);
  s = s.replace(/\{\{(.+?)\}\}/g, (m, g) => `<span class="de" data-say="${esc(strip(g))}">${g}</span>`);
  s = s.replace(/==(.+?)==/g, '<mark>$1</mark>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  s = s.replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>');
  return s;
}
function md(src) {
  const lines = String(src || '').replace(/^\n+|\s+$/g, '').split('\n').map(l => l.replace(/^\s{0,6}/, ''));
  let out = '', i = 0;
  while (i < lines.length) {
    let l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('### ')) { out += `<h3>${inline(l.slice(4))}</h3>`; i++; continue; }
    if (l.startsWith('## ')) { out += `<h2>${inline(l.slice(3))}</h2>`; i++; continue; }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { if (!/^\|[\s:-]+\|/.test(lines[i]) || /[a-z]/i.test(lines[i])) rows.push(lines[i]); i++; }
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      out += '<div class="tbl"><table><tr>' + cells(rows[0]).map(c => `<th>${inline(c)}</th>`).join('') + '</tr>' +
        rows.slice(1).map(r => '<tr>' + cells(r).map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</table></div>';
      continue;
    }
    if (l.startsWith('>> ') || l.startsWith('> ')) {
      const cls = l.startsWith('>> ') ? 'remember' : 'tip'; const pre = cls === 'remember' ? '>> ' : '> ';
      let buf = [];
      while (i < lines.length && lines[i].startsWith(pre)) { buf.push(inline(lines[i].slice(pre.length))); i++; }
      out += `<div class="${cls}">${buf.join('<br>')}</div>`; continue;
    }
    if (l.startsWith('ex: ')) {
      out += '<div class="card" style="padding:6px 14px">';
      while (i < lines.length && lines[i].startsWith('ex: ')) {
        const [de, en] = lines[i].slice(4).split('::').map(x => x.trim());
        out += `<div class="ex"><button class="spk" data-say="${esc(strip(de))}">🔊</button><div><div>${inline(de)}</div>${en ? `<div class="en">${inline(en)}</div>` : ''}</div></div>`; i++;
      }
      out += '</div>'; continue;
    }
    if (l.startsWith('- ')) {
      out += '<ul>';
      while (i < lines.length && lines[i].startsWith('- ')) { out += `<li>${inline(lines[i].slice(2))}</li>`; i++; }
      out += '</ul>'; continue;
    }
    let buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#|\||> |>> |ex: |- )/.test(lines[i])) { buf.push(inline(lines[i])); i++; }
    out += `<p>${buf.join('<br>')}</p>`;
  }
  return out;
}

/* ---------------- speech ---------------- */
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang));
  const pref = ['Anna', 'Google Deutsch', 'Helena', 'Petra', 'Markus', 'Yannick', 'Katja', 'Conrad'];
  voice = vs.find(v => v.name === S.settings.voice) || pref.map(p => vs.find(v => v.name.includes(p))).find(Boolean) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, rate) {
  if (!('speechSynthesis' in window)) return toast('Audio not supported in this browser');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(strip(text).replace(/___/g, '…'));
  u.lang = 'de-DE'; if (voice) u.voice = voice; u.rate = rate || S.settings.rate;
  speechSynthesis.speak(u);
}
document.addEventListener('click', e => { const t = e.target.closest('[data-say]'); if (t) { e.preventDefault(); say(t.dataset.say); } });

/* ---------------- answer checking ---------------- */
const fold = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const clean = s => String(s).replace(/[’‘`´]/g, "'").replace(/[„“”"]/g, '').replace(/[.!?,;:¿¡…]/g, ' ').replace(/\s+/g, ' ').trim();
/* returns {ok, note} */
function check(given, answers) {
  const g = clean(given);
  if (!g) return { ok: false };
  for (const a of answers) if (clean(a) === g) return { ok: true };
  for (const a of answers) if (clean(a).toLowerCase() === g.toLowerCase()) return { ok: true, note: 'Correct — but watch the capital letters: <b>' + esc(a) + '</b>' };
  for (const a of answers) if (fold(clean(a)) === fold(g)) return { ok: true, note: 'Correct — but use the real letters ä ö ü ß: <b>' + esc(a) + '</b>' };
  return { ok: false };
}

/* ---------------- verbs ---------------- */
const PERS = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
function regForms(inf) {
  const stem = inf.replace(/e?n$/, '');
  const e = /[td]$/.test(stem) || /[^aeiouäöülrh][mn]$/.test(stem) ? 'e' : '';
  const du = /[sßzx]$/.test(stem) ? stem + 't' : stem + e + 'st';
  return [stem + 'e', du, stem + e + 't', inf, stem + e + 't', inf];
}
const VERBS = {};
(COURSE.verbs || []).forEach(line => {
  const [inf, en, ch, forms, perf] = line.split('|');
  let f;
  if (!forms) f = regForms(inf);
  else if (forms.startsWith('sep:')) {
    const [, pre, list] = forms.split(':');
    const base = list ? list.split(',') : regForms(inf.slice(pre.length));
    f = base.map((x, i) => (i === 3 || i === 5) && !list ? inf.slice(pre.length) + ' ' + pre : x + ' ' + pre);
  } else f = forms.split(',');
  VERBS[inf] = { inf, en, ch: +ch, forms: f.map(x => x.trim()), perf: (perf || '').trim() };
});

/* ---------------- exercises ---------------- */
function parseEx(str, id) {
  const p = str.split('|');
  const t = p[0];
  const o = { id, t, raw: str };
  if (t === 'f') { o.q = p[1]; o.a = p[2].split(';').map(x => x.split('~')); o.why = p[3]; }
  else if (t === 'm') { o.q = p[1]; const opts = p[2].split(';'); o.o = opts.map(x => x.replace(/^\*/, '')); o.right = opts.findIndex(x => x.startsWith('*')); o.why = p[3]; }
  else if (t === 'o') { o.q = p[1]; o.a = [p[1]].concat(p[2] ? p[2].split('~') : []); o.why = p[3]; }
  else if (t === 't') { o.q = p[1]; o.a = p[2].split('~'); o.why = p[3]; }
  else if (t === 'c') { o.verb = p[1]; const v = VERBS[p[1]]; o.forms = p[2] ? p[2].split(',').map(x => x.trim()) : (v ? v.forms : regForms(p[1])); o.why = p[3]; o.en = v ? v.en : ''; }
  else if (t === 'a') { o.q = p[1]; o.a = p[2]; o.why = p[3]; }
  else if (t === 'x') { o.pairs = p[1].split(';').map(x => x.split('=').map(y => y.trim())); o.q = p[2] || 'Match the pairs'; }
  return o;
}
const dayEx = d => (d.ex || []).map((s, i) => parseEx(s, `d${d.n}-${i}`));
function exercisesFor(d) {
  let list = dayEx(d);
  if (d.pull) { // review / test days pull extra exercises from earlier days
    const rnd = seeded(d.n * 7919);
    const pool = DAYS.filter(x => d.pull.chs.includes(x.ch) && x.n < d.n && x.type !== 'review').flatMap(dayEx).filter(e => e.t !== 'x');
    list = list.concat(shuffle(pool, rnd).slice(0, d.pull.count));
  } else if (!d.type && d.n >= 4) { // normal days: 4 recap questions from earlier days (old mistakes first), so grammar never fades
    const rnd = seeded(d.n * 104729);
    const pool = DAYS.filter(x => x.n < d.n && !x.type).flatMap(dayEx).filter(e => e.t !== 'x');
    const missed = shuffle(pool.filter(e => S.mistakes[e.id]), rnd).slice(0, 2);
    const rest = shuffle(pool.filter(e => !missed.includes(e)), rnd).slice(0, 4 - missed.length);
    list = list.concat(missed, rest).map(e => e.recap || e.id.startsWith(`d${d.n}-`) ? e : Object.assign({}, e, { recap: +e.id.slice(1).split('-')[0] }));
  }
  return list;
}
const allExById = () => { const m = {}; DAYS.forEach(d => dayEx(d).forEach(e => m[e.id] = e)); return m; };

const TYPE_LABEL = { f: 'Fill in the gap', m: 'Choose the right answer', o: 'Build the sentence', t: 'Translate into German', c: 'Conjugate', a: 'der, die or das?', x: 'Match', v: 'Verb form', p: 'Perfekt', cardq: 'Word' };
const KEYS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];
const keysHtml = () => `<div class="keys">${KEYS.map(k => `<button type="button" data-key="${k}">${k}</button>`).join('')}</div>`;
let lastInput = null;
document.addEventListener('focusin', e => { if (e.target.matches('input.blank, input.inp')) lastInput = e.target; });
document.addEventListener('mousedown', e => { if (e.target.closest('[data-key]')) e.preventDefault(); });
document.addEventListener('click', e => {
  const k = e.target.closest('[data-key]'); if (!k) return;
  const inp = lastInput && document.body.contains(lastInput) ? lastInput : $('input.blank:not([disabled]), input.inp:not([disabled])');
  if (!inp) return;
  const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
  inp.value = inp.value.slice(0, s) + k.dataset.key + inp.value.slice(en);
  inp.focus(); inp.setSelectionRange(s + 1, s + 1);
});

/* Generic quiz runner.
   opts: { title, items, back, onFinish(result), onAnswer(item, ok) } */
function runQuiz(opts) {
  const queue = opts.items.slice();
  const total = queue.length;
  let done = 0, right = 0, firstTry = new Set(), wrongIds = [];
  const M = opts.mastery || 0; let streak = 0, bonus = 0, bonusCap = 25; // "N in a row" mastery challenge
  const v = $('#view');
  function finish() {
    const pct = total ? Math.round(right / total * 100) : 100;
    const res = { right, total, pct, wrongIds };
    if (opts.onFinish) opts.onFinish(res);
    v.innerHTML = `<div class="card center"><div class="big-emoji">${pct >= 90 ? '🏆' : pct >= 70 ? '💪' : pct >= 50 ? '🙂' : '🌱'}</div>
      <h1>${right} / ${total} first try</h1>${M ? `<p class="pill ${streak >= M ? 'g' : ''}" style="font-size:14px">${streak >= M ? `🎯 ${M} in a row — you've got it!` : `🎯 Best effort — come back to it later`}${bonus ? ` · ${bonus} extra questions` : ''}</p>` : ''}<p class="sub">${pct}% — ${pct >= 90 ? 'Ausgezeichnet! (excellent)' : pct >= 70 ? 'Sehr gut! Keep it up.' : pct >= 50 ? 'Gut! The mistakes go into your mistake bank for later.' : 'That was hard — totally normal. Re-read the lesson and try the mistake bank later.'}</p>
      <button class="btn wide" id="qback">${opts.backLabel || 'Continue'}</button></div>`;
    $('#qback').onclick = () => go(opts.back || '#today');
  }
  function next() {
    if (!queue.length && M && streak < M && bonus < bonusCap && opts.refill) {
      const pool = shuffle(opts.refill().filter(e => e.t !== 'x'));
      pool.slice(0, M).forEach(e => queue.push(Object.assign({}, e, { bonus: true })));
    }
    if (!queue.length) return finish();
    const it = queue.shift();
    if (it.bonus) bonus++;
    const isRetry = !it.bonus && firstTry.has(it.id);
    firstTry.add(it.id);
    v.innerHTML = `<button class="back" id="qx">✕ Quit</button>
      <div class="quiz"><div class="prog"><div class="bar"><i style="width:${done / total * 100}%"></i></div><span class="small muted">${done}/${total}</span>${M ? `<span class="pill ${streak >= M ? 'g' : ''}" title="answers right in a row">🔥 ${Math.min(streak, M)}/${M} in a row</span>` : ''}</div>
      <div class="card" id="qcard"><div class="qtype">${it.bonus ? `🎯 Extra practice — get ${M} in a row · ` : ''}${isRetry ? '🔁 Try again · ' : ''}${it.recap ? `🧠 Recap from Day ${it.recap} · ` : ''}${TYPE_LABEL[it.t] || ''}</div><div id="qbody"></div><div id="qfb"></div><div class="actions" id="qact"></div></div></div>`;
    $('#qx').onclick = () => { if (confirm('Quit this exercise set? Progress in this set is lost.')) go(opts.back || '#today'); };
    const body = $('#qbody'), act = $('#qact'), fbEl = $('#qfb');
    let answered = false;
    const feedback = (ok, correctHtml, note) => {
      answered = true;
      streak = ok ? streak + 1 : 0;
      if (!isRetry && !it.bonus) { if (ok) right++; else wrongIds.push(it.id); }
      if (opts.onAnswer) opts.onAnswer(it, ok, isRetry);
      if (!it.bonus) { if (ok) done += isRetry ? 0 : 1; if (!ok) { if (!isRetry) done++; queue.push(it); } }
      logToday('ex'); if (ok) logToday('exOk');
      fbEl.innerHTML = `<div class="fb ${ok ? (note ? 'meh' : 'ok') : 'no'}"><b>${ok ? (['Richtig! ✅', 'Super! ✅', 'Genau! ✅', 'Perfekt! ✅'][Math.floor(Math.random() * 4)]) : 'Not quite ❌'}</b>
        ${note ? `<div>${note}</div>` : ''}${!ok && correctHtml ? `<div>Correct answer: <b>${correctHtml}</b></div>` : ''}${it.why ? `<div style="margin-top:6px">💡 ${inline(it.why)}</div>` : ''}
        ${!ok && !it.bonus ? '<div class="small" style="margin-top:6px;opacity:.8">You\'ll get this one again at the end.</div>' : ''}${!ok && M ? `<div class="small" style="margin-top:4px;opacity:.8">Streak back to 0 — you need ${M} right in a row.</div>` : ''}</div>`;
      act.innerHTML = `<button class="btn wide ${ok ? 'green' : ''}" id="qnext">Continue ↵</button>`;
      $('#qnext').onclick = next; $('#qnext').focus();
      $$('input', body).forEach(x => x.disabled = true);
    };
    const checkBtn = fn => { act.innerHTML = `<button class="btn wide" id="qchk">Check ↵</button>`; $('#qchk').onclick = fn; };
    const onEnter = fn => $$('input', body).forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (!answered) fn(); } }));

    if (it.t === 'f') {
      let bi = 0;
      const html = inline(it.q).replace(/___/g, () => `<input class="blank" data-b="${bi++}" autocomplete="off" autocapitalize="off" spellcheck="false" size="8">`);
      body.innerHTML = `<div class="q">${html}</div>${keysHtml()}`;
      const fn = () => {
        const ins = $$('input.blank', body); let all = true, notes = [];
        ins.forEach((inp, k) => { const r = check(inp.value, it.a[k] || ['']); inp.classList.add(r.ok ? 'ok' : 'no'); if (!r.ok) all = false; if (r.note) notes.push(r.note); });
        const full = it.q.replace(/___/g, (() => { let k = 0; return () => it.a[k++][0]; })()).replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+([.,!?])/g, '$1');
        feedback(all, inline(full), notes[0]);
        if (all) say(full);
      };
      checkBtn(fn); onEnter(fn); setTimeout(() => { const f = $('input.blank', body); f && f.focus(); }, 30);
    }
    else if (it.t === 'm') {
      const order = shuffle(it.o.map((x, k) => k));
      body.innerHTML = `<div class="q">${inline(it.q)}</div><div class="opts">${order.map(k => `<button class="opt" data-k="${k}">${inline(it.o[k])}</button>`).join('')}</div>`;
      $$('.opt', body).forEach(b => b.onclick = () => {
        if (answered) return; const k = +b.dataset.k; const ok = k === it.right;
        b.classList.add(ok ? 'ok' : 'no'); $(`.opt[data-k="${it.right}"]`, body).classList.add('ok');
        feedback(ok, inline(it.o[it.right]));
      });
    }
    else if (it.t === 'o') {
      const words = it.q.replace(/[.!?]$/, '').split(' ');
      const punct = (it.q.match(/[.!?]$/) || [''])[0];
      let pool = shuffle(words.map((w, k) => ({ w, k })));
      if (pool.map(x => x.w).join(' ') === words.join(' ') && words.length > 1) pool = pool.reverse();
      let ans = [];
      const draw = () => {
        body.innerHTML = `<div class="q small muted">Tap the words in the right order.</div>
          <div class="tiles">${ans.map((x, k) => `<button class="tile" data-a="${k}">${esc(x.w)}</button>`).join('') || '<span class="muted small">…</span>'}<span>${punct}</span></div>
          <div class="tiles pool">${pool.map((x, k) => `<button class="tile" data-p="${k}">${esc(x.w)}</button>`).join('')}</div>`;
        $$('[data-p]', body).forEach(b => b.onclick = () => { if (answered) return; ans.push(pool.splice(+b.dataset.p, 1)[0]); draw(); });
        $$('[data-a]', body).forEach(b => b.onclick = () => { if (answered) return; pool.push(ans.splice(+b.dataset.a, 1)[0]); draw(); });
      };
      draw();
      checkBtn(() => { if (pool.length) return toast('Use all the words first'); const r = check(ans.map(x => x.w).join(' '), it.a); feedback(r.ok, esc(it.q)); say(it.q); });
    }
    else if (it.t === 't') {
      body.innerHTML = `<div class="q">🇬🇧 ${inline(it.q)}</div><input class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Auf Deutsch…">${keysHtml()}`;
      const fn = () => { const r = check($('.inp', body).value, it.a); feedback(r.ok, esc(it.a[0]), r.note); say(it.a[0]); };
      checkBtn(fn); onEnter(fn); setTimeout(() => $('.inp', body).focus(), 30);
    }
    else if (it.t === 'c' || it.t === 'v' || it.t === 'p' || it.t === 'cardq') {
      if (it.t === 'c') {
        body.innerHTML = `<div class="q">${inline('{{' + it.verb + '}}')} <span class="muted small">${esc(it.en || '')}</span></div>
        <div class="conj">${PERS.map((p, k) => `<label>${p}</label><input class="blank" data-b="${k}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join('')}</div>${keysHtml()}`;
        const fn = () => {
          let all = true, notes = [];
          $$('input.blank', body).forEach((inp, k) => { const r = check(inp.value, [it.forms[k]]); inp.classList.add(r.ok ? 'ok' : 'no'); if (!r.ok) { all = false; inp.value = inp.value + '  → ' + it.forms[k]; } if (r.note) notes.push(r.note); });
          feedback(all, PERS.map((p, k) => p + ' ' + it.forms[k]).join(' · '), notes[0]);
        };
        checkBtn(fn); onEnter(fn); setTimeout(() => $('input.blank', body).focus(), 30);
      } else {
        body.innerHTML = `<div class="q">${it.qHtml}</div><input class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(it.ph || 'Type it…')}">${keysHtml()}`;
        const fn = () => { const r = check($('.inp', body).value, it.a); feedback(r.ok, esc(it.a[0]), r.note); if (it.sayAfter) say(it.sayAfter); };
        checkBtn(fn); onEnter(fn); setTimeout(() => $('.inp', body).focus(), 30);
      }
    }
    else if (it.t === 'a') {
      body.innerHTML = `<div class="q" style="font-size:28px;text-align:center">___ ${esc(it.q)}</div><div class="grid2" style="grid-template-columns:repeat(3,1fr)">${['der', 'die', 'das'].map(a => `<button class="opt center" data-a="${a}" style="font-size:20px">${a}</button>`).join('')}</div>`;
      $$('[data-a]', body).forEach(b => b.onclick = () => {
        if (answered) return; const ok = b.dataset.a === it.a; b.classList.add(ok ? 'ok' : 'no'); $(`[data-a="${it.a}"]`, body).classList.add('ok');
        feedback(ok, it.a + ' ' + esc(it.q)); say(it.a + ' ' + it.q);
      });
    }
    else if (it.t === 'x') {
      const L = it.pairs.map((p, k) => ({ k, s: p[0] })), R = shuffle(it.pairs.map((p, k) => ({ k, s: p[1] })));
      let sel = null, miss = 0, left = L.length;
      body.innerHTML = `<div class="q">${inline(it.q)}</div><div class="match"><div class="opts">${L.map(x => `<button class="opt" data-l="${x.k}">${inline(x.s)}</button>`).join('')}</div><div class="opts">${R.map(x => `<button class="opt" data-r="${x.k}">${inline(x.s)}</button>`).join('')}</div></div>`;
      $$('[data-l]', body).forEach(b => b.onclick = () => { $$('[data-l]', body).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.l; });
      $$('[data-r]', body).forEach(b => b.onclick = () => {
        if (sel === null) return toast('Pick from the left column first');
        if (+b.dataset.r === sel) { $(`[data-l="${sel}"]`, body).classList.add('gone'); b.classList.add('gone'); sel = null; if (--left === 0) feedback(miss <= 1, '', miss ? `${miss} wrong ${miss === 1 ? 'try' : 'tries'}` : ''); }
        else { miss++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); }
      });
    }
  }
  next();
}

/* ---------------- flashcards (spaced repetition) ---------------- */
const IV = [0, 1, 3, 6, 12, 25, 50];
const cardParts = line => { const [de, en, note] = line.split('|'); return { de: de.trim(), en: (en || '').trim(), note: (note || '').trim() }; };
const CARD_INFO = {}; // de -> {de,en,note,day,ch}
DAYS.forEach(d => (d.cards || []).forEach(l => { const c = cardParts(l); if (!CARD_INFO[c.de]) CARD_INFO[c.de] = Object.assign(c, { day: d.n, ch: d.ch }); }));
function dueCards() {
  const t = today();
  return Object.entries(S.cards).filter(([de, c]) => c.due <= t && CARD_INFO[de]).sort((a, b) => a[1].due < b[1].due ? -1 : 1).map(([de]) => de);
}
function addCards(day) {
  const t = today(); let n = 0;
  (day.cards || []).forEach(l => { const c = cardParts(l); if (!S.cards[c.de]) { S.cards[c.de] = { box: 1, due: addDays(t, 1), reps: 0, lapses: 0, added: t }; n++; } });
  save(); return n;
}
function grade(de, g) {
  const c = S.cards[de]; if (!c) return; const t = today();
  c.reps++; c.last = t;
  if (g === 1) { c.box = 1; c.lapses++; c.due = t; }
  else if (g === 2) { c.box = Math.max(1, c.box); c.due = addDays(t, Math.max(1, Math.ceil(IV[c.box] / 2))); }
  else if (g === 3) { c.box = Math.min(6, c.box + 1); c.due = addDays(t, IV[c.box]); }
  else { c.box = Math.min(6, c.box + 2); c.due = addDays(t, IV[c.box]); }
  // never schedule past the course end while the course is running, so everything gets seen again
  const end = END(); if (t < end && c.due > end) c.due = end;
  save(); logToday('cards');
}
const answersOf = de => de.split(' / ').map(s => s.trim());

/* Flashcard session. mode: 'review' (graded SRS) | 'learn' (intro new words, then quiz) */
function runCards({ list, title, back, onFinish, learn }) {
  const v = $('#view');
  let queue = list.slice(), seen = 0, total = list.length, againCount = {};
  if (!total) { v.innerHTML = `<div class="card center"><div class="big-emoji">🎉</div><h1>Nothing due!</h1><p class="sub">No cards to review right now.</p><button class="btn wide" id="cb">Back</button></div>`; $('#cb').onclick = () => { onFinish && onFinish(); go(back); }; return; }
  function end() {
    onFinish && onFinish();
    v.innerHTML = `<div class="card center"><div class="big-emoji">🧠</div><h1>${learn ? 'New words learned!' : 'Review done!'}</h1><p class="sub">${total} cards. ${learn ? 'They will come back tomorrow for review — that is how they stick.' : 'Cards you knew come back later; tricky ones come back sooner.'}</p><button class="btn wide" id="cb">Continue</button></div>`;
    $('#cb').onclick = () => go(back);
  }
  function show() {
    if (!queue.length) return end();
    const de = queue.shift(); const ci = CARD_INFO[de] || { de, en: '?' };
    v.innerHTML = `<button class="back" id="cx">✕ ${esc(title)}</button>
      <div class="prog row"><div class="bar grow"><i style="width:${seen / total * 100}%"></i></div><span class="small muted">${seen}/${total}</span></div>
      <div class="card fc"><div class="small muted">How do you say…</div><div class="front">${inline(ci.en)}</div>
        <div style="width:100%;max-width:420px;margin-top:16px" id="fin">${S.settings.typeCards ? `<input class="inp" id="cin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the German (or just press Enter)">${keysHtml()}` : ''}</div>
        <div id="fback"></div></div><div id="fact"><button class="btn wide" id="reveal">${S.settings.typeCards ? 'Check ↵' : 'Show answer'}</button></div>`;
    $('#cx').onclick = () => go(back);
    const inp = $('#cin'); inp && setTimeout(() => inp.focus(), 30);
    const reveal = () => {
      let res = null;
      if (inp && inp.value.trim()) {
        res = check(inp.value, answersOf(de));
        if (!res.ok && /^(der|die|das) /.test(de)) {
          const noArt = s => s.replace(/^(der|die|das)\s+/i, '');
          if (check(noArt(inp.value), answersOf(de).map(noArt)).ok) res = { ok: false, article: true };
        }
      }
      inp && (inp.disabled = true);
      $('#fback').innerHTML = `<div class="back ${gcls(de, ci.en)}">${inline('{{' + de + '}}')}</div>${ci.note ? `<div class="note">${inline(ci.note)}</div>` : ''}
        ${res ? `<div class="fb ${res.ok ? (res.note ? 'meh' : 'ok') : 'no'}" style="margin-top:10px">${res.ok ? (res.note || 'Richtig! ✅') : res.article ? 'Right word, wrong article! The article is part of the word.' : 'You wrote: ' + esc(inp.value)}</div>` : ''}`;
      say(de);
      if (learn) {
        const ok = res ? res.ok : true;
        $('#fact').innerHTML = `<button class="btn wide ${ok ? 'green' : ''}" id="nx">${ok ? 'Next ↵' : 'Got it — I\'ll see it again ↵'}</button>`;
        const tries = (againCount[de] = (againCount[de] || 0) + 1);
        const again = res ? (!ok && tries < 4) : tries < 2;
        if (again) queue.splice(Math.min(3, queue.length), 0, de); else seen++;
        $('#nx').onclick = show; $('#nx').focus(); return;
      }
      const sug = res ? (res.ok ? 3 : 1) : 0;
      $('#fact').innerHTML = `<div class="grade">
        <button class="g1" data-g="1">Again<small>forgot</small></button><button class="g2" data-g="2">Hard<small>${Math.max(1, Math.ceil(IV[Math.max(1, (S.cards[de] || {}).box || 1)] / 2))}d</small></button>
        <button class="g3" data-g="3">Good<small>${IV[Math.min(6, ((S.cards[de] || {}).box || 1) + 1)]}d</small></button><button class="g4" data-g="4">Easy<small>${IV[Math.min(6, ((S.cards[de] || {}).box || 1) + 2)]}d</small></button></div>
        <p class="small muted center">${sug ? 'Press Enter for ' + (sug === 3 ? '“Good”' : '“Again”') : 'Be honest — that is how it works best.'}</p>`;
      const doG = g => { grade(de, g); if (g === 1) queue.splice(Math.min(4, queue.length), 0, de); else seen++; show(); };
      $$('[data-g]').forEach(b => b.onclick = () => doG(+b.dataset.g));
      window._enter = sug ? () => doG(sug) : null;
    };
    $('#reveal').onclick = reveal;
    inp && inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); reveal(); } });
  }
  window._enter = null; show();
}
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && window._enter && !e.target.matches('input')) { const f = window._enter; window._enter = null; f(); }
  if (/^[1-4]$/.test(e.key) && !e.target.matches('input')) { const b = $(`[data-g="${e.key}"]`); b && b.click(); }
});

/* ---------------- day steps ---------------- */
function stepsFor(d) {
  const st = [];
  st.push({ k: 'review', ic: '🔁', t: 'Review old words', d: () => { const n = Math.min(dueCards().length, S.settings.cap); return n ? `${n} flashcards due · ~${Math.max(2, Math.round(n * 0.2))} min` : 'Nothing due — auto-complete ✓'; } });
  if (d.learn) st.push({ k: 'learn', ic: '📖', t: d.type === 'review' ? 'Recap' : d.type === 'test' ? 'Exam briefing' : 'Lesson', d: () => d.mins ? `~${d.mins} min · read it slowly, tap German to hear it` : 'Read it slowly, tap German to hear it' });
  if (d.cards && d.cards.length) st.push({ k: 'words', ic: '🆕', t: 'New words', d: () => `${d.cards.length} new flashcards · ~${Math.round(d.cards.length * 0.25) + 1} min` });
  const exn = exercisesFor(d).length;
  if (exn) st.push({ k: 'practice', ic: '✍️', t: d.type === 'test' ? 'Test' : 'Exercises', d: () => `${exn} exercises · ~${Math.round(exn * 0.6)} min` + (dayState(d.n).score ? ` · last score ${dayState(d.n).score}%` : '') });
  if (d.speak && d.speak.length) st.push({ k: 'speak', ic: '🗣️', t: 'Speak out loud', d: () => `${d.speak.length} sentences · listen & repeat` });
  return st;
}
function markStep(n, k) {
  const ds = dayState(n); ds.steps[k] = today(); logToday('steps');
  const d = dayBy(n);
  if (!ds.done && stepsFor(d).every(s => ds.steps[s.k])) { ds.done = today(); save(); celebrate(); toast(`Day ${n} complete! 🎉`); }
  save();
}

/* ---------------- gender colours (der blue · die red · das green) ---------------- */
function gcls(de, en) {
  const m = /^(der|die|das) [A-ZÄÖÜ]/.exec(de); if (!m || / \/ /.test(de)) return '';
  if (m[1] === 'die' && /\bpl\b|plural|\(pl/i.test(en || '')) return 'gp';
  return { der: 'gm', die: 'gf', das: 'gn' }[m[1]];
}

/* ---------------- lessons with "Your turn" checks after each section ---------------- */
let TRY = [];
function lessonWithTries(d) {
  TRY = [];
  const parts = String(d.learn || '').split(/\n(?=\s*## )/).filter(p => p.trim());
  const pool = dayEx(d).filter(e => ['f', 'a', 'm'].includes(e.t) && !(e.t === 'm' && e.o.join('').length > 160));
  const total = Math.min(pool.length, Math.max(4, parts.length * 2), 10);
  const per = parts.length ? Math.ceil(total / parts.length) : 0;
  let k = 0, out = '';
  parts.forEach((p, i) => {
    out += `<div class="card lesson">${md(p)}</div>`;
    const take = pool.slice(k, Math.min(total, k + per)); k += take.length;
    if (take.length) out += `<div class="card trybox"><div class="tryh">✏️ Your turn <span class="muted small">— check yourself before you read on</span></div>${take.map(tryHtml).join('')}</div>`;
  });
  return out;
}
function tryHtml(e) {
  const i = TRY.push(e) - 1;
  if (e.t === 'a') return `<div class="try" data-i="${i}"><div class="q"><b>___ ${esc(e.q)}</b></div><div class="artb">${['der', 'die', 'das'].map(a => `<button data-v="${a}" class="${{ der: 'gm', die: 'gf', das: 'gn' }[a]}">${a}</button>`).join('')}</div><div class="tfb"></div></div>`;
  if (e.t === 'm') return `<div class="try" data-i="${i}"><div class="q">${inline(e.q)}</div><div class="artb">${shuffle(e.o.map((x, k) => k)).map(k => `<button data-k="${k}">${inline(e.o[k])}</button>`).join('')}</div><div class="tfb"></div></div>`;
  let bi = 0;
  return `<div class="try" data-i="${i}"><div class="q">${inline(e.q).replace(/___/g, () => `<input class="blank" data-b="${bi++}" autocomplete="off" autocapitalize="off" spellcheck="false" size="7">`)} <button class="btn sm tchk">Check</button></div><div class="tfb"></div></div>`;
}
function wireTries(root) {
  $$('.try', root).forEach(el => {
    const e = TRY[+el.dataset.i], fb = $('.tfb', el); let done = false;
    const show = (ok, right, note) => {
      done = true; logToday('ex'); ok && logToday('exOk');
      fb.innerHTML = `<div class="fb ${ok ? (note ? 'meh' : 'ok') : 'no'}">${ok ? (note || 'Richtig! ✅') : '❌ Correct: <b>' + right + '</b>'}${e.why ? `<div class="small" style="margin-top:4px">${inline(e.why)}</div>` : ''}</div>`;
    };
    if (e.t === 'a') $$('[data-v]', el).forEach(b => b.onclick = () => { if (done) return; const ok = b.dataset.v === e.a; b.classList.add(ok ? 'ok' : 'no'); show(ok, esc(e.a + ' ' + e.q)); say(e.a + ' ' + e.q); });
    else if (e.t === 'm') $$('[data-k]', el).forEach(b => b.onclick = () => { if (done) return; const ok = +b.dataset.k === e.right; b.classList.add(ok ? 'ok' : 'no'); $(`[data-k="${e.right}"]`, el).classList.add('ok'); show(ok, inline(e.o[e.right])); });
    else {
      const fn = () => {
        if (done) return; let all = true, notes = [];
        $$('input.blank', el).forEach((inp, k) => { const r = check(inp.value, e.a[k] || ['']); inp.classList.add(r.ok ? 'ok' : 'no'); inp.disabled = true; if (!r.ok) all = false; if (r.note) notes.push(r.note); });
        const full = e.q.replace(/___/g, (() => { let k = 0; return () => e.a[k++][0]; })()).replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+([.,!?])/g, '$1');
        show(all, inline(full), notes[0]); say(full);
      };
      $('.tchk', el).onclick = fn;
      $$('input.blank', el).forEach(inp => inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); fn(); } }));
    }
  });
}

/* ---------------- pace & catch-up ---------------- */
function pace() {
  const doneN = DAYS.filter(d => isDone(d.n)).length, left = TOTAL - doneN;
  const daysLeft = Math.max(0, diffDays(today(), END()) + 1); // calendar days incl. today
  const doneToday = DAYS.filter(d => S.days[d.n] && S.days[d.n].done === today()).length;
  const should = Math.min(TOTAL, Math.max(0, diffDays(S.start, today()) + 1)); // lessons that should be done by tonight
  const behind = Math.max(0, should - doneN), ahead = Math.max(0, doneN - should);
  // catch-up: spread the missed lessons as one extra lesson per day
  const capacity = Math.max(0, daysLeft - Math.min(1, doneToday)); // one lesson per remaining day
  const doubleDays = Math.max(0, left - capacity);
  const plan = []; let nxt = currentDay(), extra = doubleDays;
  for (let i = 0; extra > 0 && i < Math.max(1, daysLeft) && nxt <= TOTAL; i++) {
    const cnt = (i === 0 && doneToday ? 0 : 1) + 1; extra--;
    const ds = []; for (let k = 0; k < cnt && nxt <= TOTAL; k++) ds.push(nxt++);
    plan.push({ date: addDays(today(), i), days: ds });
  }
  const last7 = Object.values(S.days).filter(x => x.done && diffDays(x.done, today()) < 7).length;
  const finish = last7 && left ? addDays(today(), Math.ceil(left / (last7 / 7)) - 1) : null;
  return { doneN, left, daysLeft, should, behind, ahead, plan, doubleDays, finish, doneToday };
}
function catchUpHtml(p) {
  if (!p.doubleDays) return '';
  const imp = p.left > p.daysLeft * 2;
  return `<div class="card catch"><h3 style="margin-top:0">🧯 Catch-up plan</h3>
    <p class="small">You missed ${p.doubleDays} day${p.doubleDays > 1 ? 's' : ''}. No stress — do <b>one extra lesson</b> on the next ${p.doubleDays} day${p.doubleDays > 1 ? 's' : ''} (about 50 min instead of 30; the flashcard review only once). Then you're back on track for ${nice(END())}.</p>
    ${p.plan.map(x => `<div class="wl"><span><b>${x.date === today() ? 'Today' : nice(x.date)}</b></span><span class="small">${x.days.map(n => 'Day ' + n).join(' + ')}</span></div>`).join('')}
    ${imp ? '<p class="small" style="color:var(--bad)">That is a lot — consider moving the start date in Me → Settings, or doing a weekend marathon.</p>' : ''}</div>`;
}

/* ---------------- views ---------------- */
const V = {};
V.today = () => {
  const cur = currentDay(), exp = expectedDay();
  if (cur > TOTAL) return finishedView();
  const doneToday = DAYS.filter(d => S.days[d.n] && S.days[d.n].done === today()).length;
  const behind = exp - cur + (doneToday && cur > exp ? 0 : 0);
  const d = dayBy(cur);
  if (doneToday && (cur > exp || pace().doubleDays)) return doneTodayView(cur);
  return dayView(cur, { home: true, behind });
};
function statusPill() {
  const p = pace();
  if (p.doneN >= TOTAL) return `<span class="pill g">🏆 Book finished</span>`;
  if (p.doubleDays) return `<span class="pill r">⏰ ${p.doubleDays} day${p.doubleDays > 1 ? 's' : ''} behind — catch-up plan below</span>`;
  if (p.ahead) return `<span class="pill g">🚀 ${p.ahead} day${p.ahead > 1 ? 's' : ''} ahead</span>`;
  return `<span class="pill g">✅ On track for ${nice(END())}</span>`;
}
function heroHtml(cur) {
  const doneN = DAYS.filter(x => isDone(x.n)).length, left = Math.max(0, diffDays(today(), END()));
  return `<div class="hero"><div class="eyebrow">${nice(today())} · ${left} days until ${nice(END())}</div>
    <h1>Day ${Math.min(cur, TOTAL)} of ${TOTAL}</h1><p>${doneN} days done · ${Object.keys(S.cards).length} words in your memory deck</p>
    <div class="bar"><i style="width:${doneN / TOTAL * 100}%"></i></div></div>`;
}
function dayView(n, o = {}) {
  const d = dayBy(n); if (!d) return go('#plan');
  const ds = dayState(n), ch = COURSE.chapters[d.ch] || {};
  const st = stepsFor(d);
  // auto-complete review when nothing is due and this is the active day
  if (!ds.steps.review && !dueCards().length && n === currentDay()) { ds.steps.review = today(); save(); }
  const v = $('#view');
  v.innerHTML = (o.home ? heroHtml(n) + `<div style="margin:-4px 0 12px">${statusPill()}</div>` + catchUpHtml(pace()) : `<button class="back" onclick="history.back()">← Back</button>`) +
    `<div class="row" style="margin-top:6px"><div class="grow"><div class="small muted">${d.ch ? `Chapter ${d.ch} · ${esc(ch.title || '')}` : 'Review'} · planned for ${nice(dateOf(n))}</div>
     <h1>${esc(d.title)}</h1><p class="sub">${inline(d.sub || '')}</p></div></div>
     <div class="steps">${st.map((s, i) => `<button class="step ${ds.steps[s.k] ? 'done' : ''}" data-step="${s.k}"><div class="ic">${s.ic}</div><div><div class="t">${i + 1}. ${s.t}</div><div class="d">${s.d()}</div></div><div class="chk">${ds.steps[s.k] ? '✅' : '›'}</div></button>`).join('')}</div>
     ${ds.done ? `<div class="card center"><b>✅ Day ${n} completed</b> <span class="muted small">(${nice(ds.done)})</span><p class="small muted">You can redo any step as often as you like.</p></div>` : `<p class="small muted center" style="margin-top:14px">Do the steps in order. Whole day ≈ 30 minutes.</p>`}
     ${o.home && n < TOTAL ? `<p class="center"><button class="btn ghost sm" onclick="location.hash='#plan'">See the full plan →</button></p>` : ''}`;
  $$('[data-step]').forEach(b => b.onclick = () => go(`#day/${n}/${b.dataset.step}`));
}
function doneTodayView(cur) {
  const v = $('#view');
  const p = pace();
  v.innerHTML = heroHtml(cur) + catchUpHtml(p) + `<div class="card center"><div class="big-emoji">🎉</div><h1>Fertig für heute!</h1><p class="sub">You finished today's day. Rest is part of learning — your brain files the words away while you sleep.</p>
    <div class="steps" style="text-align:left">
      <button class="step" onclick="location.hash='#review'"><div class="ic">🔁</div><div><div class="t">Extra flashcards</div><div class="d">${dueCards().length} due right now</div></div><div class="chk">›</div></button>
      <button class="step" onclick="location.hash='#mistakes'"><div class="ic">🩹</div><div><div class="t">Fix my mistakes</div><div class="d">${Object.keys(S.mistakes).length} exercises in your mistake bank</div></div><div class="chk">›</div></button>
      <button class="step" onclick="location.hash='#day/${cur}'"><div class="ic">⏩</div><div><div class="t">${p.doubleDays ? 'Catch-up: do' : 'Start'} Day ${cur} ${p.doubleDays ? 'now' : 'early'}</div><div class="d">${esc((dayBy(cur) || {}).title || '')}</div></div><div class="chk">›</div></button>
    </div></div>`;
}
function finishedView() {
  $('#view').innerHTML = heroHtml(TOTAL + 1) + `<div class="card center"><div class="big-emoji">🏆</div><h1>Du hast das Buch geschafft!</h1><p class="sub">All ${TOTAL} days are done. Keep your flashcards going daily so nothing fades, and redo the mock test.</p>
  <button class="btn wide" onclick="location.hash='#review'">Review flashcards (${dueCards().length} due)</button></div>`;
}

V.day = (n, step) => {
  n = +n; const d = dayBy(n); if (!d) return go('#plan');
  if (!step) return dayView(n);
  const back = `#day/${n}`;
  if (step === 'review') {
    const list = shuffle(dueCards().slice(0, S.settings.cap));
    return runCards({ list, title: 'Review', back: n === currentDay() ? '#today' : back, onFinish: () => markStep(n, 'review') });
  }
  if (step === 'learn') {
    const v = $('#view');
    const vocab = (d.cards || []).map(cardParts);
    v.innerHTML = `<button class="back" onclick="location.hash='${back}'">← Day ${n}</button><div class="small muted">Day ${n} · ${d.type === 'review' ? 'Recap' : 'Lesson'}</div><h1>${esc(d.title)}</h1>
      ${lessonWithTries(d)}
      ${vocab.length ? `<div class="card"><h2 style="margin-top:0">🆕 Today's words (${vocab.length})</h2><p class="small muted">Tap to hear. 🔵 der · 🔴 die · 🟢 das. You'll drill these in the next step.</p><div class="vocab">${vocab.map(c => `<div><span class="de ${gcls(c.de, c.en)}" data-say="${esc(c.de)}">${esc(c.de)}</span><span class="en">${esc(c.en)}${c.note ? ' · ' + esc(c.note) : ''}</span></div>`).join('')}</div></div>` : ''}
      <button class="btn wide gold" id="ldone">I've read it ✓ — next step</button>`;
    wireTries(v);
    $('#ldone').onclick = () => { markStep(n, 'learn'); go(back); };
    window.scrollTo(0, 0); return;
  }
  if (step === 'words') {
    const list = (d.cards || []).map(l => cardParts(l).de);
    return runCards({ list, title: 'New words', back, learn: true, onFinish: () => { addCards(d); markStep(n, 'words'); } });
  }
  if (step === 'practice') {
    const items = exercisesFor(d);
    return runQuiz({
      items, back, backLabel: 'Back to Day ' + n, mastery: 5, refill: () => exercisesFor(d),
      onAnswer: (it, ok, retry) => { if (!ok && !retry) { S.mistakes[it.id] = (S.mistakes[it.id] || 0) + 1; save(); } },
      onFinish: r => { dayState(n).score = r.pct; dayState(n).best = Math.max(dayState(n).best || 0, r.pct); markStep(n, 'practice'); }
    });
  }
  if (step === 'speak') {
    const v = $('#view'); const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    v.innerHTML = `<button class="back" onclick="location.hash='${back}'">← Day ${n}</button><h1>🗣️ Speak out loud</h1>
      <p class="sub">1) Tap 🔊 and listen. 2) Say it out loud 2–3 times — really out loud! ${SR ? '3) Tap 🎤 and the app checks what it heard.' : ''}</p>
      <div class="card">${d.speak.map((s, k) => { const [de, en] = s.split('|'); return `<div class="speakrow"><button class="spk" data-say="${esc(strip(de))}">🔊</button><button class="spk" title="slow" data-slow="${esc(strip(de))}">🐢</button><div class="s"><div>${inline(de)}</div><div class="en">${esc(en || '')}</div><div class="heard" id="h${k}"></div></div>${SR ? `<button class="mic" data-mic="${k}">🎤</button>` : ''}</div>`; }).join('')}</div>
      <button class="btn wide gold" id="sdone">Done speaking ✓</button>`;
    $$('[data-slow]').forEach(b => b.onclick = () => say(b.dataset.slow, 0.6));
    $$('[data-mic]').forEach(b => b.onclick = () => {
      const k = +b.dataset.mic, target = strip(d.speak[k].split('|')[0]);
      const r = new SR(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3;
      b.classList.add('on'); b.textContent = '●';
      r.onresult = e => {
        const alts = [...e.results[0]].map(x => x.transcript);
        const score = Math.max(...alts.map(a => similarity(a, target)));
        $('#h' + k).innerHTML = `${score >= 80 ? '🟢' : score >= 55 ? '🟡' : '🔴'} heard: “${esc(alts[0])}” — ${score}% match`;
      };
      r.onerror = e => { $('#h' + k).textContent = e.error === 'not-allowed' ? 'Microphone blocked — allow it in the browser.' : 'Didn\'t catch that, try again.'; };
      r.onend = () => { b.classList.remove('on'); b.textContent = '🎤'; };
      r.start();
    });
    $('#sdone').onclick = () => { markStep(n, 'speak'); go(back); };
    return;
  }
};
function similarity(a, b) {
  const w = s => fold(clean(s)).split(' ').filter(Boolean);
  const A = w(a), B = w(b); if (!B.length) return 0;
  let hit = 0; const pool = A.slice();
  B.forEach(x => { const i = pool.indexOf(x); if (i >= 0) { hit++; pool.splice(i, 1); } });
  return Math.round(hit / Math.max(B.length, A.length) * 100);
}

V.plan = () => {
  const cur = currentDay(); let html = `<h1>Your plan</h1><p class="sub">${TOTAL} days · ${nice(S.start)} → ${nice(END())} · ~30 min a day. ${statusPill()}</p>`;
  let lastCh = null;
  DAYS.forEach(d => {
    const key = d.ch || 'R' + d.n;
    if (d.ch && d.ch !== lastCh) { const c = COURSE.chapters[d.ch] || {}; html += `<div class="chap"><b>Kapitel ${d.ch}</b><span style="font-weight:700">${esc(c.title || '')}</span><span class="muted small">${esc(c.en || '')}</span></div>`; }
    if (!d.ch && lastCh !== key) html += `<div class="chap"><b>${d.type === 'test' ? 'Final' : 'Review'}</b></div>`;
    lastCh = d.ch || key;
    const cls = isDone(d.n) ? 'done' : d.n === cur ? 'cur' : '';
    html += `<button class="dayrow ${cls}" onclick="location.hash='#day/${d.n}'"><div class="num">${isDone(d.n) ? '✓' : d.n}</div><div class="grow"><div class="tt">${esc(d.title)}</div><div class="ty">${d.type === 'review' ? '🔁 Review day' : d.type === 'test' ? '📝 Test day' : (d.cards || []).length + ' words · ' + exercisesFor(d).length + ' exercises'}${dayState(d.n).best ? ' · best ' + dayState(d.n).best + '%' : ''}</div></div><div class="date">${nice(dateOf(d.n))}</div></button>`;
  });
  $('#view').innerHTML = html;
};

/* practice hub */
const learnedChs = () => { const s = new Set(); DAYS.forEach(d => { if (isDone(d.n) || dayState(d.n).steps.learn) s.add(d.ch); }); return s; };
V.cards = () => {
  const due = dueCards().length, nCards = Object.keys(S.cards).length, chs = learnedChs();
  const verbsN = Object.values(VERBS).filter(v => chs.has(v.ch)).length;
  const perfN = Object.values(VERBS).filter(v => chs.has(v.ch) && v.perf && chs.has(6)).length;
  $('#view').innerHTML = `<h1>Practice</h1><p class="sub">Extra training any time. Your daily plan already includes what you need — this is bonus.</p>
   ${tool('#review', '🔁', `Flashcard review`, `${due} due now · ${nCards} words in your deck`)}
   ${tool('#drill/verbs', '🔤', 'Conjugation drill', verbsN ? `${verbsN} verbs you've met · type the right form` : 'Unlocks after your first lesson')}
   ${tool('#drill/articles', '🎯', 'der · die · das', 'Quick-fire article game with your nouns')}
   ${chs.has(6) ? tool('#drill/perfekt', '⏮️', 'Perfekt drill', `${perfN} verbs · “hat gemacht” or “ist gefahren”?`) : ''}
   ${tool('#mistakes', '🩹', 'Fix my mistakes', `${Object.keys(S.mistakes).length} exercises you got wrong before`)}
   ${tool('#mixed', '🎲', 'Mixed exercises', 'Random exercises from days you have done')}
   ${tool('#words', '📚', 'All my words', 'Search your deck, see how well you know each word')}`;
};
const tool = (href, ic, t, d) => `<button class="tool" onclick="location.hash='${href}'"><div class="ic">${ic}</div><div class="grow"><div class="t">${t}</div><div class="d">${d}</div></div><div>›</div></button>`;
V.review = () => runCards({ list: shuffle(dueCards().slice(0, S.settings.cap)), title: 'Review', back: '#cards', onFinish: () => { const c = currentDay(); if (c <= TOTAL && !dueCards().length) { dayState(c).steps.review = today(); save(); } } });
function drillItems(kind) {
  const chs = learnedChs(); const items = [];
  if (kind === 'verbs') {
    const vs = Object.values(VERBS).filter(v => chs.has(v.ch)); if (!vs.length) { toast('Do a lesson first'); return go('#cards'); }
    for (let i = 0; i < 20; i++) { const v = vs[Math.floor(Math.random() * vs.length)], p = Math.floor(Math.random() * 6); const pr = PERS[p].split('/')[Math.floor(Math.random() * PERS[p].split('/').length)];
      items.push({ id: 'v' + i, t: 'v', qHtml: `<span class="muted small">${esc(v.en)}</span><br>${esc(pr)} ___ <span class="muted">(${esc(v.inf)})</span>`, a: [v.forms[p]], sayAfter: pr + ' ' + v.forms[p], ph: 'conjugated form' }); }
  } else if (kind === 'perfekt') {
    const vs = Object.values(VERBS).filter(v => chs.has(v.ch) && v.perf);
    for (let i = 0; i < 20; i++) { const v = vs[Math.floor(Math.random() * vs.length)]; items.push({ id: 'p' + i, t: 'p', qHtml: `Perfekt (er/sie/es) of <b>${esc(v.inf)}</b> <span class="muted small">— ${esc(v.en)}</span><br><span class="small muted">e.g. “hat gemacht”</span>`, a: [v.perf], sayAfter: 'er ' + v.perf, ph: 'hat/ist + Partizip II' }); }
  } else if (kind === 'articles') {
    const nouns = Object.keys(S.cards).map(de => CARD_INFO[de]).filter(c => c && /^(der|die|das) [A-ZÄÖÜ]/.test(c.de) && !/\(pl/.test(c.en) && !/ \/ /.test(c.de));
    if (nouns.length < 4) { toast('Learn a few nouns first (Chapter 2)'); return go('#cards'); }
    shuffle(nouns).slice(0, 20).forEach((c, i) => { const [art, ...rest] = c.de.split(' '); items.push({ id: 'a' + i, t: 'a', q: rest.join(' ').replace(/,.*$/, ''), a: art, why: c.en }); });
  }
  return items;
}
V.drill = kind => { const items = drillItems(kind); if (!items || !items.length) return; runQuiz({ items, back: '#cards', mastery: 5, refill: () => drillItems(kind) || [] }); };
V.mistakes = () => {
  const all = allExById(); const items = shuffle(Object.keys(S.mistakes).map(id => all[id]).filter(Boolean)).slice(0, 20);
  if (!items.length) { $('#view').innerHTML = `<div class="card center"><div class="big-emoji">✨</div><h1>Mistake bank is empty</h1><p class="sub">Every exercise you get wrong lands here so you can fix it later.</p><button class="btn" onclick="location.hash='#cards'">Back</button></div>`; return; }
  runQuiz({ items, back: '#cards', onAnswer: (it, ok, retry) => { if (ok && !retry) { delete S.mistakes[it.id]; save(); } } });
};
V.mixed = () => {
  const all = () => DAYS.filter(d => isDone(d.n)).flatMap(dayEx); const items = shuffle(all()).slice(0, 15);
  if (!items.length) { toast('Finish a day first'); return go('#cards'); }
  runQuiz({ items, back: '#cards', mastery: 5, refill: all, onAnswer: (it, ok, retry) => { if (!ok && !retry) { S.mistakes[it.id] = (S.mistakes[it.id] || 0) + 1; save(); } } });
};
V.words = () => {
  const v = $('#view');
  const rows = Object.keys(CARD_INFO).map(de => ({ ...CARD_INFO[de], st: S.cards[de] }));
  let filter = 'mine';
  const draw = () => {
    const q = fold(($('#ws') || { value: '' }).value);
    const list = rows.filter(r => (filter === 'all' || r.st) && (!q || fold(r.de + ' ' + r.en).includes(q)));
    $('#wl').innerHTML = list.slice(0, 400).map(r => `<div class="wl"><div><span class="de ${gcls(r.de, r.en)}" data-say="${esc(r.de)}">${esc(r.de)}</span><div class="m">${esc(r.en)} · Kap. ${r.ch}</div></div>${r.st ? `<span class="lvl l${r.st.box <= 1 && r.st.lapses ? 0 : r.st.box >= 5 ? 5 : 3}">${r.st.box >= 5 ? 'strong' : r.st.box >= 3 ? 'ok' : 'learning'}</span>` : '<span class="lvl">not yet</span>'}</div>`).join('') || '<p class="muted">Nothing here yet.</p>';
  };
  v.innerHTML = `<button class="back" onclick="location.hash='#cards'">← Practice</button><h1>Words</h1>
    <div class="chips"><button data-f="mine" class="on">My deck (${rows.filter(r => r.st).length})</button><button data-f="all">Whole book (${rows.length})</button></div>
    <input class="search" id="ws" placeholder="Search German or English…"><div class="card" id="wl"></div>`;
  $('#ws').oninput = draw;
  $$('[data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; $$('[data-f]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
  draw();
};

V.grammar = (sub, id) => {
  const v = $('#view');
  if (sub === 'verbs') {
    const list = Object.values(VERBS).sort((a, b) => a.inf.localeCompare(b.inf, 'de'));
    v.innerHTML = `<button class="back" onclick="location.hash='#grammar'">← Grammar</button><h1>Verb table</h1><p class="sub">${list.length} verbs from the book. Present tense + Perfekt.</p><input class="search" id="vs" placeholder="Search a verb (German or English)…"><div id="vl"></div>`;
    const draw = () => {
      const q = fold($('#vs').value);
      $('#vl').innerHTML = list.filter(x => !q || fold(x.inf + ' ' + x.en).includes(q)).slice(0, 60).map(x => `<details class="sheet"><summary><span><span class="de" data-say="${esc(x.inf)}">${esc(x.inf)}</span> <span class="muted small">${esc(x.en)} · Kap. ${x.ch}</span></span></summary><div class="lesson"><div class="tbl"><table class="vt">${PERS.map((p, k) => `<tr><td>${p}</td><td><span class="de" data-say="${esc(p.split('/')[0] + ' ' + x.forms[k])}">${esc(x.forms[k])}</span></td></tr>`).join('')}${x.perf ? `<tr><td>Perfekt</td><td><span class="de" data-say="er ${esc(x.perf)}">er ${esc(x.perf)}</span></td></tr>` : ''}</table></div></div></details>`).join('');
    };
    $('#vs').oninput = draw; draw(); return;
  }
  if (sub === 'lesson') { const d = dayBy(+id); v.innerHTML = `<button class="back" onclick="history.back()">← Back</button><div class="small muted">Day ${d.n}</div><h1>${esc(d.title)}</h1><div class="card lesson">${md(d.learn)}</div>`; return; }
  const chs = Object.keys(COURSE.chapters).map(Number).sort((a, b) => a - b);
  v.innerHTML = `<h1>Grammar & lessons</h1><p class="sub">Every cheat sheet and lesson in one place. Tap German words to hear them.</p>
    ${tool('#grammar/verbs', '🔤', 'Verb table', 'All verbs: present tense and Perfekt')}
    ${chs.map(c => { const C = COURSE.chapters[c]; const ds = DAYS.filter(d => d.ch === c);
      return `<details class="sheet"><summary><span>Kapitel ${c} · ${esc(C.title)} <span class="muted small">${esc(C.en || '')}</span></span></summary><div class="lesson">
        ${C.sheet ? `<h3>📌 Cheat sheet</h3>${md(C.sheet)}` : ''}<h3>📖 Lessons</h3>${ds.map(d => `<div class="wl"><a href="#grammar/lesson/${d.n}" style="color:inherit">Day ${d.n}: ${esc(d.title)}</a>${isDone(d.n) ? '<span class="lvl l5">done</span>' : ''}</div>`).join('')}</div></details>`; }).join('')}`;
};

V.progress = () => {
  const p = pace(), pct = Math.round(p.doneN / TOTAL * 100), shouldPct = Math.round(p.should / TOTAL * 100);
  const words = Object.keys(CARD_INFO), mine = words.filter(w => S.cards[w]), known = mine.filter(w => S.cards[w].box >= 3), strong = mine.filter(w => S.cards[w].box >= 5);
  const G = COURSE.grammarMap || [], gAll = G.flatMap(a => a.items), gDone = gAll.filter(([, ds]) => ds.every(isDone)).length;
  const exT = Object.values(S.log).reduce((a, l) => a + (l.ex || 0), 0), exOk = Object.values(S.log).reduce((a, l) => a + (l.exOk || 0), 0);
  const acc = exT ? Math.round(exOk / exT * 100) : null;
  const status = p.doneN >= TOTAL ? ['g', '🏆 You finished the whole book!'] : p.doubleDays ? ['r', `⏰ ${p.doubleDays} day${p.doubleDays > 1 ? 's' : ''} behind`] : p.ahead ? ['g', `🚀 ${p.ahead} day${p.ahead > 1 ? 's' : ''} ahead`] : ['g', '✅ On track'];
  const meter = (label, val, max, sub) => `<div class="meter"><div class="row"><b class="grow">${label}</b><span>${max ? Math.round(val / max * 100) : 0}%</span></div><div class="bar"><i style="width:${max ? val / max * 100 : 0}%"></i></div><div class="small muted">${sub}</div></div>`;
  const chs = Object.keys(COURSE.chapters).map(Number).sort((a, b) => a - b);
  const exam = [66, 67, 68].map(n => dayState(n).best).filter(x => x != null);
  $('#view').innerHTML = `<h1>Progress</h1><p class="sub">How far you are in <i>Spektrum Deutsch A1+</i> — and whether you'll make it by ${nice(END())}.</p>
   <div class="card prog-hero"><div class="ring" style="--p:${pct};--s:${shouldPct}"><div><b>${pct}%</b><span>of the book</span></div></div>
     <div class="grow"><span class="pill ${status[0]}" style="font-size:14px">${status[1]}</span>
       <p class="small" style="margin:10px 0 4px">${p.doneN} of ${TOTAL} days done · by tonight you should be at <b>${shouldPct}%</b> (Day ${Math.max(1, p.should)}).</p>
       <p class="small muted" style="margin:0">${p.left ? `${p.left} days of material left, ${p.daysLeft} calendar days until ${nice(END())}.` : 'All material done — keep reviewing your flashcards!'}${p.finish && p.left ? ` At your pace of the last 7 days you'd finish around <b>${nice(p.finish)}</b>.` : ''}</p></div></div>
   ${catchUpHtml(p)}
   <div class="card">${meter('📖 Lessons done', p.doneN, TOTAL, `${p.doneN} / ${TOTAL} days`)}
     ${meter('🧠 Words you know', known.length, words.length, `${known.length} known · ${strong.length} rock-solid · ${mine.length} met · ${words.length} words in the book`)}
     ${meter('📐 Grammar topics finished', gDone, gAll.length, `${gDone} / ${gAll.length} grammar points from the book's overview`)}
     <div class="small muted" style="margin-top:8px">✍️ Exercise accuracy: <b>${acc == null ? '—' : acc + '%'}</b>${exT ? ` (${exT} answers)` : ''}${exam.length ? ` · 🎓 Exam practice best: <b>${Math.max(...exam)}%</b>` : ''}</div></div>
   <h2>Chapter by chapter</h2>
   <div class="card">${chs.map(c => { const C = COURSE.chapters[c], ds = DAYS.filter(d => d.ch === c), dn = ds.filter(d => isDone(d.n)).length;
      const cw = words.filter(w => CARD_INFO[w].ch === c), ck = cw.filter(w => S.cards[w] && S.cards[w].box >= 3).length, test = dayState(ds[ds.length - 1].n).best;
      return `<div class="chrow"><div class="row"><b class="grow">Kap. ${c} · ${esc(C.title)}</b><span class="small">${dn === ds.length ? '✅' : dn + '/' + ds.length + ' days'}</span></div>
        <div class="bar"><i style="width:${dn / ds.length * 100}%"></i></div><div class="small muted">${ck}/${cw.length} words known${test != null ? ` · test ${test}%` : ''}</div></div>`; }).join('')}</div>
   <h2>Every grammar point in the book</h2><p class="small muted">From the book's grammar overview. ✅ = you've done the day(s) that teach it. Tap to open the lesson.</p>
   ${G.map(a => `<details class="sheet" open><summary><span>${esc(a.area)} <span class="muted small">${a.items.filter(([, ds]) => ds.every(isDone)).length}/${a.items.length}</span></span></summary><div>
     ${a.items.map(([t, ds]) => `<div class="wl"><span>${ds.every(isDone) ? '✅' : ds.some(isDone) ? '🟡' : '⚪'} ${esc(t)}</span><span class="small">${ds.map(n => `<a href="#grammar/lesson/${n}">Day ${n}</a>`).join(', ')}</span></div>`).join('')}</div></details>`).join('')}`;
};

V.stats = () => {
  const cards = Object.values(S.cards), strong = cards.filter(c => c.box >= 5).length, ok = cards.filter(c => c.box >= 3 && c.box < 5).length;
  const days = []; for (let i = 20; i >= 0; i--) days.push(addDays(today(), -i));
  const max = Math.max(5, ...days.map(t => S.log[t] ? (S.log[t].ex || 0) + (S.log[t].cards || 0) : 0));
  const exT = Object.values(S.log).reduce((a, l) => a + (l.ex || 0), 0), exOk = Object.values(S.log).reduce((a, l) => a + (l.exOk || 0), 0);
  const voices = 'speechSynthesis' in window ? speechSynthesis.getVoices().filter(v => /^de/i.test(v.lang)) : [];
  $('#view').innerHTML = `<h1>Me</h1><p class="sub">Your progress and settings.</p>
   <div class="grid2"><div class="stat"><div class="v">🔥 ${streak()}</div><div class="l">day streak</div></div><div class="stat"><div class="v">${DAYS.filter(d => isDone(d.n)).length}/${TOTAL}</div><div class="l">days done</div></div>
   <div class="stat"><div class="v">${cards.length}</div><div class="l">words learned · ${strong} strong, ${ok} ok</div></div><div class="stat"><div class="v">${exT ? Math.round(exOk / exT * 100) : 0}%</div><div class="l">exercise accuracy (${exT} answers)</div></div></div>
   <div class="card"><b>Last 3 weeks</b><span class="small muted"> · answers + cards per day</span><div class="chart">${days.map(t => { const l = S.log[t] || {}; const val = (l.ex || 0) + (l.cards || 0); return `<div class="${val ? '' : 'z'}" style="height:${Math.max(2, val / max * 100)}%" title="${t}: ${val}"></div>`; }).join('')}</div></div>
   <div class="card"><h3 style="margin-top:0">⚙️ Settings</h3>
     <label class="row" style="margin:10px 0"><span class="grow">Start date of the plan</span><input type="date" id="sStart" value="${S.start}" class="search" style="width:auto;margin:0"></label>
     <label class="row" style="margin:10px 0"><span class="grow">Type answers on flashcards</span><input type="checkbox" id="sType" ${S.settings.typeCards ? 'checked' : ''}></label>
     <label class="row" style="margin:10px 0"><span class="grow">Max flashcard reviews per day</span><input type="number" id="sCap" value="${S.settings.cap}" min="10" max="300" class="search" style="width:90px;margin:0"></label>
     <label class="row" style="margin:10px 0"><span class="grow">Speaking speed</span><input type="range" id="sRate" min="0.6" max="1.1" step="0.05" value="${S.settings.rate}"></label>
     ${voices.length ? `<label class="row" style="margin:10px 0"><span class="grow">German voice</span><select id="sVoice" class="search" style="width:auto;margin:0">${voices.map(x => `<option ${voice && voice.name === x.name ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>` : '<p class="small muted">No German voice found in this browser — try Chrome or Safari for audio.</p>'}
     <button class="btn ghost sm" data-say="Hallo! Ich heiße Anna und ich komme aus Deutschland.">🔊 Test voice</button></div>
   <div class="card"><h3 style="margin-top:0">💾 Backup</h3><p class="small muted">Progress is saved in this browser. Export it to move to another device or keep a backup.</p>
     <div class="row"><button class="btn sm" id="exp">Export progress</button><label class="btn ghost sm">Import<input type="file" id="imp" accept=".json" hidden></label><button class="btn ghost sm" id="rst" style="margin-left:auto;color:var(--bad)">Reset</button></div></div>`;
  $('#sStart').onchange = e => { S.start = e.target.value; save(); toast('Plan dates updated'); };
  $('#sType').onchange = e => { S.settings.typeCards = e.target.checked; save(); };
  $('#sCap').onchange = e => { S.settings.cap = +e.target.value || 80; save(); };
  $('#sRate').onchange = e => { S.settings.rate = +e.target.value; save(); say('So schnell spreche ich jetzt.'); };
  const sv = $('#sVoice'); sv && (sv.onchange = e => { S.settings.voice = e.target.value; save(); pickVoice(); say('Hallo, so klinge ich.'); });
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `deutsch-a1-progress-${today()}.json`; a.click(); };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!o.days) throw 0; localStorage.setItem(KEY, t); location.reload(); } catch (_) { toast('That file is not a valid backup'); } }); };
  $('#rst').onclick = () => { if (confirm('Delete ALL progress? This cannot be undone.') && confirm('Really? Export a backup first if unsure.')) { localStorage.removeItem(KEY); location.reload(); } };
};
function streak() {
  let s = 0, t = today(); if (!(S.log[t] && S.log[t].steps)) t = addDays(t, -1);
  while (S.log[t] && (S.log[t].steps || S.log[t].cards)) { s++; t = addDays(t, -1); }
  return s;
}

function celebrate() {
  const c = document.createElement('div'); c.className = 'confetti'; document.body.appendChild(c);
  const em = ['🎉', '⭐', '🥨', '🇩🇪', '✨', '💛'];
  for (let i = 0; i < 40; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length];
    s.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:-30px;font-size:${16 + Math.random() * 18}px;transition:transform ${1.6 + Math.random()}s cubic-bezier(.2,.6,.4,1),opacity 2.4s;`;
    c.appendChild(s); requestAnimationFrame(() => { s.style.transform = `translateY(${innerHeight + 60}px) rotate(${Math.random() * 720 - 360}deg)`; s.style.opacity = '.2'; }); }
  setTimeout(() => c.remove(), 3000);
}

/* ---------------- router ---------------- */
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  window._enter = null;
  const [name, a, b] = (location.hash.slice(1) || 'today').split('/');
  const tab = { today: 'today', day: 'today', plan: 'plan', cards: 'cards', review: 'cards', drill: 'cards', mistakes: 'cards', mixed: 'cards', words: 'cards', grammar: 'grammar', stats: 'stats', progress: 'progress' }[name] || 'today';
  $$('#tabs button').forEach(x => x.classList.toggle('on', x.dataset.tab === tab));
  (V[name] || V.today)(a, b);
  $('#streak').textContent = '🔥 ' + streak();
  if (!/^(day\/\d+\/learn|grammar)/.test(location.hash.slice(1))) window.scrollTo(0, 0);
}
$$('#tabs button').forEach(b => b.onclick = () => go('#' + b.dataset.tab));
window.addEventListener('hashchange', route);
route();
})();
