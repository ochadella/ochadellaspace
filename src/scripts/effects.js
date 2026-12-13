// =====================================================================
//  Efek tambahan (versi 2). Berjalan bersama main.js, tanpa library.
// =====================================================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- 1. Efek "cat" di foto: area yang disapu kursor berubah jadi jas almamater, lalu pudar ---------- */
function initPaint() {
  document.querySelectorAll('[data-burst]').forEach((box) => {
    const img = box.querySelector('img.me');
    const canvas = box.querySelector('canvas.paint');
    if (!img || !canvas) return;
    const ctx = canvas.getContext('2d');
    const duo = document.createElement('canvas');
    const mask = document.createElement('canvas');
    let ready = false, running = false, last = null, idleAt = 0;

    const build = () => {
      const r = box.getBoundingClientRect();
      if (!r.width || !img.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      [canvas, duo, mask].forEach((c) => { c.width = w; c.height = h; });
      // Posisi gambar di dalam kotak (gambar menempel di bawah, lebar penuh)
      const ih = (img.naturalHeight / img.naturalWidth) * w;
      const iy = h - ih;
      const d = duo.getContext('2d');
      d.clearRect(0, 0, w, h);
      const rev = box.querySelector('img.reveal-src');
      if (rev && rev.complete && rev.naturalWidth) {
        // Versi jas almamater: dipotong & ditaruh persis di atas foto utama
        const crop = parseFloat(rev.dataset.crop || '0');
        const sy = rev.naturalHeight * crop;
        d.drawImage(rev, 0, sy, rev.naturalWidth, rev.naturalHeight - sy, 0, iy, w, ih);
      } else {
        // Cadangan kalau foto almamater belum termuat: versi warna ungu-pink
        d.filter = 'grayscale(1) contrast(1.15) brightness(1.05)';
        d.drawImage(img, 0, iy, w, ih);
        d.filter = 'none';
        const cs = getComputedStyle(document.documentElement);
        const g = d.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, cs.getPropertyValue('--s').trim() || '#f78fb3');
        g.addColorStop(0.5, cs.getPropertyValue('--p').trim() || '#7e5bef');
        g.addColorStop(1, cs.getPropertyValue('--t').trim() || '#ffb86b');
        d.globalCompositeOperation = 'color';
        d.fillStyle = g; d.fillRect(0, 0, w, h);
      }
      // Hanya tampil di dalam siluet badan (latar putih foto almamater ikut terbuang)
      d.globalCompositeOperation = 'destination-in';
      d.drawImage(img, 0, iy, w, ih);
      d.globalCompositeOperation = 'source-over';
      ready = true;
    };

    const dab = (x, y) => {
      const m = mask.getContext('2d');
      const rad = mask.width * 0.085;
      for (let k = 0; k < 4; k++) {
        const ox = x + (Math.random() - 0.5) * rad, oy = y + (Math.random() - 0.5) * rad;
        const rr = rad * (0.5 + Math.random() * 0.7);
        const grd = m.createRadialGradient(ox, oy, 0, ox, oy, rr);
        grd.addColorStop(0, 'rgba(0,0,0,1)');
        grd.addColorStop(0.6, 'rgba(0,0,0,.85)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        m.fillStyle = grd;
        m.beginPath(); m.arc(ox, oy, rr, 0, Math.PI * 2); m.fill();
      }
    };

    const frame = () => {
      const m = mask.getContext('2d');
      m.globalCompositeOperation = 'destination-out';
      m.fillStyle = 'rgba(0,0,0,0.02)';
      m.fillRect(0, 0, mask.width, mask.height);
      m.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(duo, 0, 0);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      if (performance.now() - idleAt < 4200) requestAnimationFrame(frame);
      else { running = false; ctx.clearRect(0, 0, canvas.width, canvas.height); m.clearRect(0, 0, mask.width, mask.height); }
    };

    const onMove = (e) => {
      if (!ready) build();
      if (!ready) return;
      const r = box.getBoundingClientRect();
      const sx = canvas.width / r.width;
      const x = (e.clientX - r.left) * sx, y = (e.clientY - r.top) * sx;
      if (last) {
        const dist = Math.hypot(x - last.x, y - last.y);
        const steps = Math.max(1, Math.floor(dist / (canvas.width * 0.025)));
        for (let i = 1; i <= steps; i++) dab(last.x + ((x - last.x) * i) / steps, last.y + ((y - last.y) * i) / steps);
      } else dab(x, y);
      last = { x, y };
      idleAt = performance.now();
      if (!running) { running = true; requestAnimationFrame(frame); }
    };

    if (img.complete) build(); else img.addEventListener('load', build);
    const rev = box.querySelector('img.reveal-src');
    if (rev) rev.addEventListener('load', () => { ready = false; });
    window.addEventListener('resize', () => { ready = false; });
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', () => { last = null; });
  });
}

/* ---------- 2. Maskot navbar: pindah ke menu aktif, matanya mengikuti kursor ---------- */
function initMascot() {
  const mascot = document.getElementById('mascot');
  const nav = document.querySelector('.nav-links');
  if (!mascot || !nav) return;
  const place = () => {
    const a = nav.querySelector('a.on') || nav.querySelector('a');
    if (!a) return;
    mascot.style.left = a.offsetLeft + a.offsetWidth / 2 + 'px';
  };
  place();
  new MutationObserver(place).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('mouseenter', () => { mascot.style.left = a.offsetLeft + a.offsetWidth / 2 + 'px'; }));
  nav.addEventListener('mouseleave', place);
  window.addEventListener('resize', place);
  const pupils = mascot.querySelectorAll('.pupil');
  window.addEventListener('pointermove', (e) => {
    const r = mascot.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(3, d / 60);
    pupils.forEach((p) => p.setAttribute('transform', `translate(${(dx / d) * k} ${(dy / d) * k})`));
  }, { passive: true });
}

/* ---------- 3. Hero ikut miring 3D mengikuti mouse ---------- */
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero || !canHover || reduceMotion) return;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
}

/* ---------- 4. Kartu miring 3D saat di-hover ---------- */
function initTilt() {
  if (!canHover || reduceMotion) return;
  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transition = 'transform .15s ease-out';
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateZ(12px)`;
      el.style.setProperty('--gx', px * 100 + '%');
      el.style.setProperty('--gy', py * 100 + '%');
      el.classList.add('tilting');
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
      el.style.transform = '';
      el.classList.remove('tilting');
    });
  });
}

/* ---------- 5. Animasi yang mengikuti scroll: garis timeline & tulisan PORTFOLIO ---------- */
function initScrollFx() {
  const lines = [...document.querySelectorAll('[data-timeline]')];
  const big = document.getElementById('bigword');
  const text = big && big.querySelector('.bw-text');
  const sticky = big && big.querySelector('.bw-sticky');
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    lines.forEach((ol) => {
      const r = ol.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
      ol.style.setProperty('--prog', p.toFixed(3));
    });
    if (big) {
      // 0 → 1 selama bagian PORTFOLIO di-scroll
      const r = big.getBoundingClientRect();
      const p = reduceMotion ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const fill = Math.min(1, Math.max(0, (p - 0.08) / 0.62));
      text.style.setProperty('--fill', (fill * 100).toFixed(1) + '%');
      text.style.setProperty('--sc', (0.86 + p * 0.22).toFixed(3));
      sticky.style.setProperty('--op', p < 0.82 ? 1 : Math.max(0, 1 - (p - 0.82) / 0.18).toFixed(3));
    }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- 6. Polaroid bisa digeser-geser ---------- */
function initBoard() {
  const board = document.querySelector('[data-board]');
  if (!board) return;
  let top = 100;
  board.querySelectorAll('.polaroid').forEach((p) => {
    p.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      p.setPointerCapture(e.pointerId);
      p.classList.add('dragging');
      p.style.zIndex = ++top;
      const b = board.getBoundingClientRect();
      const start = { x: e.clientX, y: e.clientY, l: p.offsetLeft, t: p.offsetTop };
      const move = (ev) => {
        const l = Math.min(b.width - p.offsetWidth, Math.max(0, start.l + ev.clientX - start.x));
        const t = Math.min(b.height - p.offsetHeight, Math.max(0, start.t + ev.clientY - start.y));
        p.style.left = l + 'px';
        p.style.top = t + 'px';
      };
      const up = () => {
        p.classList.remove('dragging');
        p.removeEventListener('pointermove', move);
        p.removeEventListener('pointerup', up);
      };
      p.addEventListener('pointermove', move);
      p.addEventListener('pointerup', up);
    });
  });
}

/* ---------- 7. Form kontak → DM Instagram atau email (tanpa backend) ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const err = document.getElementById('formErr');
  let via = 'ig'; const ok = document.getElementById('formOk');
  form.querySelectorAll('[data-via]').forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));
  form.addEventListener('input', () => { err.hidden = true; if (ok) ok.hidden = true; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = form.nama.value.trim();
    const pesan = form.pesan.value.trim();
    if (!nama || !pesan) { err.hidden = false; return; }
    const text = `Halo Ocha, aku ${nama}.\n\n${pesan}`;
    if (via === 'ig') {
      window.open(`https://ig.me/m/${form.dataset.ig}`, '_blank', 'noopener');
      try { navigator.clipboard.writeText(text).then(() => { if (ok) ok.hidden = false; }); } catch (x) {}
    } else {
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Pesan dari portofolio · ' + nama)}&body=${encodeURIComponent(text)}`;
    }
  });
}

/* ---------- 8. Filter kategori di halaman Desain ---------- */
function initFilter() {
  const bar = document.querySelector('[data-filter]');
  if (!bar) return;
  const cards = [...document.querySelectorAll('.mcard')];
  bar.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
      const f = btn.dataset.f;
      cards.forEach((c) => { c.hidden = f !== 'Semua' && c.dataset.cat !== f; });
      const mas = document.querySelector('.masonry'); // Dokumen: landscape di atas, portrait di bawah
      if (mas) {
        if (!mas.querySelector('.doc-sep')) ['potrait', 'landscape'].forEach((txt, i) => { const p = document.createElement('p'); p.className = 'doc-sep s' + (1 - i); p.textContent = txt; mas.prepend(p); });
        mas.classList.toggle('is-docs', f === 'Dokumen');
      }
    });
  });
}

initPaint();
initMascot();
initHeroParallax();
initTilt();
initScrollFx();
initBoard();
initContactForm();
initFilter();

/* ---------- ketuk-dulu: di HP, ketukan pertama menampilkan efek hover, ketukan kedua membuka ---------- */
(() => {
  if (!window.matchMedia('(hover: none)').matches) return;
  const SEL = '.folder, .wcard, .pcard, .mcard, .vcard';
  document.addEventListener('click', (e) => {
    const el = e.target.closest(SEL);
    document.querySelectorAll('.is-tap').forEach((x) => { if (x !== el) x.classList.remove('is-tap'); });
    if (!el || el.classList.contains('is-tap')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    el.classList.add('is-tap');
  }, true);
})();
