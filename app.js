/* La Strada del Futuro · the activity engine. Italiano 3 · Unità 3 (il futuro).
   (c) 2026 Asu Sco. All rights reserved. No logins, no names, nothing uploaded: progress stays in this browser. */
(function () {
'use strict';
var W = window, D = document;
var KEY = 'lastrada_v1', INBOX = 'boh_bc_inbox_3';
var BC_FIRST = 25, BC_AGAIN = 5, BC_IMB = 50;
var LV = [null, { it: 'Fatto!', en: 'Done!' }, { it: 'Forte!', en: 'Strong!' }, { it: 'Imbattibile!', en: 'Unbeatable!' }];

/* ---------- helpers ---------- */
function $(s, r) { return (r || D).querySelector(s); }
function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
var LASTPOS = {}, LASTANY = -1;
/* Shuffle options so the right one never sits where it sat last time (for this card, and for the card before). */
function shuffleOpts(opts, isRight, key) {
  var out = opts, k = 0, pos;
  do { out = mix(opts); pos = out.findIndex(isRight); k++; }
  while (opts.length > 1 && k < 40 && (pos === LASTPOS[key] || (opts.length > 2 && pos === LASTANY)));
  LASTPOS[key] = pos; LASTANY = pos;
  return out;
}
var SV = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 13V8.5M12 13l3 2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v8.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3.5 9.5h17M3.5 14.5h17M10 4.5v15" stroke="currentColor" stroke-width="2"/></svg>',
  snd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  big: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="1" y="18" font-size="13" font-weight="800" fill="currentColor" font-family="sans-serif">A</text><text x="10" y="19" font-size="17" font-weight="800" fill="currentColor" font-family="sans-serif">A</text></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.5" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.7 5.8 6.3.7-4.7 4.3 1.3 6.3L12 16.7l-5.6 3.2 1.3-6.3L3 9.3l6.3-.7z"/></svg>',
  hint: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};
var EQ = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';

/* ---------- saved progress (this device only; never breaks the app) ---------- */
function load() { var o = null; try { o = JSON.parse(W.localStorage.getItem(KEY) || 'null'); } catch (e) {} if (!o || typeof o !== 'object') o = {}; o.done = o.done || {}; o.imb = o.imb || {}; o.ph = o.ph || {}; return o; }
var S = load();
function save() { try { W.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function pay(n) { if (!(n > 0)) return 0; try { var c = parseInt(W.localStorage.getItem(INBOX) || '0', 10) || 0; W.localStorage.setItem(INBOX, String(c + n)); } catch (e) { return 0; } return n; }
function level(n) { return Math.min(3, S.done[n] || 0); }

/* ---------- UI sounds (WebAudio, soft) ---------- */
var AC = null;
function tone(name) {
  if (S.mute) return;
  var seq = { tap: [[660, 0, 0.06, 'sine', 0.06]], ok: [[784, 0, 0.13, 'triangle'], [1047, 0.09, 0.22, 'triangle']], soft: [[440, 0, 0.14, 'sine', 0.07], [392, 0.1, 0.2, 'sine', 0.07]],
    done: [[523, 0, 0.14, 'triangle'], [659, 0.11, 0.14, 'triangle'], [784, 0.22, 0.14, 'triangle'], [1047, 0.33, 0.35, 'triangle']] }[name];
  try {
    AC = AC || new (W.AudioContext || W.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    var t = AC.currentTime + 0.01;
    seq.forEach(function (n) {
      var o = AC.createOscillator(), g = AC.createGain(), v = n[4] || 0.1;
      o.type = n[3] || 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(v, t + n[1] + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + n[2]);
      o.connect(g); g.connect(AC.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + 0.03);
    });
  } catch (e) {}
}
D.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b && !b.hasAttribute('data-nosnd')) tone('tap'); }, true);

/* ---------- song clips: one audio element, real recordings only ---------- */
var AU = new Audio(); AU.preload = 'auto';
var auBtn = null, auDone = null, auWatch = null;
function setOn(on) { D.querySelectorAll('.b.play').forEach(function (b) { b.classList.toggle('on', on && b === auBtn); }); }
function stopClip() { try { AU.pause(); } catch (e) {} AU.onended = null; auDone = null; setOn(false); if (auWatch) { clearInterval(auWatch); auWatch = null; } }
function playClip(id, rate, btn, done) {
  stopClip(); auBtn = btn || null; auDone = done || null;
  var src = 'audio/' + id + '.mp3';
  if (AU.getAttribute('src') !== src) AU.src = src; else { try { AU.currentTime = 0; } catch (e) {} }
  rate = rate || 1;
  try { AU.defaultPlaybackRate = rate; AU.playbackRate = rate; AU.preservesPitch = true; AU.webkitPreservesPitch = true; } catch (e) {}
  AU.onended = function () { setOn(false); var d = auDone; auDone = null; if (d) d(); };
  setOn(true);
  var p; try { p = AU.play(); } catch (e) { p = null; }
  if (p && p.catch) p.catch(function () { setOn(false); var n = $('.nudge'); if (n) n.hidden = false; var d = auDone; auDone = null; if (d) d(); });
  AU.onerror = function () { var d = auDone; auDone = null; if (d) d(); };
  AU.addEventListener('playing', function f() { AU.removeEventListener('playing', f); try { AU.playbackRate = rate; } catch (e) {} });
}
/* Play / Slower / No sound? buttons for one clip */
function audioBar(id, onNoSound) {
  var bar = el('div', 'aud');
  var p = el('button', 'b play', SV.play + '<span>Play</span>' + EQ); p.type = 'button';
  var s = el('button', 'b s play', SV.slow + '<span>Slower</span>' + EQ); s.type = 'button';
  p.onclick = function () { playClip(id, 1, p); };
  s.onclick = function () { playClip(id, 0.75, s); };
  bar.appendChild(p); bar.appendChild(s);
  if (onNoSound) { var n = el('button', 'b s', 'No sound? Show words'); n.type = 'button'; n.onclick = function () { n.disabled = true; onNoSound(); }; bar.appendChild(n); }
  var nd = el('span', 'nudge', 'Tap Play to hear it.'); nd.hidden = true; bar.appendChild(nd);
  bar._play = function (done) { playClip(id, 1, p, done); };
  return bar;
}

/* ---------- on-device recording (MediaRecorder); nothing is uploaded ---------- */
function recorder() {
  var box = el('div', 'row'), st = el('div', 'recst', '');
  var rb = el('button', 'b s', SV.mic + '<span>Record me</span>'); rb.type = 'button';
  var pb = el('button', 'b s', SV.play + '<span>Play me back</span>'); pb.type = 'button'; pb.hidden = true;
  var mr = null, chunks = [], url = null, stream = null, me = null, blob = null, fn = '';
  var db = el('button', 'b s', SV.dl + '<span>Download</span>'); db.type = 'button'; db.hidden = true;
  var dn = el('p', 'recst dlnote', ''); dn.hidden = true;
  function stopAll() { try { if (mr && mr.state !== 'inactive') mr.stop(); } catch (e) {} }
  rb.onclick = function () {
    if (mr && mr.state === 'recording') { stopAll(); return; }
    /* Chi parla?: if the student records, keep the card until they tap Next */
    if (CUR && R && R.items[R.i] && R.items[R.i].t === 'who' && !CUR.moved && !$('.acts button', CUR.k.parentNode)) { clearTimers(); nextBtn(CUR.k, 'Next'); }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !W.MediaRecorder) { st.textContent = 'This device cannot record here. Say it out loud to yourself instead.'; return; }
    stopClip();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (sm) {
      stream = sm; chunks = [];
      try { mr = new MediaRecorder(sm); } catch (e) { st.textContent = 'This device cannot record here. Say it out loud to yourself instead.'; return; }
      mr.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
      mr.onstop = function () {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        try { if (url) URL.revokeObjectURL(url); var mt = (mr && mr.mimeType) || (chunks[0] && chunks[0].type) || 'audio/webm';
        blob = new Blob(chunks, { type: mt });
        url = URL.createObjectURL(blob); pb.hidden = false; db.hidden = false; dn.hidden = true;
        var aN = R ? R.n : 0, cN = R ? R.i + 1 : 1; fn = 'la-strada-a' + aN + '-card' + cN + '.' + extOf(mt);
        keepRec(fn, blob);
        st.textContent = 'Saved on this device only. Tap Play me back, or Download to keep the file.'; } catch (e) { st.textContent = 'Recording stopped.'; }
        rb.innerHTML = SV.mic + '<span>Record again</span>';
      };
      mr.start(); rb.innerHTML = SV.stop + '<span>Stop</span>'; st.textContent = 'Recording... say it now.';
      setTimeout(function () { if (mr && mr.state === 'recording') stopAll(); }, 30000);
    }).catch(function () { st.textContent = 'The microphone is off. That is OK: say it out loud to yourself.'; });
  };
  db.onclick = function () { if (!blob) return; tone('tap'); saveFile(blob, fn, dn); };
  pb.onclick = function () { if (!url) return; stopClip(); try { if (me) me.pause(); me = new Audio(url); me.play().catch(function () {}); } catch (e) {} };
  box.appendChild(rb); box.appendChild(pb); box.appendChild(db);
  var wrap = el('div'); wrap.appendChild(box); wrap.appendChild(st); wrap.appendChild(dn);
  wrap._busy = function () { return !!(mr && mr.state === 'recording') || !!url; };
  wrap._stop = stopAll;
  return wrap;
}

/* ---------- answers ---------- */
function norm(s) {
  return String(s || '').normalize('NFC').toLowerCase().replace(/[\u2018\u2019\u02bc\u0060\u00b4]/g, "'")
    .replace(/[.,!?;:"\u00ab\u00bb()]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^-+/, '');
}
function bare(s) { return norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
/* 'ok' | 'accent' (right, but an accent is missing or turned) | 'no' */
function check(typed, answers) {
  var t = norm(typed), b = bare(typed), i;
  if (!t) return { r: 'empty' };
  for (i = 0; i < answers.length; i++) if (t === norm(answers[i])) return { r: 'ok', a: answers[i] };
  for (i = 0; i < answers.length; i++) if (b === bare(answers[i])) return { r: 'accent', a: answers[i] };
  return { r: 'no' };
}

/* ---------- gloss: tap a word or a picture to see English ---------- */
function glossLine(text, en, hl) {
  return text.split(/(\s+)/).map(function (tok) {
    if (/^\s+$/.test(tok) || !tok) return tok;
    var core = tok.replace(/^[^\wÀ-ÿ']+|[^\wÀ-ÿ']+$/g, ''), k = core.toLowerCase();
    var mean = GLOSS[k] || GLOSS[k.replace(/^l'/, '')] || '';
    var cls = 'w' + (hl && hl.indexOf(k) !== -1 ? ' hl' : '');
    return '<button type="button" class="' + cls + '" data-it="' + esc(core) + '" data-en="' + esc(mean || en || '') + '" data-line="' + (mean ? '' : '1') + '">' + esc(tok) + '</button>';
  }).join('');
}
D.addEventListener('click', function (e) {
  var w = e.target.closest && e.target.closest('.w');
  if (!w) return;
  var g = w.closest('.work') ? $('.gloss', w.closest('.work')) : $('.gloss');
  if (!g) return;
  g.textContent = w.getAttribute('data-line') === '1' ? 'In English: ' + w.getAttribute('data-en') : w.getAttribute('data-it') + ' = ' + w.getAttribute('data-en');
});
function picture(scene, extra) {
  var f = el('figure', 'pic');
  var b = el('button', '', '<img src="img/' + scene + '.webp" alt="' + esc(SCENES[scene]) + '" width="1024" height="576">'); b.type = 'button';
  b.setAttribute('aria-label', 'Picture. Tap for English.');
  var c = el('figcaption', '', ''); var n = el('div', 'tapn', 'Tap the picture for English.');
  b.onclick = function () { c.textContent = SCENES[scene] + (extra ? ' ' + extra : ''); n.hidden = true; };
  f.appendChild(b); f.appendChild(n); f.appendChild(c);
  return f;
}

/* ---------- drawn people for io, tu, lui / lei, noi, voi, loro ---------- */
function person(x, y, s, on, girl) {
  var c = on ? '#1A5CDF' : '#B8B1A5', h = on ? '#0E2A5B' : '#8E877B';
  var hair = girl ? '<path d="M' + (x - 9 * s) + ' ' + (y - 22 * s) + 'q' + (9 * s) + ' ' + (-14 * s) + ' ' + (18 * s) + ' 0v' + (12 * s) + 'h' + (-3 * s) + 'v' + (-7 * s) + 'h' + (-12 * s) + 'v' + (7 * s) + 'h' + (-3 * s) + 'z" fill="' + h + '"/>' : '';
  return '<circle cx="' + x + '" cy="' + (y - 20 * s) + '" r="' + (8 * s) + '" fill="' + c + '"/>' + hair +
    '<path d="M' + (x - 12 * s) + ' ' + (y + 14 * s) + 'v' + (-12 * s) + 'a' + (12 * s) + ' ' + (12 * s) + ' 0 0 1 ' + (24 * s) + ' 0v' + (12 * s) + 'z" fill="' + c + '"/>';
}
function bubble(x, y) { return '<path d="M' + x + ' ' + y + 'h22a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-12l-6 5v-5h-4a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5z" fill="#fff" stroke="#0E2A5B" stroke-width="2"/><circle cx="' + (x + 5) + '" cy="' + (y + 8.5) + '" r="1.6" fill="#0E2A5B"/><circle cx="' + (x + 11) + '" cy="' + (y + 8.5) + '" r="1.6" fill="#0E2A5B"/><circle cx="' + (x + 17) + '" cy="' + (y + 8.5) + '" r="1.6" fill="#0E2A5B"/>'; }
function arrow(x1, x2, y) { return '<path d="M' + x1 + ' ' + y + 'H' + (x2 - 6) + '" stroke="#0E2A5B" stroke-width="2.5" stroke-linecap="round"/><path d="M' + (x2 - 8) + ' ' + (y - 5) + 'l7 5-7 5" fill="none" stroke="#0E2A5B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
function figure(k) {
  var g = '';
  if (k === 'io') g = person(60, 58, 1.2, true) + bubble(74, 6);
  else if (k === 'tu') g = person(28, 60, 1, false) + bubble(36, 8) + arrow(46, 74, 56) + person(92, 60, 1.1, true);
  else if (k === 'luilei') g = person(20, 62, 0.9, false) + bubble(26, 12) + person(68, 60, 1, true) + '<path d="M85 70l8-26" stroke="#0E2A5B" stroke-width="2.5" stroke-linecap="round"/>' + person(104, 60, 1, true, true);
  else if (k === 'noi') g = person(46, 60, 1.05, true) + bubble(54, 6) + person(82, 60, 1.05, true, true);
  else if (k === 'voi') g = person(20, 62, 0.9, false) + bubble(26, 12) + arrow(36, 58, 58) + person(74, 60, 0.95, true, true) + person(102, 60, 0.95, true);
  else if (k === 'loro') g = person(18, 62, 0.9, false) + bubble(24, 12) + person(68, 64, 0.7, true) + person(88, 64, 0.7, true, true) + person(108, 64, 0.7, true);
  return '<svg viewBox="0 0 124 80" role="img" aria-label="' + esc((SUBJ[k].it || k) + ' = ' + SUBJ[k].en) + '">' + g + '</svg>';
}

/* ---------- page frame ---------- */
var APP = $('#app');
function topBar(title) {
  var t = el('header', 'top'); var i = el('div', 'in');
  i.appendChild(el('div', 'ttl', esc(title)));
  function tb(svg, label, fn, pressed) { var b = el('button', 'tb', svg + '<span class="lb">' + label + '</span>'); b.type = 'button'; b.setAttribute('aria-label', label); if (pressed != null) b.setAttribute('aria-pressed', pressed ? 'true' : 'false'); b.onclick = fn; i.appendChild(b); return b; }
  tb(SV.home, 'Home', function () { go(null); });
  tb(SV.table, 'La Tabella', tabella);
  var sb = tb(S.mute ? SV.mute : SV.snd, S.mute ? 'Sounds off' : 'Sounds on', function () { S.mute = !S.mute; save(); sb.innerHTML = (S.mute ? SV.mute : SV.snd) + '<span class="lb">' + (S.mute ? 'Sounds off' : 'Sounds on') + '</span>'; sb.setAttribute('aria-label', S.mute ? 'Sounds off' : 'Sounds on'); });
  sb.setAttribute('data-nosnd', '');
  var bb = tb(SV.big, 'Big text', function () { S.big = !S.big; save(); D.documentElement.classList.toggle('big', !!S.big); bb.setAttribute('aria-pressed', S.big ? 'true' : 'false'); }, !!S.big);
  t.appendChild(i); return t;
}
function screen(title) { stopClip(); clearTimers(); APP.innerHTML = ''; APP.appendChild(topBar(title)); var w = el('main', 'wrap'); APP.appendChild(w); W.scrollTo(0, 0); return w; }
var TIMERS = [];
function later(fn, ms) { TIMERS.push(setTimeout(fn, ms)); }
function clearTimers() { TIMERS.forEach(clearTimeout); TIMERS = []; }

function tabella() {
  var m = el('div', 'mod'); m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'La Tabella');
  var rows = [['io', 'ò', 'I'], ['tu', 'ai', 'you'], ['lui / lei', 'à', 'he / she'], ['noi', 'emo', 'we'], ['voi', 'ete', 'you all'], ['loro', 'anno', 'they']];
  var h = '<p class="kick">La Tabella</p><h2 class="ask">The futuro: one set of endings for every verb</h2><div class="tabwrap"><table class="tab"><thead><tr><th>who</th><th>ending</th><th>parlare</th><th>partire</th><th>fare</th></tr></thead><tbody>';
  rows.forEach(function (r) { h += '<tr><td><b>' + r[0] + '</b> <span class="small">' + r[2] + '</span></td><td><b>-' + r[1] + '</b></td><td>parler<b>' + r[1] + '</b></td><td>partir<b>' + r[1] + '</b></td><td>far<b>' + r[1] + '</b></td></tr>'; });
  h += '</tbody></table></div><ul class="rules"><li>-are verbs change a to e: parlare → <b>parler</b>ò (not parlarò).</li><li>-ire and -ere verbs keep their letter: partire → <b>partir</b>ò.</li><li>fare is short: <b>far</b>ò, <b>far</b>ai, <b>far</b>à...</li><li>The accent shows the strong beat: parler<b>ò</b>, parler<b>à</b>.</li><li>loro has two n: parler<b>anno</b>.</li></ul><div class="acts"><button type="button" class="b">Close</button></div>';
  var c = el('div', 'card', h); m.appendChild(c);
  function close() { m.remove(); D.removeEventListener('keydown', kd); }
  function kd(e) { if (e.key === 'Escape') close(); }
  $('button.b', c).onclick = close; m.onclick = function (e) { if (e.target === m) close(); };
  D.addEventListener('keydown', kd); D.body.appendChild(m); $('button.b', c).focus();
}

/* ---------- routing: ?a=1 ... ?a=8 opens one activity on its own ---------- */
function go(n, extra) {
  try { history.replaceState(null, '', n ? '?a=' + n : (extra === 'video' ? '?v=1' : extra === 'done' ? '?done=1' : '?home=1')); } catch (e) {}
  if (n) actIntro(n); else if (extra === 'video') videoclip(); else if (extra === 'done') doneScreen(); else hub();
}

/* ---------- 0 · directions ---------- */
function directions() {
  var w = screen('La Strada del Futuro');
  var h = el('section', 'hero');
  h.appendChild(picture('s01'));
  var t = el('div', '', '<p class="kick">Italiano 3 · Unità 3 · Il futuro</p><h1>La Strada del Futuro</h1><p class="lede">A song about the futuro: what will happen. Eight short activities, about 5 to 8 minutes each.</p>' +
    '<ol class="steps"><li><b>Listen first.</b> Every card plays a line of the song. Tap Play as often as you like, or Slower.</li><li><b>Then pick, build and type</b> the futuro forms. Stuck? Tap Hint. The endings chart is always in La Tabella.</li><li><b>Finish an activity to develop a photo</b> in Il rullino, your film roll. Develop all 12 and your music video opens.</li></ol>' +
    '<p class="small">Tap any picture or any Italian word to see the English. No sound? Every listening card has a Show words button. Your progress stays on this device.</p>');
  var r = el('div', 'acts'); var b = el('button', 'b', "Let's go"); b.type = 'button'; b.onclick = function () { go(null, 'hub'); }; r.appendChild(b);
  var tb = el('button', 'b s', SV.table + '<span>La Tabella</span>'); tb.type = 'button'; tb.onclick = tabella; r.appendChild(tb);
  t.appendChild(r); h.appendChild(t); w.appendChild(h);
  try { b.focus({ preventScroll: true }); } catch (e) {}
}

/* ---------- hub: the activities + Il rullino ---------- */
function badge(n) {
  var l = level(n);
  return '<span class="mb l' + l + '">' + (l === 3 ? SV.star : '') + (l ? LV[l].it : 'New') + '</span>';
}
function nextUp() { for (var n = 1; n <= 8; n++) if (!S.done[n]) return n; return 0; }
function hub() {
  var w = screen('La Strada del Futuro');
  w.appendChild(el('div', '', '<h1 class="sec" style="margin-top:18px">La Strada del Futuro</h1><p class="lede">Italiano 3 · Unità 3 · Il futuro. Play in order, or open any activity. Play one again to move it up: Fatto, Forte, Imbattibile.</p>'));
  var g = el('div', 'acts-grid'), nx = nextUp();
  for (var n = 1; n <= 8; n++) (function (n) {
    var a = ACTS[n], b = el('button', 'ac l' + level(n) + (n === nx ? ' next' : ''));
    b.type = 'button';
    b.innerHTML = '<img src="img/' + a.scene + '-t.webp" alt="" width="320" height="180"><span class="bd"><span class="n">Activity ' + n + (n === nx ? ' · next up' : '') + '</span><h3>' + esc(a.it) + '</h3><span class="sub">' + esc(a.en) + '</span>' + badge(n) + '</span>';
    b.setAttribute('aria-label', 'Activity ' + n + ': ' + a.it + ', ' + a.en + '. ' + (level(n) ? LV[level(n)].en : 'Not played yet.'));
    b.onclick = function () { go(n); };
    g.appendChild(b);
  })(n);
  w.appendChild(g);
  w.appendChild(el('h2', 'sec', 'Il rullino'));
  w.appendChild(el('p', 'lede', 'Your film roll. Each finished activity develops its photos from the song.'));
  w.appendChild(roll());
  var all = Object.keys(SCENES).every(function (k) { return S.ph[k]; });
  var v = el('div', 'acts');
  var vb = el('button', 'b' + (all ? '' : ' s'), SV.play + '<span>' + (all ? 'Il tuo videoclip: your music video' : 'Il tuo videoclip opens when all 12 photos are developed') + '</span>');
  vb.type = 'button'; vb.disabled = !all; vb.onclick = function () { go(null, 'video'); };
  v.appendChild(vb);
  var fb2 = el('button', 'b' + (allDone() ? '' : ' s'), allDone() ? 'Ho finito! · My completion card' : 'Ho finito! · ' + (function () { var k = 0; for (var n = 1; n <= 8; n++) if (S.done[n]) k++; return k + ' of 8 finished'; })());
  fb2.type = 'button'; fb2.onclick = function () { go(null, 'done'); }; v.appendChild(fb2);
  var dbtn = el('button', 'b s', 'Directions'); dbtn.type = 'button'; dbtn.onclick = directions; v.appendChild(dbtn);
  w.appendChild(v);
}
function whoDevelops(sc) { for (var n = 1; n <= 8; n++) if (ACTS[n].photos.indexOf(sc) !== -1) return n; return 0; }
function frame(sc, dev) {
  var f = el('button', 'fr ' + (dev ? 'dev' : 'wait')); f.type = 'button';
  f.innerHTML = '<span class="ph"><img src="img/' + sc + '-t.webp" alt="' + esc(dev ? SCENES[sc] : 'Not developed yet') + '" width="320" height="180"></span><small>' + (dev ? 'Developed' : 'Activity ' + whoDevelops(sc)) + '</small>';
  f.onclick = function () { var n = whoDevelops(sc); if (dev) { var s = $('small', f); s.textContent = SCENES[sc]; } else go(n); };
  return f;
}
function roll() {
  var r = el('div', 'roll'); var g = el('div', 'frames');
  Object.keys(SCENES).forEach(function (sc) { g.appendChild(frame(sc, !!S.ph[sc])); });
  r.appendChild(g); return r;
}

/* ---------- activity intro (its own directions card) ---------- */
function actIntro(n) {
  var a = ACTS[n], w = screen(n + ' · ' + a.it);
  var c = el('section', 'card'), cols = el('div', 'cols');
  cols.appendChild(picture(a.scene));
  var r = el('div', 'work');
  r.innerHTML = '<p class="kick">Activity ' + n + ' of 8 · ' + esc(a.en) + '</p><h1 class="ask" style="font-size:2rem">' + esc(a.it) + '</h1><p class="small" style="margin:0 0 4px">What to do</p><ol class="steps">' + a.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
    '<p class="small">Stuck? Tap Hint on any card. La Tabella has every ending.' + (level(n) ? ' You are at ' + LV[level(n)].it + ' here. Play again to move up.' : '') + '</p>';
  var acts = el('div', 'acts'); var b = el('button', 'b', 'Start'); b.type = 'button';
  b.onclick = function () { try { AU.src = 'audio/L02.mp3'; AU.load(); } catch (e) {} run(n); };
  acts.appendChild(b);
  if (n === 1) { var sg = el('button', 'b s', SV.play + '<span>Hear the whole song first</span>'); sg.type = 'button'; sg.onclick = function () { songOnly(); }; acts.appendChild(sg); }
  r.appendChild(acts); r.appendChild(el('div', 'gloss'));
  cols.appendChild(r); c.appendChild(cols); w.appendChild(c);
  try { b.focus({ preventScroll: true }); } catch (e) {}
}

/* ---------- the run: shuffled cards, missed cards come back once ---------- */
var R = null;
function run(n) {
  var items = BUILD[n]();
  R = { n: n, items: items, i: 0, back: {}, mine: [] };
  showItem();
}
function showItem() {
  if (R.i >= R.items.length) { finish(); return; }
  var it = R.items[R.i], a = ACTS[R.n];
  var w = screen(R.n + ' · ' + a.it);
  var c = el('section', 'card'), cols = el('div', 'cols');
  cols.appendChild(picture(it.scene, it.picEn));
  var k = el('div', 'work');
  k.appendChild(el('p', 'count', 'Card ' + (R.i + 1) + ' of ' + R.items.length + ' · ' + esc(a.it)));
  cols.appendChild(k); c.appendChild(cols); w.appendChild(c);
  CUR = { k: k, moved: false };
  RENDER[it.t](it, k);
}
var CUR = null;
function nextItem(ms) { var c = CUR; later(function () { if (c && c.moved) return; if (c) c.moved = true; R.i++; showItem(); }, ms == null ? 1050 : ms); }
/* play the correct line back (echo), then go on right after it ends; if audio cannot play, go on after 1.2 s */
function echoThenNext(bar, holdIf) {
  var c = CUR, fin = false, started = false;
  var t0 = Date.now();
  function go(failed) { if (fin || c !== CUR) return; fin = true; if (holdIf && holdIf()) { nextBtn(c.k, 'Next'); return; } nextItem(failed ? Math.max(300, 1200 - (Date.now() - t0)) : 300); }
  later(function () {
    if (c !== CUR) return;
    bar._play(function () { go(!started && AU.paused); });
    var onp = function () { started = true; AU.removeEventListener('playing', onp); };
    AU.addEventListener('playing', onp);
    later(function () { if (!started) go(); }, 1200);
    later(function () { go(); }, 20000);
  }, 450);
}
function again(it) { var id = it.id; if (!R.back[id]) { R.back[id] = 1; var c = Object.assign({}, it, { again: true }); R.items.push(c); } }
var OKW = ['Perfetto!', 'Sì!', 'Esatto!', 'Fantastico!', 'Ottimo!'];
function okFb(fb, msg) { tone('ok'); fb.className = 'fb ok'; fb.innerHTML = '<b>' + pick(OKW) + '</b> ' + (msg || ''); }
function alFb(fb, msg) { tone('soft'); fb.className = 'fb al'; fb.innerHTML = '<b>Quasi!</b> ' + msg; }
function ntFb(fb, msg) { fb.className = 'fb nt'; fb.innerHTML = msg; }
function nextBtn(k, label) { var a = $('.acts', k) || k.appendChild(el('div', 'acts')); a.innerHTML = ''; var b = el('button', 'b', label || 'Next'); b.type = 'button'; b.onclick = function () { if (CUR && CUR.moved) return; if (CUR) CUR.moved = true; clearTimers(); stopClip(); R.i++; showItem(); }; a.appendChild(b); b.focus(); return b; }
function hintBtn(acts, fn) { var h = el('button', 'b s', SV.hint + '<span>Hint</span>'); h.type = 'button'; h.onclick = fn; acts.appendChild(h); return h; }
function endOf(word) { if (/anno$/.test(word)) return 'anno'; if (/emo$/.test(word)) return 'emo'; if (/ete$/.test(word)) return 'ete'; if (/ai$/.test(word)) return 'ai'; if (/ò$/.test(word)) return 'ò'; if (/à$/.test(word)) return 'à'; return ''; }
function boldEnd(word) { var e = endOf(word); return e ? esc(word.slice(0, -e.length)) + '<b>' + esc(e) + '</b>' : esc(word); }

/* ---------- typing box with accent keys ---------- */
function typer(pre, post, onEnter, short) {
  var box = el('div');
  var row = el('div', 'ty');
  if (pre) row.appendChild(el('span', 'pre', esc(pre)));
  var inp = el('input', 'inp' + (short ? ' short' : ''));
  inp.type = 'text'; inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off'); inp.setAttribute('spellcheck', 'false'); inp.setAttribute('aria-label', 'Type your answer');
  inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); onEnter(); } };
  row.appendChild(inp);
  if (post) row.appendChild(el('span', 'pre', esc(post)));
  box.appendChild(row);
  var acc = el('div', 'acc'); acc.setAttribute('aria-label', 'Accent letters');
  ['à', 'è', 'é', 'ì', 'ò', 'ù'].forEach(function (ch) {
    var b = el('button', '', ch); b.type = 'button'; b.setAttribute('aria-label', 'Type ' + ch);
    b.onmousedown = function (e) { e.preventDefault(); };
    b.onclick = function () { var s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, e2 = inp.selectionEnd == null ? s : inp.selectionEnd; inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e2); inp.focus(); try { inp.setSelectionRange(s + 1, s + 1); } catch (x) {} };
    acc.appendChild(b);
  });
  box.appendChild(acc);
  box._inp = inp;
  return box;
}
/* a typed card: check, accent reminder, kind model, retry once, then the card comes back later */
function typedCheck(it, k, inp, answers, modelHtml, why, onRight) {
  var fb = $('.fb', k), res = check(inp.value, answers);
  if (res.r === 'empty') { ntFb(fb, 'Type your answer first. Stuck? Tap Hint.'); inp.focus(); return; }
  if (res.r === 'ok' || res.r === 'accent') {
    inp.disabled = true;
    okFb(fb, (res.r === 'accent' ? 'Add the accent: <b>' + esc(res.a) + '</b>. ' : '') + (modelHtml || ''));
    $('.acts', k).innerHTML = '';
    if (onRight) onRight(); else nextItem(res.r === 'accent' ? 1200 : 1050);
    return;
  }
  it._tries = (it._tries || 0) + 1;
  if (it._tries === 1) { alFb(fb, why + ' Try once more.'); inp.select(); return; }
  inp.disabled = true;
  alFb(fb, 'It is <b>' + esc(answers[0]) + '</b>. ' + why + ' This card comes back later.');
  again(it); nextBtn(k);
}

/* ---------- card types ---------- */
var RENDER = {};

/* Activity 1 · tap the six endings in the order of the chorus */
RENDER.order = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Listen to the chorus. Tap the six endings in the order you hear them.'));
  var bar = audioBar(it.clip, function () { slots.insertAdjacentHTML('beforebegin', '<p class="it" style="font-size:1.2rem">' + glossLine(LINES[it.clip][0], LINES[it.clip][1]) + '</p>'); });
  k.appendChild(bar);
  var slots = el('div', 'slots'); ENDS.forEach(function () { slots.appendChild(el('div', 'slot', '')); }); k.appendChild(slots);
  var opts = el('div', 'opts'), got = 0, fb = el('div', 'fb'), hb = el('div', 'hintbox');
  shuffleOpts(ENDS, function (e) { return e === ENDS[0]; }, it.id).forEach(function (e) {
    var b = el('button', 'opt', '-' + esc(e)); b.type = 'button';
    b.onclick = function () {
      if (b.disabled) return;
      if (e === ENDS[got]) {
        b.classList.add('ok'); b.disabled = true; var s = slots.children[got]; s.textContent = '-' + e; s.classList.add('f'); got++; fb.className = 'fb'; fb.innerHTML = ''; hb.innerHTML = '';
        opts.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('pick'); });
        if (got === 6) { okFb(fb, '-ò, -ai, -à, -emo, -ete, -anno: io, tu, lui / lei, noi, voi, loro.'); $('.acts', k).innerHTML = ''; nextItem(1200); }
      } else { alFb(fb, 'Next comes <b>-' + ENDS[got] + '</b>, for ' + END_WHO[ENDS[got]] + '. The song goes io, tu, lui / lei, noi, voi, loro.'); }
    };
    opts.appendChild(b);
  });
  k.appendChild(opts); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  hintBtn(acts, function () { hb.textContent = 'The order follows the people: io, tu, lui / lei, noi, voi, loro. Next: -' + ENDS[got] + ' (' + END_WHO[ENDS[got]] + ').'; opts.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('pick', o.textContent === '-' + ENDS[got]); }); });
  k.appendChild(el('div', 'gloss'));
  later(function () { bar._play(); }, 450);
};

/* Activity 1 · catch the ending; then the words appear and you sing it */
RENDER.catchEnd = function (it, k) {
  var L = LINES[it.clip];
  k.appendChild(el('h2', 'ask', 'Which ending do you hear on the verb?'));
  var line = el('p', 'it', ''); line.hidden = true;
  var bar = audioBar(it.clip, function () { line.hidden = false; line.innerHTML = esc(L[0].replace(it.verb, it.verb.slice(0, -it.end.length) + '__')); });
  k.appendChild(bar); k.appendChild(line);
  var opts = el('div', 'opts'), fb = el('div', 'fb'), hb = el('div', 'hintbox'), done = false;
  shuffleOpts(ENDS, function (e) { return e === it.end; }, it.id).forEach(function (e) {
    var b = el('button', 'opt', '-' + esc(e)); b.type = 'button'; b._e = e;
    b.onclick = function () {
      if (done || b.classList.contains('dim')) return;
      if (e === it.end) {
        done = true; b.classList.add('ok');
        line.hidden = false; line.innerHTML = glossLine(L[0], L[1], [it.verb]);
        okFb(fb, boldEnd(it.verb) + ': -' + esc(it.end) + ' is for ' + END_WHO[it.end] + '. Now sing it with the song.');
        $('.acts', k).innerHTML = '';
        echoThenNext(bar);
      } else {
        b.classList.add('dim'); it._miss = 1;
        alFb(fb, 'Listen to the very end of the verb. -' + esc(e) + ' is for ' + END_WHO[e] + '. Play it again.');
      }
    };
    opts.appendChild(b);
  });
  k.appendChild(opts); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  hintBtn(acts, function () { hb.textContent = 'Listen for the person in the line: ' + END_WHO[it.end] + '. Each person has one ending.'; var wr = Array.prototype.filter.call(opts.children, function (o) { return o._e !== it.end && !o.classList.contains('dim'); }); if (wr.length > 2) { wr[0].classList.add('dim'); wr[1].classList.add('dim'); } });
  k.appendChild(el('div', 'gloss'));
  later(function () { bar._play(); }, 450);
};

/* Activity 2 · who is it? then repeat it out loud */
RENDER.who = function (it, k) {
  var L = LINES[it.clip];
  k.appendChild(el('h2', 'ask', 'Who is the verb about? Tap the person.'));
  var line = el('p', 'it', ''); line.hidden = true;
  var bar = audioBar(it.clip, function () { line.hidden = false; line.textContent = it.ns; });
  k.appendChild(bar); k.appendChild(line);
  var keys = ['io', 'tu', 'luilei', 'noi', 'voi', 'loro'];
  var opts = el('div', 'opts'), fb = el('div', 'fb'), hb = el('div', 'hintbox'), done = false;
  opts.style.gridTemplateColumns = 'repeat(auto-fit,minmax(130px,1fr))';
  shuffleOpts(keys, function (x) { return x === it.who; }, it.id).forEach(function (x) {
    var b = el('button', 'opt fig', figure(x) + '<span>' + esc(SUBJ[x].it || x) + '</span>'); b.type = 'button'; b._x = x;
    b.setAttribute('aria-label', (SUBJ[x].it || x) + ', ' + SUBJ[x].en);
    b.onclick = function () {
      if (done || b.classList.contains('dim')) return;
      var g = $('.gloss', k); if (g) g.textContent = (SUBJ[x].it || x) + ' = ' + SUBJ[x].en;
      if (x === it.who) {
        done = true; b.classList.add('ok');
        line.hidden = false; line.innerHTML = glossLine(L[0], L[1], [it.verb]);
        okFb(fb, boldEnd(it.verb) + ' ends in -' + esc(SUBJ[it.who].end) + ': that is ' + esc(SUBJ[it.who].it || it.who) + '.');
        var ec = el('div', 'echo'); ec.appendChild(el('p', '', 'Now repeat it out loud with the song.'));
        var rec = recorder(); ec.appendChild(rec); k.insertBefore(ec, $('.acts', k));
        $('.acts', k).innerHTML = '';
        echoThenNext(bar, function () { return rec._busy(); });
      } else {
        b.classList.add('dim');
        alFb(fb, (SUBJ[x].it || x) + ' would end in -' + esc(SUBJ[x].end) + '. Listen to the end of the verb again.');
      }
    };
    opts.appendChild(b);
  });
  k.appendChild(opts); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  hintBtn(acts, function () { hb.innerHTML = 'The verb ends in <b>-' + esc(SUBJ[it.who].end) + '</b>. Check La Tabella: which person has that ending?'; var wr = Array.prototype.filter.call(opts.children, function (o) { return o._x !== it.who && !o.classList.contains('dim'); }); wr.slice(0, 2).forEach(function (o) { o.classList.add('dim'); }); });
  k.appendChild(el('div', 'gloss'));
  later(function () { bar._play(); }, 450);
};

/* Activity 3 · tap the line you heard, then type the verb */
RENDER.line = function (it, k) {
  var L = LINES[it.clip];
  k.appendChild(el('h2', 'ask', 'Tap the line you heard.'));
  var ens = el('p', 'en', ''); ens.hidden = true;
  var bar = audioBar(it.clip, function () { ens.hidden = false; ens.textContent = 'In English: ' + L[1]; });
  k.appendChild(bar); k.appendChild(ens);
  var all = [it.right].concat(it.alts), opts = el('div', 'opts lines'), fb = el('div', 'fb'), hb = el('div', 'hintbox'), step = 1;
  shuffleOpts(all, function (x) { return x === it.right; }, it.id).forEach(function (x) {
    var b = el('button', 'opt', esc(x)); b.type = 'button'; b._x = x;
    b.onclick = function () {
      if (step !== 1 || b.classList.contains('dim')) return;
      if (x === it.right) { step = 2; b.classList.add('ok'); okFb(fb, 'You heard: ' + esc(it.right) + '.'); later(function () { typeStep(); }, 900); }
      else { b.classList.add('dim'); alFb(fb, 'Listen for the verb: is it parlare, partire or fare? And who is it?'); }
    };
    opts.appendChild(b);
  });
  k.appendChild(opts); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var hint = hintBtn(acts, function () {
    if (step === 1) { hb.innerHTML = 'The verb is <b>' + esc(it.verb.slice(0, 3)) + '...</b> Listen to its ending.'; var wr = Array.prototype.filter.call(opts.children, function (o) { return o._x !== it.right && !o.classList.contains('dim'); }); if (wr.length) wr[0].classList.add('dim'); }
    else { hb.innerHTML = 'It starts with <b>' + esc(it.verb.slice(0, it.verb.length - endOf(it.verb).length)) + '</b>... and ends like ' + END_WHO[endOf(it.verb)] + ': -' + esc(endOf(it.verb)) + '.'; }
  });
  k.appendChild(el('div', 'gloss'));
  function typeStep() {
    fb.className = 'fb'; fb.innerHTML = ''; hb.innerHTML = '';
    opts.remove();
    k.querySelector('.ask').textContent = 'Now type the verb you heard.';
    var shown = el('p', 'it', esc(it.right.replace(it.verb, '_____'))); k.insertBefore(shown, hb);
    var ty = typer('', '', function () { chk(); }); k.insertBefore(ty, hb);
    var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.insertBefore(cb, hint);
    ty._inp.focus();
    function chk() { typedCheck(it, k, ty._inp, [it.verb], 'The line: ' + glossLine(it.right, L[1], [it.verb]), it.verb.slice(-endOf(it.verb).length) ? END_WHO[endOf(it.verb)] + ' → -' + endOf(it.verb) + ': ' + it.verb + '.' : ''); }
  }
  later(function () { bar._play(); }, 450);
};

/* Activity 4 · type the ending */
RENDER.endType = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Type the ending for ' + (SUBJ[it.who].it || it.who) + '.'));
  var top = el('div', 'row');
  var fg = el('button', 'opt fig', figure(it.who) + '<span>' + esc(SUBJ[it.who].it || it.who) + ' + ' + esc(it.verb) + '</span>'); fg.type = 'button'; fg.style.maxWidth = '260px';
  fg.onclick = function () { $('.gloss', k).textContent = (SUBJ[it.who].it || it.who) + ' = ' + SUBJ[it.who].en + ' · ' + it.verb + ' = ' + it.ven; };
  top.appendChild(fg); k.appendChild(top);
  var ty = typer(it.stem, '', function () { chk(); }, true); ty.style.marginTop = '12px'; k.appendChild(ty);
  var hb = el('div', 'hintbox'), fb = el('div', 'fb'); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.appendChild(cb);
  var hc = 0;
  hintBtn(acts, function () { hc++; hb.innerHTML = hc === 1 ? 'Each person has one ending. Look at La Tabella: ' + esc(SUBJ[it.who].it || it.who) + ' → ?' : 'The ending is <b>' + esc(it.end) + '</b>. Type it.'; });
  k.appendChild(el('div', 'gloss'));
  ty._inp.focus();
  function chk() {
    var full = it.stem + it.end;
    typedCheck(it, k, ty._inp, [it.end, full], esc(SUBJ[it.who].it || it.who) + ' ' + boldEnd(full) + ' = ' + esc(SUBJ[it.who].en) + ' will ' + esc(it.ve) + '.', (SUBJ[it.who].it || it.who) + ' → -' + it.end + ': ' + full + '.');
  }
};

/* Activity 5 · fill in the verb in a song line */
RENDER.gap = function (it, k) {
  var L = LINES[it.clip];
  k.appendChild(el('h2', 'ask', 'Listen. Type the missing verb.'));
  var bar = audioBar(it.clip, function () { en.hidden = false; }); k.appendChild(bar);
  var en = el('p', 'en', 'In English: ' + esc(L[1])); en.hidden = true;
  var parts = it.text.split('___');
  var ty = typer(parts[0].trim(), parts[1].trim(), function () { chk(); }); k.appendChild(ty); k.appendChild(en);
  var hb = el('div', 'hintbox'), fb = el('div', 'fb'); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.appendChild(cb);
  var hc = 0, e = endOf(it.ans);
  hintBtn(acts, function () { hc++; hb.innerHTML = hc === 1 ? 'Who is it? ' + esc(parts[0].trim() || parts[1].trim()) + ' → the ending -' + esc(e) + '.' : 'It starts <b>' + esc(it.ans.slice(0, it.ans.length - e.length)) + '</b>...'; });
  k.appendChild(el('div', 'gloss'));
  function chk() { typedCheck(it, k, ty._inp, [it.ans], glossLine(L[0], L[1], [it.ans]), END_WHO[e] + ' → -' + e + ': ' + it.ans + '.', function () { echoThenNext(bar); }); }
  later(function () { bar._play(); ty._inp.focus(); }, 450);
};

/* Activity 5 · from memory: hear the line, type the whole line */
RENDER.mem = function (it, k) {
  var L = LINES[it.clip];
  k.appendChild(el('h2', 'ask', 'From memory: listen, then type the whole line.'));
  var en = el('p', 'en', 'In English: ' + esc(L[1])); en.hidden = true;
  var bar = audioBar(it.clip, function () { en.hidden = false; }); k.appendChild(bar); k.appendChild(en);
  var ty = typer('', '', function () { chk(); }); k.appendChild(ty);
  var hb = el('div', 'hintbox'), fb = el('div', 'fb'); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.appendChild(cb);
  var hc = 0;
  hintBtn(acts, function () { hc++; hb.innerHTML = hc === 1 ? 'It is ' + it.ans.split(' ').length + ' words. The first word is <b>' + esc(it.ans.split(' ')[0].replace(/,/g, '')) + '</b>.' : esc(it.ans.split(' ').map(function (w) { w = w.replace(/,/g, ''); return w.charAt(0) + w.slice(1).replace(/[^\s]/g, '_'); }).join(' ')); });
  k.appendChild(el('div', 'gloss'));
  function chk() { typedCheck(it, k, ty._inp, [it.ans, it.ans.replace(/^(domani|noi) io /i, '$1 ')], glossLine(L[0], L[1]), 'Listen once more and copy the words you hear.'); }
  later(function () { bar._play(); ty._inp.focus(); }, 450);
};

/* Activity 6 · build the sentence from tiles */
RENDER.tiles = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Build it in Italian.'));
  k.appendChild(el('p', 'it', esc(it.en)));
  var ans = el('div', 'ans'), bank = el('div', 'bank'), fb = el('div', 'fb'), hb = el('div', 'hintbox');
  ans.setAttribute('aria-label', 'Your sentence');
  var pool = it.tiles.concat(it.traps);
  shuffleOpts(pool, function (x) { return x === it.tiles[0]; }, it.id).forEach(function (x) {
    var b = el('button', 'tile', esc(x)); b.type = 'button'; b._x = x;
    b.onclick = function () { if (done) return; hb.innerHTML = ''; bank.querySelectorAll('.tile').forEach(function (t) { t.classList.remove('glow'); }); (b.parentNode === bank ? ans : bank).appendChild(b); fb.className = 'fb'; fb.innerHTML = ''; };
    bank.appendChild(b);
  });
  k.appendChild(ans); k.appendChild(bank); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var cb = el('button', 'b', 'Check'); cb.type = 'button'; acts.appendChild(cb);
  var done = false;
  hintBtn(acts, function () {
    var cur = Array.prototype.map.call(ans.children, function (t) { return t._x; });
    for (var i = 0; i < cur.length; i++) if (cur[i] !== it.tiles[i]) { hb.innerHTML = 'Take back <b>' + esc(cur[i]) + '</b>. ' + esc(it.why); return; }
    var nx = it.tiles[cur.length];
    if (!nx) { hb.textContent = 'All there. Tap Check.'; return; }
    hb.innerHTML = 'Next tile: <b>' + esc(nx) + '</b>. ' + esc(it.why);
    bank.querySelectorAll('.tile').forEach(function (t) { t.classList.toggle('glow', t._x === nx); });
  });
  cb.onclick = function () {
    var cur = Array.prototype.map.call(ans.children, function (t) { return t._x; });
    if (!cur.length) { ntFb(fb, 'Tap the tiles to build the sentence. Stuck? Tap Hint.'); return; }
    if (done) return;
    var good = norm(cur.join(' ')) === norm(it.tiles.join(' '));
    if (good) { done = true; okFb(fb, esc(it.tiles.join(' ')) + ' ' + esc(it.why)); acts.innerHTML = ''; nextItem(1200); return; }
    it._tries = (it._tries || 0) + 1;
    if (it._tries === 1) { alFb(fb, esc(it.why) + ' Check the verb and the order, then try again.'); return; }
    done = true; alFb(fb, 'It is: <b>' + esc(it.tiles.join(' ')) + '</b> ' + esc(it.why) + ' This card comes back later.'); again(it); nextBtn(k);
  };
  k.appendChild(el('div', 'gloss'));
};

/* Activity 7 · today → tomorrow */
RENDER.trans = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Oggi → Domani. Type the futuro.'));
  k.appendChild(el('p', 'oggi', '<span class="small">Oggi (today):</span> ' + glossLine(it.oggi, '')));
  var parts = it.text.split('___');
  var ty = typer(parts[0].trim(), parts[1].trim(), function () { chk(); }); k.appendChild(ty);
  var hb = el('div', 'hintbox'), fb = el('div', 'fb'); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.appendChild(cb);
  var hc = 0, e = endOf(it.ans);
  hintBtn(acts, function () { hc++; hb.innerHTML = hc === 1 ? esc(it.why) .replace(it.ans, '...') + ' (' + esc(it.enS) + ')' : 'It starts <b>' + esc(it.ans.slice(0, it.ans.length - e.length)) + '</b>...'; });
  k.appendChild(el('div', 'gloss'));
  ty._inp.focus();
  function chk() { typedCheck(it, k, ty._inp, [it.ans], esc(it.text.replace('___', it.ans)) + ' <span class="small">' + esc(it.enS) + '</span>', it.why); }
};

/* Activity 7 · Boh mixed up one word: tap it, type it right */
RENDER.fix = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Boh mixed up one word. Tap it, then type it the right way.'));
  var bo = el('div', 'boh', '<img src="img/boh.webp" alt="Boh" width="64" height="64"><div class="bub">Io non sbaglio mai... o forse sì?</div>'); k.appendChild(bo);
  var words = el('div', 'words'), fb = el('div', 'fb'), hb = el('div', 'hintbox'), slot = el('div');
  it.words.forEach(function (wd, i) {
    var b = el('button', 'tile', esc(wd)); b.type = 'button'; b._i = i;
    b.onclick = function () {
      if (it._found) return;
      if (i === it.bad) { it._found = true; b.classList.add('sel'); fb.className = 'fb'; fb.innerHTML = ''; hb.innerHTML = ''; typeIt(); }
      else { ntFb(fb, '<b>' + esc(wd) + '</b> is fine. Look at the verb.'); }
    };
    words.appendChild(b);
  });
  k.appendChild(words); k.appendChild(slot); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var hc = 0;
  var hint = hintBtn(acts, function () { hc++; if (!it._found) { words.children[it.bad].classList.add('hint'); hb.textContent = 'This one: ' + it.words[it.bad] + '. ' + it.why.split(':')[0] + '.'; } else hb.innerHTML = hc > 1 ? 'Type <b>' + esc(it.fix) + '</b>.' : esc(it.why.split(':')[0]) + '.'; });
  k.appendChild(el('div', 'gloss'));
  function typeIt() {
    var ty = typer('', '', function () { chk(); }); slot.appendChild(ty);
    var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.insertBefore(cb, hint);
    ty._inp.focus();
    function chk() {
      var fixed = it.words.slice(); fixed[it.bad] = it.fix;
      typedCheck(it, k, ty._inp, [it.fix], esc(fixed.join(' ')) + ' ' + esc(it.why), it.why, function () { $('.bub', bo).textContent = it.boh; nextItem(1200); });
    }
  }
};

/* Activity 8 · write about your own future */
RENDER.write = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Finish the sentence about you.'));
  k.appendChild(el('p', 'en', esc(it.enS)));
  var ty = typer('', '', function () { chk(); }); ty._inp.value = it.frame + ' '; ty._inp.setAttribute('aria-label', 'Your sentence');
  var chips = el('div', 'bank'); chips.style.marginBottom = '12px';
  shuffleOpts(it.chips, function (x) { return x === it.chips[0]; }, it.id).forEach(function (x) {
    var b = el('button', 'tile', esc(x)); b.type = 'button';
    b.onclick = function () { ty._inp.value = it.frame + ' ' + x + '.'; ty._inp.focus(); var g = $('.gloss', k); if (g) g.textContent = x.split(' ').map(function (w) { return GLOSS[w.toLowerCase()] || w; }).join(' '); };
    chips.appendChild(b);
  });
  k.appendChild(el('p', 'small', 'Tap a chip, change it, or write your own.'));
  k.appendChild(chips); k.appendChild(ty);
  var hb = el('div', 'hintbox'), fb = el('div', 'fb'); k.appendChild(hb); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var cb = el('button', 'b', 'Check'); cb.type = 'button'; cb.onclick = chk; acts.appendChild(cb);
  hintBtn(acts, function () { hb.innerHTML = 'Use a futuro verb that ends in <b>-' + esc(it.end) + '</b>, like ' + (it.end === 'ò' ? 'parler<b>ò</b>, partir<b>ò</b>, far<b>ò</b>' : 'parler<b>emo</b>, partir<b>emo</b>, far<b>emo</b>') + '. Or tap a chip.'; });
  k.appendChild(el('div', 'gloss'));
  function chk() {
    var v = ty._inp.value.trim(), fbx = $('.fb', k);
    var rest = norm(v).replace(norm(it.frame), '').trim();
    if (!rest) { ntFb(fbx, 'Add what you will do. Tap a chip or type your own.'); return; }
    var ws = rest.split(' '), want = it.end, hit = null, other = null, noAcc = null;
    ws.forEach(function (w) {
      var e = endOf(w);
      if (/r(ò|ai|à|emo|ete|anno)$/.test(w)) { if (e === want) hit = hit || w; else other = other || w; }
      else if (want === 'ò' && /r[o]$/.test(w) && w.length > 3) noAcc = noAcc || w;
    });
    if (hit) { okFb(fbx, '<b>' + esc(hit) + '</b> is the futuro for ' + END_WHO[want] + '.'); done(v); return; }
    if (noAcc) { okFb(fbx, 'Add the accent: <b>' + esc(noAcc.slice(0, -1) + 'ò') + '</b>.'); done(v.replace(new RegExp(noAcc + '(?![\\wÀ-ÿ])'), noAcc.slice(0, -1) + 'ò')); return; }
    if (other) { alFb(fbx, 'With ' + END_WHO[want] + ' the futuro ends in -' + want + ': ' + esc(other.replace(/(ò|ai|à|emo|ete|anno)$/, want)) + '.'); return; }
    alFb(fbx, 'Use a verb in the futuro, ending in -' + want + ': parler' + want + ', partir' + want + ', far' + want + '. Tap Hint for help.');
  }
  function done(v) { R.mine.push(v); ty._inp.disabled = true; acts.innerHTML = ''; nextItem(1200); }
};

/* Activity 8 · say it: record and play back on this device */
RENDER.speak = function (it, k) {
  k.appendChild(el('h2', 'ask', 'Now say your sentences out loud.'));
  var ul = el('ol', 'steps'); (R.mine.length ? R.mine : ['L\'anno prossimo io parlerò italiano.']).forEach(function (s) { ul.appendChild(el('li', '', glossLine(s, ''))); });
  k.appendChild(ul);
  k.appendChild(el('p', 'small', 'Read them once, then look up and say them from memory. Record yourself and listen back as many times as you want. The recording stays on this device.'));
  var rec = recorder(); k.appendChild(rec);
  var fb = el('div', 'fb'); k.appendChild(fb);
  var acts = el('div', 'acts'); k.appendChild(acts);
  var b = el('button', 'b', 'I said them'); b.type = 'button'; b.onclick = function () { rec._stop(); R.i++; showItem(); }; acts.appendChild(b);
  k.appendChild(el('div', 'gloss'));
};

/* ---------- build each activity's cards (shuffled every time) ---------- */
var BUILD = {};
BUILD[1] = function () {
  var c = mix(A1).map(function (x, i) { return { t: 'catchEnd', id: '1c' + x[0], clip: x[0], verb: x[1], end: x[2], scene: LINES[x[0]][2] }; });
  return [{ t: 'order', id: '1o1', clip: 'C1', scene: 's04' }].concat(c, [{ t: 'order', id: '1o3', clip: 'C3', scene: 's10' }]);
};
BUILD[2] = function () { return mix(A2).map(function (x) { return { t: 'who', id: '2' + x[0], clip: x[0], who: x[1], verb: x[2], ns: x[3], scene: LINES[x[0]][2] }; }); };
BUILD[3] = function () { return mix(A3).slice(0, 10).map(function (x) { return { t: 'line', id: '3' + x[0], clip: x[0], right: x[1], alts: x[2], verb: x[3], scene: LINES[x[0]][2] }; }); };
BUILD[4] = function () {
  var keys = ['io', 'tu', 'luilei', 'noi', 'voi', 'loro'], out = [];
  A4V.forEach(function (v, vi) {
    var ks = mix(keys); if (vi === 2) ks = ks.slice(0, 4);
    ks.forEach(function (x) { out.push({ t: 'endType', id: '4' + v[0] + x, verb: v[0], stem: v[1], scene: v[2], ven: v[3], ve: v[4], who: x, end: SUBJ[x].end }); });
  });
  return out;
};
BUILD[5] = function () {
  return mix(A5).map(function (x) { return { t: 'gap', id: '5' + x[0], clip: x[0], text: x[1], ans: x[2], scene: LINES[x[0]][2] }; })
    .concat(mix(A5M).map(function (x) { return { t: 'mem', id: '5m' + x[0], clip: x[0], ans: x[1], scene: LINES[x[0]][2] }; }));
};
BUILD[6] = function () { return mix(A6).map(function (x, i) { return { t: 'tiles', id: '6' + x[0], en: x[0], tiles: x[1], traps: x[2], why: x[3], scene: x[4] }; }); };
BUILD[7] = function () {
  return mix(A7).map(function (x) { return { t: 'trans', id: '7' + x[0], oggi: x[0], text: x[1], ans: x[2], why: x[3], scene: x[4], enS: x[5] }; })
    .concat(mix(A7F).map(function (x) { return { t: 'fix', id: '7f' + x[0].join(' '), words: x[0], bad: x[1], fix: x[2], why: x[3], boh: x[4], scene: x[5], picEn: '', enS: x[6] }; }));
};
BUILD[8] = function () { return A8.map(function (x) { return { t: 'write', id: '8' + x[0], frame: x[0], end: x[1], scene: x[2], enS: x[3], chips: x[4] }; }).concat([{ t: 'speak', id: '8s', scene: 's12' }]); };

/* ---------- saving files on this device (download, or iPhone share / new tab). Nothing is uploaded ---------- */
SV.dl = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function extOf(mt) {
  mt = String(mt || '').toLowerCase();
  if (mt.indexOf('webm') !== -1) return 'webm';
  if (mt.indexOf('ogg') !== -1) return 'ogg';
  if (mt.indexOf('mp4') !== -1 || mt.indexOf('m4a') !== -1 || mt.indexOf('aac') !== -1) return mt.indexOf('video') === 0 ? 'mp4' : 'm4a';
  if (mt.indexOf('mpeg') !== -1 || mt.indexOf('mp3') !== -1) return 'mp3';
  if (mt.indexOf('wav') !== -1) return 'wav';
  return 'webm';
}
var IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var SESS = {}; /* this session's recordings, in memory only */
function keepRec(fn, blob) { SESS[fn] = blob; }
function note(elm, txt) { if (!elm) return; elm.hidden = false; elm.textContent = txt; }
function saveFile(blob, filename, noteEl) {
  var url = URL.createObjectURL(blob), isImg = /^image\//.test(blob.type);
  function anchor() { var a = D.createElement('a'); a.href = url; a.download = filename; a.rel = 'noopener'; a.style.display = 'none'; D.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1000); }
  function newTab() {
    var w = null; try { w = W.open(url, '_blank'); } catch (e) {}
    if (!w) { try { location.href = url; } catch (e) {} }
    note(noteEl, isImg ? 'Your card opened in a new tab. Touch and hold the picture, then tap Save Image (or Save to Files).'
      : 'Your recording opened in a new tab. Tap the Share button, then Save to Files.');
  }
  function share() {
    var f = null; try { f = new File([blob], filename, { type: blob.type }); } catch (e) {}
    if (f && navigator.share && navigator.canShare) { var ok = false; try { ok = navigator.canShare({ files: [f] }); } catch (e) {} if (ok) { navigator.share({ files: [f], title: filename }).catch(function () {}); return; } }
    newTab();
  }
  if (IS_IOS) share();
  else { try { anchor(); note(noteEl, 'Saved to your Downloads folder as ' + filename + '.'); } catch (e) { newTab(); } }
  setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 120000);
}

/* ---------- Ho finito!: completion card ---------- */
function allDone() { for (var n = 1; n <= 8; n++) if (!S.done[n]) return false; return true; }
function todayStr() { try { return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { var d = new Date(); return (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear(); } }
function todayKey() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
/* verification code from the completion data on this device and the date */
function verifyCode() {
  var parts = ['LSF'];
  for (var n = 1; n <= 8; n++) parts.push(n + '=' + (S.done[n] || 0) + '/' + (S.imb[n] ? 1 : 0));
  parts.push('ph=' + Object.keys(SCENES).sort().map(function (k) { return S.ph[k] ? 1 : 0; }).join(''));
  parts.push(todayKey());
  var str = parts.join('|'), h1 = 0x811c9dc5, h2 = 0x5bd1e995;
  for (var i = 0; i < str.length; i++) { h1 ^= str.charCodeAt(i); h1 = Math.imul(h1, 0x01000193) >>> 0; h2 = (Math.imul(h2 ^ str.charCodeAt(i), 0x85ebca6b) + i) >>> 0; }
  var A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', out = '';
  for (var j = 0; j < 4; j++) out += A[(h1 >>> (j * 5)) & 31];
  out += '-';
  for (var k = 0; k < 4; k++) out += A[(h2 >>> (k * 5)) & 31];
  return out;
}
function loadImg(src) { return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; }); }
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function drawCard(name) {
  var ready = D.fonts && D.fonts.load ? Promise.all([D.fonts.load('800 64px "Bricolage Grotesque"'), D.fonts.load('700 36px Manrope'), D.fonts.load('800 36px Manrope')]).catch(function () {}) : Promise.resolve();
  return Promise.all([ready, loadImg('img/s01.webp'), loadImg('img/boh.webp')]).then(function (r) {
    var cv = D.createElement('canvas'); cv.width = 1200; cv.height = 900; var x = cv.getContext('2d');
    var BR = '#3B2416', SOFT = '#6B4A34';
    x.fillStyle = '#F7F4EE'; x.fillRect(0, 0, 1200, 900);
    x.fillStyle = '#2A1A10'; x.fillRect(0, 0, 1200, 150);
    x.fillStyle = '#F7F4EE'; for (var i = 0; i < 24; i++) { rr(x, 14 + i * 50, 10, 28, 16, 4); x.fill(); rr(x, 14 + i * 50, 124, 28, 16, 4); x.fill(); }
    if (r[1]) { x.save(); rr(x, 36, 34, 146, 82, 10); x.clip(); x.drawImage(r[1], 36, 34, 146, 82); x.restore(); }
    x.fillStyle = '#F7F4EE'; x.font = '800 60px "Bricolage Grotesque", system-ui, sans-serif'; x.textBaseline = 'middle';
    x.fillText('La Strada del Futuro', 210, 76);
    x.strokeStyle = '#DAD7D0'; x.lineWidth = 4; rr(x, 24, 174, 1152, 700, 28); x.stroke();
    x.fillStyle = SOFT; x.font = '800 24px Manrope, system-ui, sans-serif'; x.fillText('ITALIANO 3  ·  UNITÀ 3  ·  IL FUTURO  ·  HO FINITO!', 64, 214);
    x.fillStyle = BR; x.font = '700 30px Manrope, system-ui, sans-serif'; x.fillText('Name:', 64, 272);
    x.font = '800 44px "Bricolage Grotesque", system-ui, sans-serif';
    var nm = name || '', maxW = 760; while (nm.length > 1 && x.measureText(nm).width > maxW) nm = nm.slice(0, -1);
    x.fillText(nm, 170, 270);
    x.strokeStyle = BR; x.lineWidth = 3; x.beginPath(); x.moveTo(166, 298); x.lineTo(960, 298); x.stroke();
    for (var n = 1; n <= 8; n++) {
      var col = n <= 4 ? 0 : 1, row = (n - 1) % 4, cx = 70 + col * 560, cy = 350 + row * 92;
      x.fillStyle = '#FFFFFF'; rr(x, cx, cy, 520, 74, 18); x.fill(); x.strokeStyle = '#DAD7D0'; x.lineWidth = 2; rr(x, cx, cy, 520, 74, 18); x.stroke();
      var done = !!S.done[n];
      x.beginPath(); x.arc(cx + 40, cy + 37, 24, 0, Math.PI * 2); x.fillStyle = done ? '#1F7A3A' : '#E8E3D8'; x.fill();
      if (done) { x.strokeStyle = '#FFFFFF'; x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx + 29, cy + 38); x.lineTo(cx + 37, cy + 47); x.lineTo(cx + 52, cy + 27); x.stroke(); }
      x.fillStyle = BR; x.font = '800 30px Manrope, system-ui, sans-serif'; x.fillText(n + ' · ' + ACTS[n].it, cx + 80, cy + 38);
    }
    x.fillStyle = BR; x.font = '700 28px Manrope, system-ui, sans-serif';
    x.fillText('Date: ' + todayStr(), 70, 770);
    x.fillText('Code: ' + verifyCode(), 70, 816);
    if (r[2]) x.drawImage(r[2], 1040, 740, 110, 110);
    return cv;
  });
}
function doneScreen() {
  var w = screen('Ho finito!');
  var c = el('section', 'card fin done');
  c.appendChild(el('p', 'kick', 'Ho finito! · My completion card'));
  var acts = el('div', 'acts'); acts.style.justifyContent = 'center';
  if (!allDone()) {
    var miss = []; for (var n = 1; n <= 8; n++) if (!S.done[n]) miss.push(n);
    c.appendChild(el('h1', 'ask', 'Almost there!'));
    c.appendChild(el('p', 'lede', 'Finish ' + (miss.length === 1 ? 'this activity' : 'these ' + miss.length + ' activities') + ' to make your Ho finito! card:'));
    var ul = el('ul', 'missl');
    miss.forEach(function (n) { var li = el('li'); var b = el('button', 'b', 'Activity ' + n + ' · ' + esc(ACTS[n].it)); b.type = 'button'; b.onclick = function () { go(n); }; li.appendChild(b); ul.appendChild(li); });
    c.appendChild(ul);
    var done = []; for (var m = 1; m <= 8; m++) if (S.done[m]) done.push(m + ' · ' + ACTS[m].it);
    if (done.length) c.appendChild(el('p', 'small', 'Already finished: ' + esc(done.join(', '))));
  } else {
    c.appendChild(el('h1', 'ask', 'Ho finito! You finished all 8 activities.'));
    c.appendChild(el('p', 'lede', 'Type your name, make your card, and download it.'));
    var lab = el('label', 'namel', 'Your name'); lab.setAttribute('for', 'nm'); c.appendChild(lab);
    var inp = el('input', 'inp namein'); inp.id = 'nm'; inp.type = 'text'; inp.maxLength = 40; inp.value = '';
    ['autocomplete', 'autocorrect'].forEach(function (a) { inp.setAttribute(a, 'off'); }); inp.setAttribute('autocapitalize', 'words'); inp.setAttribute('spellcheck', 'false');
    c.appendChild(inp);
    var mk = el('button', 'b', 'Make my card'); mk.type = 'button';
    var row = el('div', 'acts'); row.style.justifyContent = 'center'; row.appendChild(mk); c.appendChild(row);
    var prev = el('div', 'cardprev'); prev.hidden = true; c.appendChild(prev);
    c.appendChild(el('p', 'lede dir1', 'Download this card and turn it in on Google Classroom. Attach your recordings too if your teacher asks.'));
    var dl = el('button', 'b', SV.dl + '<span>Download my card</span>'); dl.type = 'button'; dl.hidden = true;
    var nt = el('p', 'recst', ''); nt.hidden = true;
    var png = null;
    function make() {
      var nm = inp.value.trim();
      if (!nm) { note(nt, 'Type your name first.'); inp.focus(); return; }
      mk.disabled = true;
      drawCard(nm).then(function (cv) {
        cv.toBlob(function (b) {
          mk.disabled = false;
          if (!b) { note(nt, 'The card could not be made on this device. Take a screenshot of this page instead.'); return; }
          png = b; prev.innerHTML = ''; var im = el('img'); im.src = cv.toDataURL('image/png'); im.alt = 'Your Ho finito! card for ' + nm; prev.appendChild(im); prev.hidden = false;
          dl.hidden = false; nt.hidden = true; tone('done');
        }, 'image/png');
      });
    }
    mk.onclick = make;
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); make(); } };
    dl.onclick = function () { if (png) { tone('tap'); saveFile(png, 'la-strada-ho-finito.png', nt); } };
    acts.appendChild(dl);
    var keys = Object.keys(SESS);
    if (keys.length) {
      var da = el('button', 'b s', SV.dl + '<span>Download all my recordings (' + keys.length + ')</span>'); da.type = 'button';
      da.onclick = function () { keys.forEach(function (fn, i) { setTimeout(function () { saveFile(SESS[fn], fn, nt); }, i * 700); }); };
      acts.appendChild(da);
      c.appendChild(el('p', 'small', 'Recordings from this visit only. Recordings from earlier visits are not kept.'));
    }
    c.appendChild(nt);
  }
  var hb = el('button', 'b s', 'Back to activities'); hb.type = 'button'; hb.onclick = function () { go(null, 'hub'); }; acts.appendChild(hb);
  c.appendChild(acts); w.appendChild(c);
}

/* ---------- finish: mastery, photos, Boh Cashi ---------- */
function finish() {
  var n = R.n, a = ACTS[n], before = level(n);
  S.done[n] = (S.done[n] || 0) + 1;
  var lv = level(n), fresh = [];
  a.photos.forEach(function (p) { if (!S.ph[p]) { S.ph[p] = 1; fresh.push(p); } });
  var coins = before === 0 ? BC_FIRST : BC_AGAIN;
  if (lv === 3 && !S.imb[n]) { S.imb[n] = 1; coins += BC_IMB; }
  save();
  var paid = pay(coins);
  tone('done');
  var w = screen(n + ' · ' + a.it);
  var c = el('section', 'card fin');
  c.innerHTML = '<p class="kick">Activity ' + n + ' · ' + esc(a.it) + '</p><span class="lvl l' + lv + '">' + (lv === 3 ? SV.star : '') + LV[lv].it + '</span><p class="lede">' + LV[lv].en + ' ' +
    (lv < 3 ? 'Play it again to reach ' + LV[lv + 1].it : 'You reached the top level.') + '</p>' + (paid ? '<p><b>+' + paid + ' Boh Cashi</b></p>' : '');
  var ph = el('div', 'newph');
  a.photos.forEach(function (p) { var f = frame(p, false); f.disabled = true; ph.appendChild(f); later(function () { f.className = 'fr dev'; $('small', f).textContent = SCENES[p]; }, 400); });
  c.appendChild(el('p', 'small', fresh.length ? 'New in Il rullino: watch your photo develop.' : 'Your photos from this activity:'));
  c.appendChild(ph);
  if (R.mine.length) { var m = el('div', 'mine', '<h3>Le mie frasi · My sentences</h3>'); var ol = el('ol'); R.mine.forEach(function (s) { ol.appendChild(el('li', '', esc(s))); }); m.appendChild(ol); c.appendChild(m); }
  var acts = el('div', 'acts'); acts.style.justifyContent = 'center';
  if (n < 8) { var nb = el('button', 'b', 'Next: ' + esc(ACTS[n + 1].it)); nb.type = 'button'; nb.onclick = function () { go(n + 1); }; acts.appendChild(nb); }
  var ab = el('button', 'b s', 'Play again'); ab.type = 'button'; ab.onclick = function () { run(n); }; acts.appendChild(ab);
  var hb = el('button', 'b s', 'Il rullino'); hb.type = 'button'; hb.onclick = function () { go(null, 'hub'); }; acts.appendChild(hb);
  if (allDone()) { var fd = el('button', 'b', 'Ho finito! · Make my completion card'); fd.type = 'button'; fd.onclick = function () { go(null, 'done'); }; acts.appendChild(fd); }
  c.appendChild(acts); w.appendChild(c);
}

/* ---------- the whole song, pictures only (listen first) ---------- */
function sceneAt(t) { var s = 's01'; SCENE_TIMES.forEach(function (x) { if (t >= x[0]) s = x[1]; }); return s; }
function player(title, withWords, back) {
  var w = screen(title);
  var c = el('section', 'card');
  c.appendChild(el('p', 'kick', withWords ? 'Il tuo videoclip · sing along' : 'Listen first · the whole song'));
  var v = el('div', 'vid'); var img = el('img'); img.src = 'img/s01.webp'; img.alt = SCENES.s01; img.width = 1024; img.height = 576; v.appendChild(img);
  var cap = el('div', 'cap', withWords ? '' : 'Just listen. The words come later.'); v.appendChild(cap); c.appendChild(v);
  var acts = el('div', 'acts');
  var p = el('button', 'b play', SV.play + '<span>Play</span>' + EQ); p.type = 'button';
  var bk = el('button', 'b s', back === 'hub' ? 'Back to Il rullino' : 'Back to the directions'); bk.type = 'button';
  acts.appendChild(p); acts.appendChild(bk); c.appendChild(acts); w.appendChild(c);
  var cur = 's01';
  function tick() {
    var t = AU.currentTime || 0, s = sceneAt(t);
    if (s !== cur) { cur = s; img.src = 'img/' + s + '.webp'; img.alt = SCENES[s]; }
    if (withWords) { var line = ''; LYRICS.forEach(function (l) { if (t >= l[0] && t < l[1]) line = l[2]; }); if (cap.textContent !== line) cap.textContent = line; }
  }
  p.onclick = function () {
    if (!AU.paused && auBtn === p) { stopClip(); p.innerHTML = SV.play + '<span>Play</span>' + EQ; return; }
    playClip('song', 1, p, function () { p.innerHTML = SV.play + '<span>Play again</span>' + EQ; });
    p.innerHTML = SV.stop + '<span>Pause</span>' + EQ; p.classList.add('on');
    auWatch = setInterval(tick, 250);
  };
  bk.onclick = function () { stopClip(); if (back === 'hub') go(null, 'hub'); else go(1); };
}
function songOnly() { player('1 · Ascolta e canta', false, 'act'); }
function videoclip() { player('Il tuo videoclip', true, 'hub'); }

/* ---------- start ---------- */
D.documentElement.classList.toggle('big', !!S.big);
var q = {}; (location.search || '').replace(/^\?/, '').split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) q[kv[0]] = decodeURIComponent(kv[1] || ''); });
var an = parseInt(q.a, 10);
if (an >= 1 && an <= 8) actIntro(an);
else if (q.v === '1' && Object.keys(SCENES).every(function (k) { return S.ph[k]; })) videoclip();
else if (q.done === '1') doneScreen();
else if (q.home === '1') hub();
else directions();
W.__LS = { S: function () { return S; }, R: function () { return R; }, check: check, norm: norm };

/* offline: cache the site after the first visit */
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {} }
})();
