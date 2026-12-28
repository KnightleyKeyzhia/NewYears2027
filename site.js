{
const C = window.CONFIG, $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
const wait = ms => new Promise(r => setTimeout(r, ms));
const tween = (ms, f) => new Promise(done => { const t0 = performance.now(); const step = n => { const t = cl((n - t0) / ms); f(t); t < 1 ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); });
const S = [0, 1, 2, 3, 4, 5].map(i => $('s' + i));
let W = innerWidth, V = innerHeight, A = 100, top3 = 0, top4 = 0, top5 = 0, HY = 200;

/* ---------- characters ---------- */
const monkey = `<svg viewBox="0 0 120 140"><g class="tail"><path d="M42 110C8 116 0 84 16 76c12-5 18 9 8 13" fill="none" stroke="#6e3b2c" stroke-width="7" stroke-linecap="round"/></g><g class="bd">
<g class="ll"><path d="M50 110v20" stroke="#6e3b2c" stroke-width="13" stroke-linecap="round"/><ellipse cx="47" cy="134" rx="12" ry="6" fill="#f0b98f"/></g><g class="lr"><path d="M70 110v20" stroke="#6e3b2c" stroke-width="13" stroke-linecap="round"/><ellipse cx="73" cy="134" rx="12" ry="6" fill="#f0b98f"/></g>
<ellipse cx="60" cy="98" rx="25" ry="27" fill="#8f5139"/><path d="M72 75c18 12 18 40-4 49 22-2 26-42 4-49Z" fill="#6e3b2c"/><ellipse cx="58" cy="102" rx="15" ry="18" fill="#f0b98f"/>
<g class="al"><path d="M42 86 28 108" stroke="#8f5139" stroke-width="11" stroke-linecap="round"/><circle cx="27" cy="110" r="7" fill="#f0b98f"/></g><g class="ar"><path d="M78 86l14 22" stroke="#6e3b2c" stroke-width="11" stroke-linecap="round"/><circle cx="93" cy="110" r="7" fill="#f0b98f"/></g>
<circle cx="24" cy="48" r="14" fill="#8f5139"/><circle cx="24" cy="48" r="8" fill="#f0b98f"/><circle cx="96" cy="48" r="14" fill="#6e3b2c"/><circle cx="96" cy="48" r="8" fill="#d99873"/>
<ellipse cx="60" cy="48" rx="37" ry="33" fill="#8f5139"/><path d="M74 18c24 10 32 46 2 60 34-8 28-54-2-60Z" fill="#6e3b2c"/>
<path d="M42 20 57-14l20 30Q60 10 42 20Z" fill="#ff7566"/><path d="m66 1 11 15q-7-3-14-3Z" fill="#d94762"/><path d="m50 1 18 2M46 12l28 0" stroke="#fff1dc" stroke-width="4"/><circle cx="57" cy="-15" r="6" fill="#fff1dc"/>
<g class="face"><circle cx="47" cy="45" r="15" fill="#ffd3ad"/><circle cx="73" cy="45" r="15" fill="#ffd3ad"/><ellipse cx="60" cy="61" rx="25" ry="16" fill="#ffd3ad"/><circle cx="37" cy="60" r="5.500" fill="#ff9c86"/><circle cx="83" cy="60" r="5.500" fill="#ff9c86"/>
<g class="eye"><ellipse cx="49" cy="46" rx="5" ry="6.500" fill="#2a1022"/><ellipse cx="71" cy="46" rx="5" ry="6.500" fill="#2a1022"/><circle cx="51" cy="43.500" r="2" fill="#fff"/><circle cx="73" cy="43.500" r="2" fill="#fff"/></g><path d="M57 55h.1M63 55h.1" stroke="#6e3b2c" stroke-width="3" stroke-linecap="round"/><path d="M48 62q12 13 24 0Z" fill="#8c2438"/></g></g></svg>`;
const frog = `<svg viewBox="0 0 120 140"><g class="bd"><g class="ll"><ellipse cx="34" cy="117" rx="17" ry="14" fill="#37a066"/><path d="M14 133h32" stroke="#2c8757" stroke-width="10" stroke-linecap="round"/></g><g class="lr"><ellipse cx="86" cy="117" rx="17" ry="14" fill="#2c8757"/><path d="M74 133h32" stroke="#237049" stroke-width="10" stroke-linecap="round"/></g>
<ellipse cx="60" cy="110" rx="30" ry="25" fill="#58c47c"/><ellipse cx="58" cy="114" rx="20" ry="19" fill="#e6f7c4"/>
<g class="al"><path d="M38 100 28 122" stroke="#58c47c" stroke-width="9" stroke-linecap="round"/><circle cx="27" cy="124" r="6" fill="#58c47c"/></g><g class="ar"><path d="M82 100l10 22" stroke="#37a066" stroke-width="9" stroke-linecap="round"/><circle cx="93" cy="124" r="6" fill="#37a066"/></g>
<circle cx="36" cy="54" r="17" fill="#58c47c"/><circle cx="84" cy="54" r="17" fill="#37a066"/><ellipse cx="60" cy="76" rx="44" ry="28" fill="#58c47c"/><path d="M84 53c26 10 28 44-14 51 60-2 40-48 14-51Z" fill="#37a066"/>
<g class="face"><circle cx="37" cy="53" r="12" fill="#fff"/><circle cx="83" cy="53" r="12" fill="#fff"/><g class="eye"><circle cx="39" cy="54" r="7" fill="#2a1022"/><circle cx="81" cy="54" r="7" fill="#2a1022"/><circle cx="41" cy="51" r="2.500" fill="#fff"/><circle cx="83" cy="51" r="2.500" fill="#fff"/></g><circle cx="28" cy="80" r="6" fill="#ff9c86"/><circle cx="92" cy="80" r="6" fill="#ff9c86"/><path d="M42 78q18 17 36 0" fill="none" stroke="#1d5a3c" stroke-width="4" stroke-linecap="round"/></g>
<g transform="translate(62 44)"><g fill="#ff8fa0"><circle cx="0" cy="-9" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="5" cy="8" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="-9" cy="-2" r="7"/></g><circle r="5" fill="#fff1dc"/></g></g></svg>`;
const actor = (html, cls, host = document.body) => { const e = document.createElement('div'); e.className = 'actor ' + cls; e.innerHTML = html; host.append(e); return e; };
const mk = actor(monkey, 'monkey'), fr = actor(frog, 'frog');
const put = (e, x, y, r = 0, s = 1, sq = 1, deep = 0) => { y += deep; e.style.clipPath = deep > .5 ? `inset(-60% -60% ${deep / s / sq}px -60%)` : ''; e.style.visibility = y < -A || y > V + A * 2.5 ? 'hidden' : 'visible'; e.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s * (2 - sq)},${s * sq})`; };

/* speech bubble follows whoever is talking */
let talker = null;
const say = (who, text) => { talker = who; const b = $('say'), t = b.firstChild; b.classList.remove('on'); if (!who) return; t.textContent = text; void b.offsetWidth; b.classList.add('on'); bubble(); };
const pos = new Map();
const bubble = () => { if (!talker) return; const p = pos.get(talker); if (!p) return; const b = $('say'), w = b.offsetWidth, x = cl(p[0] - w / 2, 12, W - w - 12), y = p[1] - A * (talker === mk ? 1.34 : .98) * (p[2] || 1) - b.offsetHeight - 10; b.style.transform = `translate(${x}px,${Math.max(8, y)}px)`; b.style.setProperty('--t', cl(p[0] - x, 24, w - 24) + 'px'); b.style.opacity = p[1] < 0 || p[1] > V + 40 ? 0 : 1; };

/* ---------- scenery ---------- */
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
for (const id of ['st1', 'st2']) $(id).innerHTML = Array.from({ length: 90 }, () => `<circle cx="${rnd() * 100}%" cy="${rnd() * 78}%" r="${.7 + rnd() * 1.7}" fill="#ffe9e0" opacity="${.3 + rnd() * .7}"/>`).join('');
$('st1').innerHTML += '<svg id="moon" x="86%" y="12%" overflow="visible"><path d="M0-34A34 34 0 1 1-34 14 30 30 0 0 0 0-34Z" fill="#ffd9c0"/></svg>';
const leafP = 'M0 0C50-62 170-66 250 0 170 58 50 52 0 0Z', greens = ['#0f4a40', '#17604d', '#1d7a5a', '#2f9a68'];
const leaf = (x, y, r, s, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${leafP}" fill="${c}"/><path d="M0 0C80 6 170 8 250 0 170 58 50 52 0 0Z" fill="#06302c" opacity=".28"/><path d="M4 0H236" stroke="#8fd19a" stroke-width="2.500" opacity=".5"/></g>`;
const cluster = Array.from({ length: 26 }, (_, i) => leaf(-30, 20 + (i * 137) % 600, (rnd() - .5) * 90, .95 + rnd() * .35, greens[i % 4])).join('');
$('wl').innerHTML = `<path fill="#0b3b35" d="M0 0H150Q220 150 160 300T170 600H0Z"/>` + cluster; $('wr').innerHTML = `<g transform="translate(300 0) scale(-1 1)"><path fill="#0b3b35" d="M0 0H150Q220 150 160 300T170 600H0Z"/>${cluster}</g>`;

/* ---------- 1. lock ---------- */
$('lt').textContent = C.lockTitle;
const code = String(C.code).split('').map(Number), dial = code.map(() => 0);
code.forEach((_, k) => {
  const d = document.createElement('div'); d.className = 'dial'; d.tabIndex = 0; d.setAttribute('role', 'spinbutton'); d.setAttribute('aria-label', `Wheel ${k + 1}`); d.setAttribute('aria-valuemin', 0); d.setAttribute('aria-valuemax', 9);
  d.innerHTML = Array.from({ length: 10 }, (_, n) => `<i>${n}</i>`).join(''); $('dials').append(d);
  let p = 0, goal = 0, from = null, sp = 0, moved = 0, run = false;
  const draw = () => { [...d.children].forEach((e, n) => { let o = ((n - p) % 10 + 10) % 10; if (o > 5) o -= 10; e.style.visibility = Math.abs(o) > 1.6 ? 'hidden' : ''; e.style.transform = `translateY(${Math.sin(cl(o * .85, -1.57, 1.57)) * 72}%) scaleY(${Math.max(.05, Math.cos(o * .85))})`; e.style.opacity = 1 - Math.abs(o) * .55; }); };
  const spin = () => { p += (goal - p) * .24; if (Math.abs(goal - p) < .004) { p = goal; run = false; } draw(); if (run) requestAnimationFrame(spin); };
  const to = g => { goal = Math.round(g); dial[k] = (goal % 10 + 10) % 10; d.setAttribute('aria-valuenow', dial[k]); if (!run) { run = true; requestAnimationFrame(spin); } };
  d.onpointerdown = e => { if (e.button) return; d.setPointerCapture(e.pointerId); from = e.clientY; sp = p = goal; moved = 0; };
  d.onpointermove = e => { if (from === null) return; const dy = e.clientY - from; moved = Math.max(moved, Math.abs(dy)); p = goal = sp - dy / 42; draw(); };
  d.onpointerup = e => { if (from === null) return; from = null; if (moved < 6) { const r = d.getBoundingClientRect(); goal = Math.round(sp); to(goal + (e.clientY > r.top + r.height / 2 ? 1 : -1)); } else to(goal); };
  d.onpointercancel = () => { if (from !== null) { from = null; to(goal); } };
  let acc = 0; d.addEventListener('wheel', e => { e.preventDefault(); acc += e.deltaY; if (Math.abs(acc) > 30) { to(goal + Math.sign(acc)); acc = 0; } }, { passive: false });
  d.onkeydown = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); to(goal + (e.key === 'ArrowUp' ? -1 : 1)); } else if (/^\d$/.test(e.key)) { to(goal - dial[k] + +e.key); d.nextElementSibling?.focus(); } else if (e.key === 'Enter') $('pull').click(); };
  d.setAttribute('aria-valuenow', 0); draw();
});
let opened = false, opening = false, tries = 0, nudged = 0;
const nudge = e => { if (opening || e.target.closest?.('.dial') || Date.now() - nudged < 1500) return; nudged = Date.now(); $('lock').classList.remove('shake'); void $('lock').offsetWidth; $('lock').classList.add('shake'); $('hint').textContent = 'Open the lock to see the rest.'; };
addEventListener('wheel', nudge, { passive: true }); addEventListener('touchmove', nudge, { passive: true });
$('hint').textContent = 'Turn each wheel up or down.';
$('pull').onclick = async () => {
  if (opened) return go(S[2].offsetTop); if (opening) return;
  if (dial.join('') !== code.join('')) { $('lock').classList.remove('shake'); void $('lock').offsetWidth; $('lock').classList.add('shake'); $('hint').textContent = ++tries > 1 && C.hint ? `Hint: ${C.hint}` : 'Not that one. Try again.'; return; }
  opening = true; $('lock').classList.add('open'); $('hint').textContent = 'It opened!'; await wait(900);
  S[2].classList.add('clear', 'go'); S[1].classList.add('up'); await wait(1250);
  opened = true; S[2].classList.remove('peek', 'clear'); S[2].inert = false; S[3].hidden = false; S[1].classList.remove('up'); $('pull').textContent = 'Go in'; layout(); scrollTo(0, S[2].offsetTop);
};

/* ---------- 2. fireworks and record ---------- */
{ let i = 0; const word = t => `<span>${[...t].map(c => `<b style="--i:${i++}"></b>`).join('')}</span>`; const all = [...C.title.split(' '), C.year].filter(Boolean);
  $('hny').innerHTML = all.map((w, k) => k === all.length - 1 && C.year ? `<br><span id="yr">${word(w)}</span>` : word(w)).join(' '); const cs = all.join(''); [...$('hny').querySelectorAll('b')].forEach((b, n) => b.textContent = [...cs][n]); $('hny').setAttribute('aria-label', all.join(' ')); }
$('sub').textContent = C.subtitle;
const reel = x => `<g transform="translate(${x} 96)"><circle r="25" fill="#fff1dc"/><g class="reel"><circle r="17" fill="none" stroke="#3a1035" stroke-width="5"/><path d="M0-19V-9M0 19V9M16.500-9.500 8-4.500M-16.500 9.500-8 4.500M-16.500-9.500-8-4.500M16.500 9.500 8 4.500" stroke="#3a1035" stroke-width="6"/></g></g>`;
const tape = `<svg viewBox="0 0 320 208"><rect x="6" y="10" width="312" height="196" rx="18" fill="#170721" opacity=".35"/><rect width="312" height="196" rx="18" fill="#ff7566"/><path d="M294 0a18 18 0 0 1 18 18V178a18 18 0 0 1-18 18H18A18 18 0 0 1 3 188H284a18 18 0 0 0 18-18V2Z" fill="#d94762"/><rect x="24" y="18" width="264" height="126" rx="10" fill="#fff1dc"/><path d="M24 116H288V134a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10Z" fill="#8c2456"/><path d="M24 106H288" stroke="#ffb08f" stroke-width="8"/><path d="M40 52H272" stroke="#d9b7a4" stroke-width="2"/><text x="156" y="46" text-anchor="middle" font-family="Gaegu,cursive" font-weight="700" font-size="27" fill="#3a1035">Our song</text><rect x="62" y="64" width="188" height="64" rx="32" fill="#3a1035"/><rect x="124" y="76" width="64" height="40" rx="5" fill="#6d3a63"/><path d="M130 82h30l-22 28h-8Z" fill="#fff" opacity=".18"/>${reel(94)}${reel(218)}<path d="M74 196l12-38H226l12 38Z" fill="#c23a57"/><g fill="#3a1035"><circle cx="108" cy="180" r="6"/><circle cx="204" cy="180" r="6"/><circle cx="14" cy="14" r="4"/><circle cx="298" cy="14" r="4"/><circle cx="14" cy="182" r="4"/><circle cx="298" cy="182" r="4"/></g></svg>`;
$('cas').innerHTML = $('mini').innerHTML = tape; let taped = false;
if (matchMedia('(pointer:coarse)').matches) $('signt').textContent = 'Tap me!';
const cv = $('fw'), g = cv.getContext('2d'); let sparks = [], rockets = [], nextR = 0, lastF = 0, D = 1;
const cols = ['#ff7566', '#fff1dc', '#ffb08f', '#7fe0b0', '#ff9fc0'];
const burst = (x, y, big = 1) => { const c = cols[Math.random() * 5 | 0], c2 = cols[Math.random() * 5 | 0], n = 58 * big | 0, heart = Math.random() < .3, R = Math.min(W, V) * .0052 * big; for (let k = 0; k < n; k++) { const a = k / n * 6.283; let vx, vy; if (heart) { vx = Math.sin(a) ** 3 * R; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 * R; } else { const v = R * (k % 3 ? 1 : .55) * (.92 + Math.random() * .16); vx = Math.cos(a) * v; vy = Math.sin(a) * v; } sparks.push({ x, y, vx, vy, l: 1, c: k % 3 ? c : c2 }); } };
const fire = now => {
  requestAnimationFrame(fire); const y = scrollY, t = S[2].offsetTop; if (!opening || document.hidden || y > t + V * .95 || y < t - V * .95) return;
  const k = Math.min(2.5, (now - lastF) / 16.7); lastF = now;
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = `rgba(0,0,0,${1 - .84 ** k})`; g.fillRect(0, 0, W, V); g.globalCompositeOperation = 'lighter';
  if (now > nextR && sparks.length < 700) { nextR = now + 380 + Math.random() * 620; rockets.push({ x: W * (.08 + Math.random() * .84), y: V, ty: V * (.1 + Math.random() * .42), c: cols[Math.random() * 5 | 0] }); }
  rockets = rockets.filter(r => { r.y -= Math.max(4, (r.y - r.ty) * .045) * k; g.fillStyle = r.c; g.fillRect(r.x - 1.5, r.y, 3, 9); if (r.y <= r.ty + 6) { burst(r.x, r.y, .8 + Math.random() * .6); return false; } return true; });
  sparks = sparks.filter(s => { s.vx *= .978 ** k; s.vy = s.vy * .978 ** k + .022 * k; s.x += s.vx * k; s.y += s.vy * k; s.l -= .0125 * k; if (s.l <= 0) return false; g.globalAlpha = Math.min(1, s.l * 1.6); g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 2.3, 0, 7); g.fill(); return true; }); g.globalAlpha = 1;
};
const still = () => { g.clearRect(0, 0, W, V); [[.2, .22], [.78, .18], [.62, .55]].forEach(([x, y], n) => { g.fillStyle = cols[n]; for (let r = 1; r < 6; r++) for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; g.beginPath(); g.arc(W * x + Math.cos(a) * r * 18, V * y + Math.sin(a) * r * 18, 2, 0, 7); g.fill(); } }); };
S[2].addEventListener('pointerdown', e => { if (!e.target.closest('button') && !calm) { const r = S[2].getBoundingClientRect(); burst(e.clientX, e.clientY - r.top, 1.1); } });
$('n2').onclick = () => go(top3);

let playing = false, au, ctx, loopT = 0, master, tmr;
const N = { C: 0, F: 5, G: 7, A: 9, c: 12, d: 14 }, L1 = 'C1 F1.5 F.5 F1 A1 G1.5 F.5 G1 A1 F1.5 F.5 A1 c1 d3 d1 c1.5 A.5 A1 F1 G1.5 F.5 G1 A1 F1.5 D.5 D1 C1 F3'.split(' '), L2 = 'd1 c1.5 A.5 A1 F1 G1.5 F.5 G1 d1 c1.5 A.5 A1 c1 d3 d1 c1.5 A.5 A1 F1 G1.5 F.5 G1 A1 F1.5 D.5 D1 C1 F3'.split(' '); N.D = 2;
const bass = [5, 0, 5, 10, 5, 0, 10, 5];
const note = (m, t, len, v) => { const f = 261.63 * 2 ** (m / 12); [[1, v], [3.01, v * .18]].forEach(([h, vol]) => { const o = ctx.createOscillator(), a = ctx.createGain(); o.type = 'sine'; o.frequency.value = f * h; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(vol, t + .008); a.gain.exponentialRampToValueAtTime(.0005, t + len); o.connect(a).connect(master); o.start(t); o.stop(t + len + .05); }); };
const tune = () => { if (ctx.currentTime < loopT - 1.5) return; const B = .62; let t = Math.max(loopT, ctx.currentTime + .1), t0 = t; for (const n of [...L1, ...L2]) { const l = +n.slice(1); note(N[n[0]] + 12, t, 1.1 + l * .5, .2); t += l * B; } for (let b = 0; b < 16; b++) [0, 7, 12, 7].forEach((h, q) => note(bass[b % 8] - 12 + h, t0 + (1 + b * 4 + q) * B, 1.2, .085)); loopT = t0 + 64 * B; };
const setPlay = on => { playing = on; for (const e of [$('cas'), $('mini')]) { e.classList.toggle('play', on); e.setAttribute('aria-pressed', on); } };
const music = () => {
  const on = !playing; setPlay(on);
  if (C.song) { au ||= Object.assign(new Audio(C.song), { loop: true, onerror: () => { C.song = ''; if (playing) { setPlay(false); music(); } } }); on ? au.play().catch(() => { if (C.song) setPlay(false); }) : au.pause(); return; }
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = .8; master.connect(ctx.destination); }
  clearInterval(tmr); if (on) { ctx.resume(); tune(); tmr = setInterval(tune, 500); } else ctx.suspend();
};
$('mini').onclick = music;

/* ---------- 3. monkey and the path ---------- */
let intro = 0, pts = [], tops = [], loc3 = null, pathOn = false; // intro: 0 waiting, 1 playing, 2 done
const cards = C.messages.map((m, i) => { const e = document.createElement('div'); e.className = 'msg'; e.textContent = m; $('msgs').append(e); return e; });
const pathX = y => { if (!pts.length || y <= pts[0][1]) return W / 2; for (let i = 1; i < pts.length; i++) if (y < pts[i][1]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return lerp(x0, x1, (1 - Math.cos((y - y0) / (y1 - y0) * Math.PI)) / 2) + (x0 === x1 ? Math.sin((y - y0) / (y1 - y0) * Math.PI * Math.max(1, Math.round((y1 - y0) / 210))) * (W > 760 ? 13 : 4) : 0); } return W / 2; };
const buildPath = () => {
  const wide = W > 760, rw = wide ? 48 : 34, lane = wide ? W / 2 - Math.min(W * .34, 420) : A * .47, gap = wide ? A * .5 + 64 : A * .5 + 12, cw = Math.min(600, W - lane - gap - (wide ? 40 : 12));
  let y = HY + V * .42; pts = [[W / 2, HY]]; tops = [];
  cards.forEach((e, i) => { const left = i % 2 === 0, x = left ? lane : W - lane; e.style.width = cw + 'px'; const q = e.offsetHeight; e.style.setProperty('--r', (left ? -1 : 1) * Math.min(1.4, 220 / q) + 'deg'); e.style.left = (left ? x + gap : x - gap - cw) + 'px'; e.style.top = y + 'px'; tops.push(y); pts.push([x, y - 40], [x, y + q + 50]); y += q + Math.max(V * .6, A * 2.8); });
  y += V * .1; pts.push([W / 2, y]); const H = y + V * .5; S[3].style.height = H + 'px';
  let d = `M${W / 2} ${HY}`; for (let q = HY; q <= H + 20; q += 14) d += `L${pathX(q).toFixed(1)} ${q | 0}`;
  const line = (w, c, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
  const art = line(rw + 6, '#08302b', 'transform="translate(0 8)"') + line(rw, '#d98f72') + line(rw * .7, '#f3b48f') + line(7, '#c8765f', 'stroke-dasharray="2 34" stroke-linecap="round"');
  const soft = [1.5, 1.3, 1.1, .9, .7, .45].map(k => line(rw * k, '#e3a98a', 'opacity=".15"')).join(''); // a blurred look without a filter, which would choke phones on a road this long
  for (const id of ['blur', 'sharp']) { const s = $(id); s.setAttribute('width', W); s.setAttribute('height', H); s.innerHTML = id === 'blur' ? soft : art; }
};
const sideArt = () => { seed = 11; const H = S[3].offsetHeight; let h = ''; for (let y = -60, i = 0; y < H; y += 150, i++) for (const s of [1, -1]) { const w = Math.min(260, W * .3); h += `<svg style="top:${y + (s > 0 ? 0 : 70)}px;${s > 0 ? 'left' : 'right'}:${-w * .35}px;${s < 0 ? 'transform:scaleX(-1)' : ''}" width="${w}" height="300" viewBox="0 0 250 300">${leaf(0, 130, -40 + rnd() * 30, .8, greens[0])}${leaf(0, 170, 5 + rnd() * 30, .85, greens[1 + i % 2])}${leaf(0, 200, 45 + rnd() * 20, .6, greens[2])}</svg>`; }
  for (let k = 0; k < H / 60; k++) h += `<svg style="left:${rnd() * 96}%;top:${rnd() * H}px" width="8" height="8"><circle cx="4" cy="4" r="${1.5 + rnd() * 2}" fill="#d8ffb0" opacity=".6"/></svg>`; $('side').innerHTML = h; };
const startIntro = async () => {
  intro = 1; const vine = $('vine'), L = HY - A * 1.12 + V * .2, py = -V * .2; vine.style.height = L + 'px'; vine.style.opacity = 1; mk.classList.add('hang');
  await tween(calm ? 400 : 2600, t => { const th = -1.25 * Math.cos(t * Math.PI * 3) * (1 - t) ** 1.25 * (t < .02 ? 1 : 1), x = W / 2 + Math.sin(th) * L, y = py + Math.cos(th) * L; vine.style.transform = `rotate(${-th * 57.3}deg)`; loc3 = [x - Math.sin(th) * 0, y + A * 1.12, -th * 30]; });
  mk.classList.remove('hang'); tween(500, t => { vine.style.transform = `translateY(${-t * t * 100}%)`; });
  await tween(260, t => { loc3 = [W / 2, HY, 0, t < .5 ? 1 - t * .5 : .75 + (t - .5) * .5]; }); vine.style.opacity = 0; loc3 = null;
  mk.classList.add('wave');
  for (const m of C.monkeySays) { say(mk, m); await wait(1000 + m.length * 45); }
  mk.classList.remove('wave'); say(mk, C.monkeySong || 'Wait! I want to listen to our song on the way.'); mk.classList.add('show');
  const box = $('casw'), at = (dx, dy, k, q = 0) => box.style.transform = `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${q}deg) scale(${k})`, mid = () => HY + (V - HY) * .44;
  await wait(1100); $('sign').style.visibility = 'hidden'; box.style.top = mid() + 'px'; box.hidden = false; const h0 = [A * .3, HY - A * .7 - mid()];
  await tween(calm ? 1 : 800, t => { const e = ease(t); at(h0[0] * (1 - e), h0[1] * (1 - e) - Math.sin(t * Math.PI) * 30, lerp(.12, 1, e), (1 - e) * -200); }); $('sign').style.visibility = '';
  await new Promise(ok => { $('cas').onclick = () => { if (!playing) music(); $('cas').onclick = null; ok(); }; });
  $('sign').style.visibility = 'hidden'; mk.classList.remove('show'); mk.classList.add('wave'); say(mk, "I love this one. Let's go!"); await wait(1500);
  { const a = box.getBoundingClientRect(), k = 72 / a.width, dx = W - 48 - (a.left + a.width / 2), dy = 36 - (a.top + a.height / 2); await tween(calm ? 1 : 700, t => { const e = ease(t); at(dx * e, dy * e, lerp(1, k, e)); }); } box.hidden = true; taped = true; mk.classList.remove('wave');
  S[4].hidden = false; pathOn = frogIn = true; fr.classList.add('wave', 'early'); layout(); $('path').classList.add('on'); intro = 2; say(mk, 'Scroll down with me'); 
};

/* ---------- 4. months ---------- */
$('mt').textContent = C.monthsTitle; const M = C.months; let month = 0, game = 0, loc = { m: null, f: null }, frogIn = false, near = false; // game: 0 idle 1 busy 2 waiting for drag 3 all done
$('boxes').style.setProperty('--n', M.length);
const bc = [['#e5566a', '#b93a5c', '#ffd2b8'], ['#2f9a8a', '#1f7369', '#fff1dc'], ['#f08a4b', '#c9653a', '#8c2456'], ['#7b4a9a', '#5b3378', '#ffb08f'], ['#c22f52', '#93203f', '#7fe0b0']];
const boxes = M.map((m, i) => { const b = document.createElement('button'), t = document.createElement('b'), c = bc[i % 5]; b.className = 'box'; b.style.cssText = `--c:${c[0]};--d:${c[1]};--rb:${c[2]}`; t.textContent = m.name; b.append(t); b.setAttribute('aria-label', m.name); b.onclick = () => { if (b.classList.contains('done') && (game === 2 || game === 3)) replay(i); }; $('boxes').append(b); return b; });
const boxAt = i => { const b = boxes[i], p = $('boxes'); return [p.offsetLeft - p.offsetWidth / 2 + b.offsetLeft + b.offsetWidth / 2, p.offsetTop + b.offsetTop + 4]; };
// a place is [x, y of the feet, tilt, squash, depth]; depth is how far someone is down inside a box
const DEEP = () => A * .36, home = () => month ? [...boxAt(month - 1), 0, 1, DEEP()] : [W / 2, HY, 0, 1, 0], beside = () => [W / 2 + Math.min(A * 1.25, W * .32), HY, 0, 1, 0];
const sink = (key, d, ms = 170) => { const a = loc[key][4] || 0; return tween(calm ? 1 : ms, t => { loc[key][4] = lerp(a, d, ease(t)); }); };
const hop = async (key, to, ms = 750, h = V * .16) => { const a = loc[key]; if (a[4]) await sink(key, 0, 110); await tween(calm ? 1 : ms, t => { loc[key] = [lerp(a[0], to[0], t), lerp(a[1], to[1], t) - Math.sin(t * Math.PI) * h, 0, t > .9 ? .85 : 1.06, 0]; }); loc[key] = [to[0], to[1], 0, 1, 0]; if (to[4]) await sink(key, to[4]); };
const startGame = async () => { game = 1; say(null); await wait(250); fr.classList.remove('wave', 'early'); nextBox(); };
// she leaps to the next box, he has to be dragged after her from wherever he is
let dragged = false; const taunt = () => month === 0 ? 'Catch me!' : month === M.length - 1 ? 'Last box, I promise!' : ['Too slow!', 'Over here!', 'Almost had me!'][(month - 1) % 3];
const nextBox = async () => {
  game = 1; load(month); await hop('f', [...boxAt(month), 0, 1, DEEP()], 800, V * (month ? .2 : .12));
  game = 2; boxes[month].classList.add('hot'); mk.classList.add('grab'); mk.tabIndex = 0; mk.setAttribute('role', 'button'); mk.setAttribute('aria-label', `Bring the monkey to ${M[month].name}`); say(fr, taunt());
};
const arrive = async () => {
  game = 1; dragged = true; mk.classList.remove('grab', 'held'); boxes[month].classList.remove('hot'); const b = boxAt(month), under = A * 1.6, last = month === M.length - 1; if (!loc.m) loc.m = home();
  say(fr, 'Eek!'); await wait(260); say(null); sink('f', under, 260); // she ducks down into the box, he dives in after her
  await hop('m', [...b, 0, 1, 0], 380, A * .5); await sink('m', under, 260);
  await walk(month, b); boxes[month].classList.add('done'); boxes[month].setAttribute('aria-label', `See ${M[month].name} again`);
  if (last) { month++; return finish(); }
  month++; nextBox(); await wait(420); sink('m', DEEP(), 260); // she is already away when he pops up
};
const replay = async i => { const g0 = game; game = 1; mk.classList.remove('grab'); say(null); await walk(i, boxAt(i)); game = g0; if (g0 === 2) mk.classList.add('grab'); };
let grab = null; const reach = () => boxes[1] ? boxes[1].offsetLeft - boxes[0].offsetLeft : W;
mk.addEventListener('pointerdown', e => { if (game !== 2 || e.button) return; e.preventDefault(); mk.setPointerCapture(e.pointerId); const o = S[4].offsetTop - scrollY; { const p = home(); loc.m = [p[0], p[1] + p[4], 0, 1, 0]; } grab = [loc.m[0] - e.clientX, loc.m[1] + o - e.clientY, e.clientX, e.clientY]; mk.classList.add('held'); if (talker === mk) say(null); });
mk.addEventListener('pointermove', e => { if (!grab) return; if (Math.hypot(e.clientX - grab[2], e.clientY - grab[3]) > 6) dragged = true; const o = S[4].offsetTop - scrollY; loc.m = [cl(e.clientX + grab[0], A * .3, W - A * .3), cl(e.clientY + grab[1] - o, A * .8, V), cl((e.movementX || 0) * 1.5, -18, 18)]; near = Math.abs(loc.m[0] - loc.f[0]) < Math.min(A, reach() * .55) && Math.abs(loc.m[1] - loc.f[1]) < A * 1.25; });
const drop = e => { if (!grab) return; const still = Math.hypot(e.clientX - grab[2], e.clientY - grab[3]) < 6; grab = null; mk.classList.remove('held'); if (near && e.type === 'pointerup') { near = false; return arrive(); } near = false; game = 1; hop('m', home(), 420, 20).then(() => { game = 2; if (!still) say(fr, 'Missed me!'); }); };
mk.addEventListener('pointerup', drop); mk.addEventListener('pointercancel', drop);
mk.addEventListener('keydown', e => { if (game === 2 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); arrive(); } });
// she jumps from the last box down onto the hill, he leaps after her and that is where he catches her
const hill = k => [W / 2 + A * (k === 'f' ? .5 : -.5), top5 - top4 + V * .775, 0, 1, 0];
const finish = async () => {
  mk.tabIndex = -1; S[5].hidden = false; layout(); fr.classList.remove('hug'); const jump = hop('f', hill('f'), 1800, V * .35); go(top5, 1900);
  await wait(260); const leap = hop('m', hill('m'), 1750, V * .35); await jump; await leap; // he is right behind her
  fr.classList.add('hug'); mk.classList.add('hug'); say(mk, 'Got you!'); await wait(1500); say(null); S[5].classList.add('caught'); game = 3; loc.f = hill('f'); loc.m = hill('m');
};

/* ---------- platformer walk ---------- */
const skies = [['#ff8a6f', '#ffd29a', '#e86a6f', '#b84a68', '#2a8a66', '#1b6450'], ['#3aa7a0', '#d6f0c0', '#58b59a', '#2c8577', '#8a5a3c', '#66402f'], ['#7a3b7f', '#ff9c78', '#a44b7e', '#6c2f66', '#d0693e', '#9c4630'], ['#4a5fa8', '#e8b7c8', '#7a78b8', '#525593', '#3a7a66', '#27594c'], ['#2a1145', '#a83262', '#5c2060', '#3f1650', '#f3e4e4', '#cfb4c4']];
const blank = (i, k) => { const s = skies[i % 5], q = k % 3, H = q === 1 ? 300 : 460; return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${H}" viewBox="0 0 400 ${H}"><rect width="400" height="460" fill="${s[1]}"/><circle cx="${120 + q * 80}" cy="110" r="52" fill="#fff4cf"/><path d="M0 190Q120 110 230 190T400 170V460H0Z" fill="${s[2]}"/><path d="M0 240Q140 190 260 240T400 230V460H0Z" fill="${s[3]}"/></svg>`); };
const list = i => { const p = M[i].photos, n = M[i].name.toLowerCase(); return typeof p === 'number' ? Array.from({ length: p }, (_, k) => ({ any: `photos/${n}-${k + 1}` })) : p.map(o => typeof o === 'string' ? { src: o } : o); };
const cache = {}; const load = i => cache[i] ||= Promise.all(list(i).map((o, k) => new Promise(ok => { // ready as soon as the size is known, the picture itself may still be arriving
  const im = new Image(), tries = o.any ? ['jpg', 'jpeg', 'png', 'webp', 'JPG'].map(x => `${o.any}.${x}`) : o.src ? [o.src] : []; im.alt = o.caption || `${M[i].name} photo ${k + 1}`; im.draggable = false; im.decoding = 'async';
  const next = () => im.src = tries.shift() || blank(i, k); im.onerror = next; next(); const look = setInterval(() => { if (im.naturalWidth) { clearInterval(look); ok({ im, cap: o.caption || '', r: cl(im.naturalWidth / im.naturalHeight, .68, 1.6) }); } }, 40);
})));
let wm, wf, paused = false, skip = false;
$('pz').onclick = () => { paused = !paused; $('pz').textContent = paused ? 'Play' : 'Pause'; for (const e of [wm, wf]) e.classList.toggle('walk', !paused); }; $('sk').onclick = () => skip = true;
const hills = (h, amp, step, c) => { const w = innerWidth + step * 2; let d = `M0 ${h}V${amp}`; for (let x = 0, n = 0; x < w; x += step, n++) d += `Q${x + step / 2} ${n % 2 ? amp * 1.7 : -amp * .7} ${x + step} ${amp}`; return `<svg class="l" width="${w + step}" height="${h}" style="overflow:visible"><path d="${d}V${h}Z" fill="${c}"/></svg>`; };
const walk = async (i, b) => {
  const P = await load(i), w = $('walk'), s = skies[i % 5], VW = innerWidth, VH = innerHeight; w.style.background = `linear-gradient(${s[0]},${s[1]} 75%)`; $('wt').textContent = M[i].name; paused = skip = false; $('pz').textContent = 'Pause';
  const ox = b[0], oy = b[1] + S[4].offsetTop - scrollY; w.style.clipPath = `circle(0 at ${ox}px ${oy}px)`; w.style.display = 'block'; const a = cl(VH * .17, 84, 128);
  const gy = VH * .8, near = VH - gy, maxH = Math.max(120, gy - a * 1.5 - VH * .1 - 58), maxW = Math.min(VW * .78, 560), gap = Math.max(VW * .3, 230), mids = [], segs = [];
  $('sun').innerHTML = `<svg class="l" width="${VW}" height="${VH}"><circle cx="${VW * .72}" cy="${VH * .34}" r="${VH * .13}" fill="#fff4cf" opacity=".8"/></svg>`; $('far').innerHTML = hills(VH * .5, VH * .09, 340, s[2]); $('mid').innerHTML = hills(VH * .36, VH * .06, 230, s[3]);
  $('gr').style.cssText = `height:${near + 2}px;background:linear-gradient(${s[4]} 14px,${s[5]} 14px)`; seed = 5 + i;
  // one segment per photo, drawn only while it is near, so forty photos cost no more than three
  let x = 0; P.forEach((p, k) => {
    const ph = Math.min(maxH, maxW / p.r), pw = ph * p.r, from = x, mid = k ? from + gap / 2 + pw / 2 : VW * 1.02, last = k === P.length - 1, to = mid + pw / 2 + (last ? VW * 2 : gap / 2), L = to - from, m = mid - from, ry = VH * .1 - 4; x = to; mids.push(mid);
    let tufts = ''; for (let q = 20; q < L - 20; q += 70 + rnd() * 120) tufts += `<path d="M${q} 5q-3-16-10-20 12 4 14 18 1-14 10-20-2 12-6 22Z" fill="${s[4]}"/><ellipse cx="${q + 40}" cy="${40 + rnd() * near * .5}" rx="${8 + rnd() * 16}" ry="5" fill="#0002"/>`;
    const e = document.createElement('div'); e.className = 'seg'; e.style.cssText = `left:${from}px;width:${L}px`;
    e.innerHTML = `<svg class="l" style="overflow:visible" width="${L}" height="${VH}"><path d="M0 ${VH * .085}Q${m / 2} ${VH * .13} ${m} ${ry}Q${(m + L) / 2} ${VH * .13} ${L} ${VH * .085}" fill="none" stroke="${s[5]}" stroke-width="4"/><g transform="translate(0 ${gy})">${tufts}</g></svg>`;
    const f = document.createElement('div'); f.className = 'pol'; f.style.cssText = `left:${m - pw / 2 - 10}px;top:${VH * .1 + (k % 2) * 10}px;width:${pw + 20}px;--r:${k % 2 ? 1.5 : -1.5}deg`; p.im.style.height = ph + 'px'; f.append(p.im); if (p.cap) { const t = document.createElement('p'); t.textContent = p.cap; f.append(t); } e.append(f);
    e.style.display = 'none'; segs.push([from, to, e]); $('world').append(e);
  });
  const end = mids.at(-1) + VW * .95, cull = cam => { for (const [p, q, e] of segs) { const v = q > cam - VW && p < cam + VW * 2 ? '' : 'none'; if (e.style.display !== v) e.style.display = v; } }; cull(0);
  wm = actor(monkey, 'monkey walk chase', w); wf = actor(frog, 'frog walk flee', w); const wide = Math.min(a * 1.15, VW / 2 - a * .56); const R = Math.hypot(VW, VH);
  await tween(calm ? 1 : 650, t => w.style.clipPath = `circle(${ease(t) * R}px at ${ox}px ${oy}px)`); w.style.clipPath = '';
  await new Promise(done => { let X = -a, last = performance.now(); const f = n => { const dt = Math.min(.05, (n - last) / 1000); last = n; if (!paused) { X += dt * cl(VW * .25, 190, 400); }
    const cam = cl(X - VW / 2, 0, end - VW / 2); $('world').style.transform = `translate(${-cam}px)`; $('mid').style.transform = `translate(${-(cam * .45 % 460)}px)`; $('far').style.transform = `translate(${-(cam * .2 % 680)}px)`; cull(cam);
    const lead = wide * (.86 + .14 * Math.sin(X / 170)), xm = X - lead, xf = X + lead, st = (e, q) => e.style.transform = `translate(${q - cam}px,${gy + 5}px)`; st(wm, xm); st(wf, xf);
    X > end + a || skip ? done() : requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const cx = skip ? VW / 2 : VW * .9; await tween(calm ? 1 : 600, t => w.style.clipPath = `circle(${(1 - ease(t)) * R}px at ${lerp(cx, ox, t)}px ${lerp(gy, oy, t)}px)`);
  w.style.display = 'none'; wm.remove(); wf.remove(); $('world').innerHTML = $('mid').innerHTML = $('far').innerHTML = '';
};

/* ---------- 5. together ---------- */
$('ft').textContent = C.finaleTitle; $('fx').textContent = C.finaleText;
$('hearts').innerHTML = Array.from({ length: 9 }, (_, i) => `<div class="ht" style="left:${46 + (i * 7) % 9}%;top:64%;--x:${(i * 53 % 240) - 120}px;animation-delay:${i * .5}s"></div>`).join('');
$('again').onclick = () => go(0, 1800);

/* ---------- scrolling, sky, transitions ---------- */
let gliding = false;
const go = (y, ms = 1100) => { if (calm) return scrollTo(0, y); const a = scrollY; gliding = true; let stop = false; const c = () => stop = true; addEventListener('wheel', c, { once: true, passive: true }); addEventListener('touchstart', c, { once: true, passive: true }); return tween(ms, t => { if (!stop) scrollTo(0, lerp(a, y, ease(t))); }).then(() => { gliding = false; removeEventListener('wheel', c); removeEventListener('touchstart', c); }); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => `rgb(${hex(a).map((v, i) => lerp(v, hex(b)[i], t) | 0)})`;
const sk = [['#210b30', '#7a2150'], ['#1d0b33', '#8c2456'], ['#0a3a3a', '#0f5a4c'], ['#5a2d72', '#f58f7c'], ['#ff9d80', '#ffe3ad']];
let key = '';
const frame = () => {
  requestAnimationFrame(frame); const y = scrollY, o3 = S[3].offsetTop - y;
  // sky: stops at the start of each section, held through the long path
  const st = [[0, 0]]; if (opened) { st.push([S[2].offsetTop, 1], [top3, 2]); if (pathOn) st.push([top4 - V, 2], [top4, 3]); if (!S[5].hidden) st.push([top5, 4]); }
  let k = 0; while (k < st.length - 1 && y >= st[k + 1][0]) k++; const n = st[Math.min(k + 1, st.length - 1)], c = st[k], t = n[0] > c[0] ? cl((y - c[0]) / (n[0] - c[0])) : 0, kk = c[1] + '-' + n[1] + '-' + t.toFixed(3);
  if (kk !== key) { key = kk; $('sky').style.background = `linear-gradient(${mix(sk[c[1]][0], sk[n[1]][0], t)},${mix(sk[c[1]][1], sk[n[1]][1], t)})`; 
    const inWipe = opened && n[1] !== c[1] && c[1] > 0; const q = inWipe ? cl(1.35 - Math.abs(t - .5) * 2.8) : 0; for (const [e, s] of [['wl', -1], ['wr', 1]]) { $(e).style.visibility = q ? 'visible' : 'hidden'; $(e).style.transform = `translateX(${s * (1 - ease(q)) * 104}%)`; } }
  if (opened && y < top3) { const u = cl((y - S[2].offsetTop) / V); S[2].children[2].style.transform = u ? `translateY(${u * V * .35}px) scale(${1 - u * .25})` : ''; }
  $('mini').classList.toggle('low', W < 1000 && pathOn && y > top3 + 60 && y < top4 - V * .7); // out of the way of the letters on small screens
  $('mini').classList.toggle('on', taped && y > S[2].offsetTop + V * .4);
  if (!opened) return;
  if (!intro && y > top3 - V * .06) startIntro();
  // monkey
  let m, s = 1; const grow = Y => 1 + .3 * cl((Y - V) / (V * .5)); // they get a little bigger on the hill
  if (intro === 1) m = loc3 ? [loc3[0], loc3[1] + o3, loc3[2], loc3[3]] : [W / 2, HY + o3];
  else if (intro === 2) { if (y < top4 - V || y < top3) m = [pathX(y - top3 + HY), y < top3 ? HY + o3 : HY]; else { const o4 = top4 - y; m = [W / 2, HY]; if (loc.m) { const q = cl(1 - o4 / V), z = ease(q); m = [lerp(W / 2, loc.m[0], z), lerp(HY, loc.m[1], z) + Math.min(0, o4), loc.m[2] || 0, loc.m[3] || 1, (loc.m[4] || 0) * cl(q * 10 - 9)]; } } }
  if (m) { if (loc.m) s = grow(loc.m[1]); put(mk, m[0], m[1], m[2] || 0, s, m[3] || 1, m[4] || 0); pos.set(mk, [m[0], m[1], s]); if (!grab && intro === 2 && game === 0) mk.classList.toggle('walk', Math.abs(y - lastY) > .6 && y > top3 && y < top4); else if (game) mk.classList.remove('walk'); }
  if (frogIn && loc.f) { const [fx, fy, , q = 1, dp = 0] = loc.f, k = grow(fy); put(fr, fx, fy + top4 - y, 0, k, q || 1, dp); pos.set(fr, [fx, fy + top4 - y + dp, k]); }
  if (pathOn) { const my = y - top3 + HY; $('clear').style.height = Math.max(HY, my) + 'px'; cards.forEach((e, i) => { if (!e.classList.contains('seen') && my + V * .36 > tops[i]) { e.classList.add('seen'); } }); if (talker === mk && !game && my > HY + 60) say(null); if (!game && y > top4 - 4) startGame(); }
  { const p = pos.get(mk), on = game === 2 && !dragged && p; $('drag').classList.toggle('on', !!on); if (on) $('drag').style.transform = `translate(${p[0] + A * .52}px,${p[1] - A * .86}px)`; }
  bubble(); dir = y > lastY ? 1 : y < lastY ? -1 : dir; if (y !== lastY) still0 = performance.now(); lastY = y;
  // settle: never rest halfway between two sections
  if (!gliding && !touching && still0 && performance.now() - still0 > 170) { still0 = 0; const z = [[0, S[2].offsetTop], [S[2].offsetTop, top3]]; if (pathOn) z.push([top4 - V, top4]); if (!S[5].hidden) z.push([top4, top5]); for (const [a, b] of z) if (y > a + 3 && y < b - 3) { const f = (y - a) / (b - a); go(dir > 0 ? (f > .08 ? b : a) : (f < .92 ? a : b), 750); break; } }
};
// on the path, the wheel and keys set a goal and the monkey walks there no faster than his top speed
let walkTo = null, walkAt = 0, walkV = 0;
const stroll = d => {
  const lo = top3, hi = top4 - V, y = scrollY; if (!pathOn || gliding || y < lo - 1 || y > hi + 1 || (d < 0 && y <= lo + 1) || (d > 0 && y >= hi - 1)) return false;
  const fresh = walkTo === null; if (fresh) { walkTo = walkAt = y; walkV = 0; } if ((walkTo - walkAt) * d < 0) walkTo = walkAt;
  walkTo = cl(cl(walkTo + d, walkAt - V * .3, walkAt + V * .3), lo, hi); if (!fresh) return true;
  let last = performance.now(); const step = n => {
    const dt = Math.min(.05, Math.max(0, n - last) / 1000), max = V * (C.monkeySpeed || .45), gap = walkTo - walkAt; last = n;
    if (Math.abs(scrollY - walkAt) > 4 || Math.abs(gap) < .5) { walkTo = null; return; }
    walkV = lerp(walkV, cl(gap * 5, -max, max), Math.min(1, dt * 9)); const mv = walkV * dt; walkAt = Math.abs(mv) > Math.abs(gap) ? walkTo : walkAt + mv; scrollTo(0, walkAt); requestAnimationFrame(step);
  }; requestAnimationFrame(step); return true;
};
addEventListener('wheel', e => { if (!e.ctrlKey && Math.abs(e.deltaY) > Math.abs(e.deltaX) && stroll(e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? V : 1))) e.preventDefault(); }, { passive: false });
addEventListener('keydown', e => { const d = { ArrowDown: 90, ArrowUp: -90, PageDown: V * .3, PageUp: -V * .3, ' ': e.shiftKey ? -V * .3 : V * .3 }[e.key]; if (d && !e.target.closest?.('button,[tabindex]') && stroll(d)) e.preventDefault(); });
let lastY = 0, dir = 1, still0 = 0, touching = false;
addEventListener('touchstart', () => touching = true, { passive: true }); for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => { touching = false; still0 = performance.now(); }, { passive: true });
function layout() {
  W = document.documentElement.clientWidth; V = $('vp').offsetHeight; A = mk.offsetWidth; HY = Math.max(V * .36, A * 1.35 + 78); $('br3').style.top = $('br4').style.top = HY + 'px';
  if (S[3].hidden === false) { if (pathOn) buildPath(); sideArt(); }
  top3 = S[3].offsetTop; top4 = S[4].offsetTop; top5 = S[5].offsetTop; $('vine').style.top = -V * .2 + 'px';
  if (pathOn && !game) loc.f = beside();
  if (game === 2) { loc.f = [...boxAt(month), 0, 1, DEEP()]; loc.m = month ? home() : null; }
  if (game === 3) { loc.f = hill('f'); loc.m = hill('m'); }
  D = Math.min(1.5, devicePixelRatio || 1); cv.width = W * D; cv.height = V * D; g.scale(D, D); if (calm || !opening) still(); key = '';
}
let rw = 0, rh = 0; const onSize = () => { const w = innerWidth, h = $('vp').offsetHeight; if (w === rw && h === rh) return; const part = scrollY >= top5 && !S[5].hidden && opened ? 5 : pathOn && scrollY >= top4 - 5 ? 4 : 0; rw = w; rh = h; layout(); if (part) scrollTo(0, part === 5 ? top5 : top4); };
history.scrollRestoration = 'manual'; onSize(); addEventListener('resize', onSize); document.fonts?.ready.then(layout);
requestAnimationFrame(frame); if (!calm) requestAnimationFrame(fire);
}
