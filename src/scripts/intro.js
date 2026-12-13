// =====================================================================
//  OPENING: robot 3D (light & dark mode ikut tema).
//  Urutan:
//   1. Robot berdiri (kepala sampai setengah badan), mata menyala,
//      kepala & badan menoleh mengikuti mouse.
//   2. Klik / tap → robot melambai, berbalik, lalu duduk di kursi.
//   3. Robot mengetik kode panjang, lalu kamera mendekat ke keyboard
//      saat tangan robot menekan tombol Enter.
//   4. Layar komputer menampilkan halaman "Creativity in every frame",
//      kamera mendekat (bingkai PC tetap terlihat), lalu halaman asli muncul.
//  Tampil sekali per sesi.
// =====================================================================
import { createKit, drawRobot, chain, T, RX, RY, persp, lookAt, mix, MAT } from './robot-core.js';

const el = document.getElementById('intro');
const root = document.documentElement;

(() => {
  if (!el) return;
  const canvas = el.querySelector('canvas');
  let seen = false;
  try { seen = sessionStorage.getItem('intro-seen') === '1'; } catch (e) {}
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = !seen && !reduce && canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) { el.remove(); return; } // pakai loader nama biasa

  // Opening aktif: loader nama disembunyikan, halaman dikunci dulu
  window.__intro = true;
  document.getElementById('loader')?.classList.add('gone');
  root.classList.add('intro-on');
  el.classList.add('ready');

  const kit = createKit(gl);
  const { U, group, draw, texture } = kit;
  const { FURN, GLASS, METAL, SCREEN } = MAT;
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);

  /* ---------- Meja, kursi, komputer (muncul pelan saat robot duduk) ---------- */
  const chair = group([
    { size: [0.8, 0.12, 0.75], e: [0.3, 0.5], at: [0, -1.27, 0], mat: FURN },
    { size: [0.75, 0.75, 0.1], e: [0.4, 0.5], at: [0, -0.35, -0.72], rot: [-0.12, 0, 0], mat: FURN },
    { size: [0.08, 0.5, 0.08], e: [0.2, 1], at: [0, -1.85, 0], mat: METAL },
    { size: [0.7, 0.06, 0.7], e: [0.3, 1], at: [0, -2.38, 0], mat: METAL },
  ]);
  const deskB = group([
    { size: [1.3, 0.07, 2.3], e: [0.2, 0.3], at: [0, 0, 0], mat: FURN },
    { size: [0.07, 1.2, 0.07], e: [0.2, 1], at: [-0.95, -1.25, 1.9], mat: METAL },
    { size: [0.07, 1.2, 0.07], e: [0.2, 1], at: [-0.95, -1.25, -1.9], mat: METAL },
    { size: [0.07, 1.2, 0.07], e: [0.2, 1], at: [0.95, -1.25, 1.9], mat: METAL },
    { size: [0.07, 1.2, 0.07], e: [0.2, 1], at: [0.95, -1.25, -1.9], mat: METAL },
    { size: [0.38, 0.03, 1.02], e: [0.15, 0.2], at: [0.55, 0.07, 0], mat: METAL },      // badan keyboard
    { size: [0.13, 0.05, 0.09], e: [0.6, 0.7], at: [0.62, 0.09, -1.34], mat: GLASS }, // mouse di samping keyboard
    { size: [0.08, 0.5, 0.08], e: [0.2, 1], at: [-0.9, 0.5, 0], mat: METAL },
    { size: [0.3, 0.03, 0.3], e: [0.3, 1], at: [-0.9, 0.05, 0], mat: METAL },
    { size: [0.06, 0.86, 1.44], e: [0.2, 0.12], at: [-0.8, 1.42, 0], mat: GLASS },
  ]);
  const screenB = group([{ size: [1.28, 0.74, 0], plane: true, at: [0, 0, 0], mat: SCREEN }]);
  const kbTop = group([{ size: [1.0, 0.36, 0], plane: true, at: [0, 0, 0], mat: SCREEN }]); // permukaan tombol keyboard
  const deskBM = chain(T(-2.2, -0.22, -0.2), RY(-0.6));
  const scrBM = chain(deskBM, T(-0.735, 1.42, 0), RY(Math.PI / 2));
  const SC = [scrBM[12], scrBM[13], scrBM[14]];          // titik tengah layar
  const SN = [scrBM[8], scrBM[9], scrBM[10]];            // arah hadap layar
  const kbM = chain(deskBM, T(0.55, 0.102, 0), RY(-Math.PI / 2), RX(-Math.PI / 2)); // tombol-tombol di atas keyboard

  /* ---------- Gambar keyboard: angka, huruf, simbol, Enter ---------- */
  const kb = document.createElement('canvas');
  kb.width = 1400; kb.height = 504;
  const kx = kb.getContext('2d');
  const texKB = texture(kb);
  // Susunan keyboard standar (seperti laptop): [tulisan, lebar]
  const ROWS = [
    [['esc', 1.4], ['F1'], ['F2'], ['F3'], ['F4'], ['F5'], ['F6'], ['F7'], ['F8'], ['F9'], ['F10'], ['F11'], ['F12'], ['⏻', 1.1]],
    [['`'], ['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], ['-'], ['='], ['delete', 1.7]],
    [['tab', 1.5], ['Q'], ['W'], ['E'], ['R'], ['T'], ['Y'], ['U'], ['I'], ['O'], ['P'], ['['], [']'], ['\\', 1.2]],
    [['caps', 1.8], ['A'], ['S'], ['D'], ['F'], ['G'], ['H'], ['J'], ['K'], ['L'], [';'], ["'"], ['enter ↵', 1.9]],
    [['shift', 2.3], ['Z'], ['X'], ['C'], ['V'], ['B'], ['N'], ['M'], [','], ['.'], ['/'], ['shift', 2.4]],
    [['fn'], ['ctrl'], ['opt'], ['cmd', 1.3], ['', 5.4], ['cmd', 1.3], ['opt'], ['◀'], ['▲▼'], ['▶']],
  ];
  let enterBox = [0, 0, 0, 0];
  const drawKB = (pressed) => {
    const W = 1400, H = 504, pad = 22, gap = 8, rowH = (H - pad * 2 - gap * 5) / 6;
    kx.save(); kx.translate(W, H); kx.rotate(Math.PI); // diputar supaya huruf menghadap robot
    kx.fillStyle = '#211c2b'; kx.fillRect(0, 0, W, H);
    ROWS.forEach((row, r) => {
      const units = row.reduce((n, [, w = 1]) => n + w, 0);
      const unit = (W - pad * 2 - gap * (row.length - 1)) / units;
      let x = pad;
      const y = pad + r * (rowH + gap);
      row.forEach(([label, w = 1]) => {
        const kw = unit * w;
        const enter = label.startsWith('enter');
        if (enter) enterBox = [W - (x + kw / 2), H - (y + rowH / 2), kw, rowH];
        const down = enter && pressed ? 4 : 0;
        kx.fillStyle = enter ? (pressed ? '#7a1f86' : '#5a2a8c') : '#15121c';      // bayangan tombol
        kx.beginPath(); kx.roundRect(x, y + 4, kw, rowH - 2, 9); kx.fill();
        const gr = kx.createLinearGradient(0, y, 0, y + rowH);
        if (enter) { gr.addColorStop(0, pressed ? '#ffd1fb' : '#f0abfc'); gr.addColorStop(1, pressed ? '#e879f9' : '#a855f7'); }
        else { gr.addColorStop(0, '#3a3446'); gr.addColorStop(1, '#2b2635'); }
        kx.fillStyle = gr;
        kx.beginPath(); kx.roundRect(x, y + down, kw, rowH - 5, 9); kx.fill();
        kx.fillStyle = enter ? '#2a0f3a' : '#c9c2dc';
        kx.font = `${label.length > 2 ? 600 : 700} ${label.length > 3 ? 18 : label.length > 1 ? 20 : 26}px "DM Sans", sans-serif`;
        kx.textAlign = 'center'; kx.textBaseline = 'middle';
        kx.fillText(label, x + kw / 2, y + rowH / 2 - 3 + down);
        x += kw + gap;
      });
    });
    kx.restore();
    texKB.update(kb);
  };
  drawKB(false);
  // posisi tombol Enter di dunia 3D (dari gambar keyboard)
  const kbPoint = (px, py) => { const x = (2 * px) / 1400 - 1, y = 1 - (2 * py) / 504; const p = [x * 1.0, y * 0.36, 0]; return [0, 1, 2].map((i) => kbM[i] * p[0] + kbM[4 + i] * p[1] + kbM[8 + i] * p[2] + kbM[12 + i]); };

  /* ---------- Isi layar 1: kode yang diketik (huruf besar, terbaca dari jauh) ---------- */
  const code = document.createElement('canvas');
  code.width = 1024; code.height = 640;
  const cx = code.getContext('2d');
  const K = '#c792ea', F = '#82aaff', S = '#c3e88d', N = '#f78c6c', P = '#e8e6f0', C = '#6f6896';
  const LINES = [
    [[K, 'const '], [F, 'ocha'], [P, ' = {']],
    [[P, '  name: '], [S, "'Ocha Della'"], [P, ',']],
    [[P, '  role: ['], [S, "'Designer'"], [P, ', '], [S, "'UI/UX'"], [P, ', '], [S, "'Frontend'"], [P, '],']],
    [[P, '  stack: ['], [S, "'Astro'"], [P, ', '], [S, "'Figma'"], [P, ', '], [S, "'Laravel'"], [P, '],']],
    [[P, '  coffee: '], [N, 'Infinity'], [P, ',']],
    [[P, '};']],
    [[P, '']],
    [[K, 'function '], [F, 'buildPortfolio'], [P, '() {']],
    [[P, '  '], [K, 'const '], [P, 'ideas = '], [F, 'sketch'], [P, '(ocha);']],
    [[P, '  '], [K, 'const '], [P, 'design = '], [F, 'figma'], [P, '(ideas);']],
    [[P, '  '], [K, 'const '], [P, 'site = '], [F, 'code'], [P, '(design);']],
    [[P, '  '], [K, 'return '], [F, 'launch'], [P, '(site);']],
    [[P, '}']],
    [[P, '']],
    [[F, 'buildPortfolio'], [P, '(); '], [C, '// ↵ Enter']],
  ];
  const totalChars = LINES.reduce((n, l) => n + l.reduce((m, [, s]) => m + s.length, 0) + 1, 0);
  const texCode = texture(code);
  let typed = -1, kbPressed = 0, lastKey = 0;
  const drawCode = (n) => {
    cx.fillStyle = '#17112b'; cx.fillRect(0, 0, 1024, 640);
    cx.font = '34px monospace';
    let left = n, line = 0;
    // hitung baris yang sedang diketik, supaya layar ikut menggulung
    for (let i = 0, c = n; i < LINES.length; i++) { const len = LINES[i].reduce((m, [, s]) => m + s.length, 0) + 1; if (c >= len) { c -= len; line = i + 1; } else { line = i; break; } }
    const scroll = Math.max(0, line - 10) * 46;
    let y = 110 - scroll;
    LINES.forEach((ln, i) => {
      if (y > 20 && y < 660) { cx.fillStyle = '#4e4775'; cx.fillText(String(i + 1).padStart(2, ' '), 20, y); }
      let x = 88;
      for (const [col, s] of ln) {
        if (left <= 0) break;
        const part = s.slice(0, left); left -= part.length;
        cx.fillStyle = col; cx.fillText(part, x, y); x += cx.measureText(part).width;
      }
      if (left > 0) left -= 1;
      else if (left === 0) { if (Math.floor(performance.now() / 300) % 2) { cx.fillStyle = '#f0abfc'; cx.fillRect(x + 3, y - 28, 4, 36); } left = -1; }
      y += 46;
    });
    cx.fillStyle = '#231a40'; cx.fillRect(0, 0, 1024, 52);
    ['#ff6b8b', '#ffc46b', '#6bffb0'].forEach((c, i) => { cx.fillStyle = c; cx.beginPath(); cx.arc(32 + i * 28, 26, 9, 0, 7); cx.fill(); });
    cx.fillStyle = '#a99fd0'; cx.font = '24px monospace'; cx.fillText('portfolio.js', 130, 34);
    texCode.update(code);
  };
  drawCode(0);

  /* ---------- Isi layar: tiruan halaman "Creativity in every frame" ---------- */
  const site = document.createElement('canvas');
  site.width = 1600; site.height = 1000;
  const texSite = texture(site);
  const drawSite = () => {
    const c = site.getContext('2d'), W = 1600, H = 1000;
    const cs = getComputedStyle(root);
    const v = (n) => cs.getPropertyValue(n).trim();
    const [bg, ink, muted, p, s, t] = [v('--bg'), v('--ink'), v('--muted'), v('--p'), v('--s'), v('--t')];
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const g = c.createRadialGradient(W * 0.5, H * 0.55, 0, W * 0.5, H * 0.55, W * 0.45);
    g.addColorStop(0, p + '55'); g.addColorStop(1, p + '00');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    // navbar
    c.fillStyle = ink; c.font = '800 34px "Inter Tight", sans-serif'; c.textAlign = 'left'; c.fillText('ocha', 90, 82);
    c.fillStyle = s; c.fillText('.', 90 + c.measureText('ocha').width, 82);
    c.textAlign = 'center';
    c.strokeStyle = ink + '33'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(560, 44, 480, 56, 28); c.stroke();
    c.font = '500 20px "DM Sans", sans-serif'; c.fillStyle = muted;
    ['Home', 'Tentang', 'Perjalanan', 'Karya', 'Kontak'].forEach((w, i) => c.fillText(w, 620 + i * 90, 79));
    const btn = c.createLinearGradient(1330, 0, 1510, 0); btn.addColorStop(0, s); btn.addColorStop(1, p);
    c.fillStyle = btn; c.beginPath(); c.roundRect(1330, 44, 180, 56, 28); c.fill();
    c.fillStyle = '#fff'; c.font = '600 20px "DM Sans", sans-serif'; c.fillText('Work with me ↗', 1420, 79);
    // label peran
    c.font = '500 20px "DM Sans", sans-serif';
    [['Graphic Designer', 610], ['UI/UX Designer', 800], ['Frontend Developer', 1000]].forEach(([w, x]) => {
      c.strokeStyle = ink + '30'; c.beginPath(); c.roundRect(x - 88, 200, 176, 46, 23); c.stroke();
      c.fillStyle = ink; c.fillText(w, x, 230);
    });
    // judul besar
    c.fillStyle = ink; c.font = '800 168px "Inter Tight", sans-serif';
    c.fillText('Creativity in', W / 2, 440);
    const tg = c.createLinearGradient(380, 0, 1220, 0); tg.addColorStop(0, s); tg.addColorStop(0.55, p); tg.addColorStop(1, t);
    c.fillStyle = tg; c.font = 'italic 190px "Instrument Serif", serif';
    c.fillText('every frame.', W / 2, 610);
    c.fillStyle = muted; c.font = '400 26px "DM Sans", sans-serif';
    c.fillText('Ada yang kugambar, ada yang kurancang, ada yang kubangun', W / 2, 700);
    c.fillText('sampai bernapas. Selebihnya, temukan sendiri.', W / 2, 740);
    c.fillStyle = btn; c.beginPath(); c.roundRect(595, 800, 200, 62, 31); c.fill();
    c.fillStyle = '#fff'; c.font = '600 22px "DM Sans", sans-serif'; c.fillText('Lihat karya ↗', 695, 839);
    c.strokeStyle = ink + '40'; c.beginPath(); c.roundRect(810, 800, 200, 62, 31); c.stroke();
    c.fillStyle = ink; c.fillText('Download CV', 910, 839);
    // deretan logo tools
    const tiles = ['#001E36', '#330000', '#00005B', '#7D2AE8', '#1E1E1E', '#E34F26', '#F7DF1E', '#FF2D20', '#0B1120', '#0065A9'];
    for (let i = 0; i < 16; i++) { c.fillStyle = tiles[i % tiles.length]; c.beginPath(); c.roundRect(20 + i * 100, 930 - i * 3, 76, 76, 16); c.fill(); }
    texSite.update(site);
  };
  drawSite();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(drawSite);

  /* ---------- Kamera ---------- */
  const FOV = (30 * Math.PI) / 180;
  let aspect = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, r.width * dpr); canvas.height = Math.max(1, r.height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    aspect = r.width / Math.max(1, r.height);
    gl.uniformMatrix4fv(U.uProj, false, persp(FOV, aspect, 0.05, 80));
  };
  resize();
  window.addEventListener('resize', resize);

  /* ---------- Suara (dibuat langsung oleh browser, tanpa file audio) ---------- */
  let ac = null, master = null, pad = null;
  const sfx = {
    start() {
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination);
        // musik latar lembut: dua nada rendah yang pelan-pelan muncul
        pad = ac.createGain(); pad.gain.setValueAtTime(0, ac.currentTime); pad.gain.linearRampToValueAtTime(0.06, ac.currentTime + 1.5); pad.connect(master);
        [110, 164.8, 220.5].forEach((f, i) => { const o = ac.createOscillator(); o.type = i === 2 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = i * 6; o.connect(pad); o.start(); o.stop(ac.currentTime + 12); });
      } catch (e) { ac = null; }
    },
    tone(f1, f2, dur, type = 'sine', vol = 0.18, delay = 0) {
      if (!ac) return;
      const t = ac.currentTime + delay, o = ac.createOscillator(), gn = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(gn); gn.connect(master); o.start(t); o.stop(t + dur + 0.05);
    },
    noise(dur, freq, q, vol, sweepTo) {
      if (!ac) return;
      const t = ac.currentTime, len = Math.max(1, Math.floor(ac.sampleRate * dur));
      const buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), gn = ac.createGain();
      src.buffer = buf; bp.type = 'bandpass'; bp.Q.value = q; bp.frequency.setValueAtTime(freq, t);
      if (sweepTo) bp.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
      gn.gain.setValueAtTime(vol, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp); bp.connect(gn); gn.connect(master); src.start(t);
    },
    hello() { this.tone(520, 880, 0.18, 'sine', 0.16); this.tone(700, 1180, 0.22, 'sine', 0.14, 0.17); },
    whoosh(up = false) { this.noise(0.7, up ? 300 : 1400, 0.8, 0.22, up ? 2600 : 250); },
    key() { this.noise(0.035, 2400 + Math.random() * 1800, 1.4, 0.32); this.tone(180 + Math.random() * 60, 90, 0.04, 'triangle', 0.05); },
    enter() { this.noise(0.08, 1300, 1.1, 0.6); this.tone(140, 60, 0.12, 'triangle', 0.22); },
    screenOn() { [523.3, 659.3, 784, 1046.5].forEach((f, i) => this.tone(f, f, 0.5, 'sine', 0.1, i * 0.08)); },
    fadeOut() { if (pad && ac) pad.gain.linearRampToValueAtTime(0, ac.currentTime + 0.9); },
  };
  const played = {};
  const once = (name, fn) => { if (!played[name]) { played[name] = 1; fn(); } };

  /* ---------- Interaksi ---------- */
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  let moved = false;
  window.addEventListener('pointermove', (e) => {
    look.tx = (e.clientX / window.innerWidth) * 2 - 1;
    look.ty = (e.clientY / window.innerHeight) * 2 - 1;
    moved = true;
  }, { passive: true });

  let startGo = 0, done = false;
  const go = () => { if (!startGo) { startGo = performance.now(); el.classList.add('go'); sfx.start(); sfx.hello(); } };
  el.addEventListener('click', go);
  window.addEventListener('keydown', (e) => { if (!done && (e.key === 'Enter' || e.key === ' ')) go(); });

  const finish = () => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('intro-seen', '1'); sessionStorage.setItem('ld-seen', '1'); } catch (e) {}
    el.classList.add('out');
    sfx.fadeOut();
    root.classList.remove('intro-on');
    document.body.classList.remove('is-loading');
    document.body.classList.add('loaded');
    setTimeout(() => el.remove(), 1000);
  };

  /* ---------- Animasi ---------- */
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const span = (g, a, b) => io(clamp((g - a) / (b - a)));
  const lerp3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
  const lerpArms = (a, b, k) => a.map((arm, i) => arm.map((v, j) => mix(v, b[i][j], k)));
  const add = (a, b, k) => a.map((v, i) => v + b[i] * k);
  const born = performance.now();

  // Jadwal (detik sejak diklik)
  const WAVE = [0, 1.2], SIT = [1.2, 2.7], TYPE_T = [2.7, 6.2], TO_KEY = [6.0, 6.7], ENTER = [6.8, 7.35], TO_PC = [7.6, 9.0], END = 9.3;
  const STAND_Y = 1.12;  // tinggi pinggang saat berdiri (duduk = 0)
  const YAW = -1.45;     // arah duduk menghadap komputer

  // Pose lengan: [angkat, buka ke samping, tekuk siku]
  const IDLE = (t) => [[Math.sin(t * 0.9) * 0.06, 0.1, 0.15], [-Math.sin(t * 0.9) * 0.06, 0.1, 0.15]];
  const WAVING = (t) => [[0.4, 2.3 + Math.sin(t * 11) * 0.28, 0.5], [0.05, 0.12, 0.2]];
  const TYPE = [[0.75, -0.45, 0.7], [0.4, -0.55, 1.2]]; // kedua tangan tepat di atas keyboard
  // Kamera
  const far = () => Math.max(1, 1.15 / aspect); // HP: kamera mundur
  const camA = () => { const d = Math.max(6.6, 1.75 / (Math.tan(FOV / 2) * aspect)); return { e: [0, STAND_Y + 1.7, d], l: [0, STAND_Y + 1.6, 0] }; };
  const CB1 = { e: [3.8, 2.4, 14.5], l: [-1.3, 0.0, -0.2] };                            // lihat robot duduk
  const off = [SN[0] * 0.8 - SN[2] * 0.6, 0, SN[2] * 0.8 + SN[0] * 0.6];                 // sedikit menyamping, robot tak menghalangi
  const CBT = { e: add(add(SC, off, 7.2), [0, 1, 0], 1.4), l: add(SC, [0, -1, 0], 0.35) }; // agak jauh: robot & kode terlihat
  const fitD = Math.max(0.82, 1.38 / aspect) / (Math.tan(FOV / 2) * 0.88);             // bingkai PC pas di layar
  const CBF = { e: add(SC, off, fitD), l: SC };
  // Tombol Enter: posisinya diambil dari gambar keyboard
  const keyPos = kbPoint(enterBox[0], enterBox[1]);
  const fwd = [Math.sin(YAW), 0, Math.cos(YAW)], side = [Math.cos(YAW), 0, -Math.sin(YAW)];
  // Kamera dekat keyboard: dari sisi pengetik, agak ke kanan, supaya Enter & tangan robot terlihat
  const kbC = kbPoint(700, 252), toC = (() => { const d = [kbC[0] - keyPos[0], 0, kbC[2] - keyPos[2]]; const l = Math.hypot(...d); return d.map((v) => v / l); })();
  const deskX = [Math.cos(-0.6), 0, Math.sin(0.6)];
  const CK = { e: add(add(add(keyPos, deskX, 0.65), toC, 0.0), [0, 1, 0], 2.8), l: add(keyPos, toC, 0.0) };
  const PRESS = [0.05, -0.4, 1.75]; // tangan kiri robot tepat di atas tombol Enter

  const step = (now) => {
    if (done && !el.isConnected) return;
    requestAnimationFrame(step);
    const t = (now - born) / 1000;
    const g = startGo ? (now - startGo) / 1000 : -1;
    if (startGo && g > END) finish();

    gl.uniform1f(U.uDark, isDark() ? 1 : 0);
    let glow = t < 0.9 ? (Math.sin(t * 40) > 0 ? 1 : 0.25) * clamp(t / 0.3) : 1;
    const bl = (t % 4.2) - 3.9; if (bl > 0) glow *= 1 - Math.sin((bl / 0.3) * Math.PI) * 0.9;
    gl.uniform1f(U.uGlow, glow);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.activeTexture(gl.TEXTURE0); gl.uniform1i(U.uTex, 0);

    // Tahapan (+ suara di tiap perpindahan)
    if (g > SIT[0]) once('sit', () => sfx.whoosh(false));
    if (g > TO_PC[0]) once('zoom', () => sfx.whoosh(true));
    const kWave = g < 0 ? 0 : g < WAVE[1] ? clamp(g / 0.3) * clamp((WAVE[1] - g) / 0.3) : 0;
    const kSit = g < 0 ? 0 : span(g, SIT[0], SIT[1]);
    const kCamT = g < 0 ? 0 : span(g, TYPE_T[0], TYPE_T[0] + 1.3);
    const kKey = g < 0 ? 0 : span(g, TO_KEY[0], TO_KEY[1]);
    const kPC = g < 0 ? 0 : span(g, TO_PC[0], TO_PC[1]);
    const typing = g >= SIT[1] - 0.2 && g < ENTER[0];

    // Mouse (hanya sebelum diklik)
    if (!moved) { look.tx = Math.sin(t * 0.6) * 0.5; look.ty = Math.sin(t * 0.43) * 0.2; }
    look.x += (look.tx - look.x) * 0.08; look.y += (look.ty - look.y) * 0.08;
    const free = 1 - clamp(g / 0.5) * (g >= 0 ? 1 : 0);

    // Kamera: depan robot → lihat robot duduk → agak jauh saat mengetik → dekat keyboard → depan PC
    const A = camA();
    let eye = lerp3(A.e, CB1.e, kSit), at = lerp3(A.l, CB1.l, kSit);
    eye = lerp3(eye, CBT.e, kCamT); at = lerp3(at, CBT.l, kCamT);
    eye = lerp3(eye, CK.e, kKey); at = lerp3(at, CK.l, kKey);
    eye = lerp3(eye, CBF.e, kPC); at = lerp3(at, CBF.l, kPC);
    const fz = mix(far(), 1, Math.max(kCamT, kKey, kPC));
    eye = eye.map((v, i) => at[i] + (v - at[i]) * fz);
    if (g > END - 0.9) { const k = clamp((g - (END - 0.9)) / 0.9); eye = lerp3(eye, at, k * 0.12); } // dorong masuk sedikit
    gl.uniformMatrix4fv(U.uView, false, lookAt(eye, at));
    gl.uniform3fv(U.uCam, eye);

    // Meja, kursi, komputer: muncul pelan saat robot mulai duduk
    const kProps = g < 0 ? 0 : clamp((g - SIT[0]) / 0.9);
    if (kProps > 0) {
      gl.uniform1f(U.uAlpha, kProps);
      gl.depthMask(kProps > 0.98);
      draw(deskB, deskBM);
      draw(chair, RY(mix(0, YAW, kSit)));
      // Layar: kode → (Enter) → halaman website
      let n = 0;
      if (g >= SIT[1] - 0.2) n = Math.floor(((Math.min(g, TYPE_T[1]) - (SIT[1] - 0.2)) / (TYPE_T[1] - SIT[1] + 0.2)) * totalChars);
      if (n > typed && typing && n <= totalChars && now - lastKey > 45) { lastKey = now; sfx.key(); } // bunyi ketikan
      if (n !== typed || typing) { typed = n; drawCode(Math.min(n, totalChars)); }
      const SWITCH = ENTER[1] + 0.35; // layar berganti setelah Enter ditekan
      const showSite = g >= SWITCH;
      if (showSite) once('screen', () => sfx.screenOn());
      const flash = Math.abs(g - SWITCH) < 0.1 ? 0.3 : 1;
      gl.bindTexture(gl.TEXTURE_2D, showSite ? texSite.tex : texCode.tex);
      gl.uniform1f(U.uAlpha, kProps * flash);
      draw(screenB, scrBM);
      gl.depthMask(true);
    }
    gl.uniform1f(U.uAlpha, 1);

    // Robot
    const yaw = mix(look.x * 0.3 * free, YAW, kSit);
    const y = mix(STAND_Y, 0, kSit) + Math.sin(t * 1.3) * 0.04 * (1 - kSit);
    let arms = lerpArms(IDLE(t), WAVING(t), kWave);
    arms = lerpArms(arms, TYPE, clamp((g - SIT[0] - 0.6) / 0.9));
    if (typing) {
      arms[0][2] += Math.sin(t * 17) * 0.07;
      arms[1][2] += Math.sin(t * 17 + 1.7) * 0.07;
    }
    // Tekan Enter: tangan pindah ke atas tombol Enter, terangkat, lalu "tok!"
    let pressed = 0;
    const kMove = g < 0 ? 0 : span(g, TO_KEY[0], TO_KEY[1]) * (1 - span(g, ENTER[1] + 0.3, ENTER[1] + 0.8));
    arms[1] = arms[1].map((v, j) => mix(v, PRESS[j], kMove));
    if (g >= ENTER[0] && g < ENTER[1] + 0.3) {
      const e = (g - ENTER[0]) / (ENTER[1] - ENTER[0]);
      const lift = e < 0.55 ? io(e / 0.55) : 1 - io(clamp((e - 0.55) / 0.2));
      arms[1][2] += lift * 0.45; arms[1][0] += lift * 0.1; // tangan naik lalu turun ke Enter
      if (e > 0.72 && e < 1.4) { pressed = 1; once('enter', () => sfx.enter()); }
    }
    const legsK = kSit;
    drawRobot(kit, {
      root: chain(RY(yaw), T(0, y, 0)),
      headYaw: look.x * 0.75 * free + 0.3 * kSit + (kWave * 0.15),
      headPitch: look.y * 0.32 * free - 0.1 * kSit,
      arms,
      legs: [[1.5 * legsK, 1.45 * legsK, 0.06], [1.5 * legsK, 1.45 * legsK, 0.06]],
    });
    // Keyboard: tombol Enter menyala lebih terang saat ditekan
    if (kProps > 0) {
      if (pressed !== kbPressed) { kbPressed = pressed; drawKB(!!pressed); }
      gl.bindTexture(gl.TEXTURE_2D, texKB.tex);
      gl.uniform1f(U.uAlpha, kProps);
      draw(kbTop, kbM);
      gl.uniform1f(U.uAlpha, 1);
    }
  };
  requestAnimationFrame(step);
})();
