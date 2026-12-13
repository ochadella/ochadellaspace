// =====================================================================
//  Semua interaksi & animasi website (tanpa library tambahan).
// =====================================================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- 1. Loader: outline nama tergambar → terisi → tirai terbuka ---------- */
function runLoader() {
  const loader = document.getElementById('loader');
  const count = document.getElementById('ldCount');
  const bar = document.getElementById('ldBar');
  const finish = () => {
    if (window.__intro) return document.dispatchEvent(new Event('loader-done')); // lanjut ke opening robot
    document.body.classList.remove('is-loading');
    document.body.classList.add('loaded');
  };
  if (!loader) return finish();

  // Loader cukup tampil sekali per sesi browser, biar tidak mengganggu saat refresh.
  let seen = false;
  try { seen = sessionStorage.getItem('ld-seen') === '1'; } catch (e) {}
  if (reduceMotion || seen) {
    loader.classList.add('gone');
    return finish();
  }

  const MIN = 3000; // durasi minimal (ms) supaya animasi tulisan selesai
  const start = performance.now();
  let pageReady = false;
  window.addEventListener('load', () => (pageReady = true));
  if (document.readyState === 'complete') pageReady = true;

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    loader.classList.add('go');
    const tick = (now) => {
      const t = now - start;
      // Angka naik mengikuti waktu; berhenti di 95% sampai halaman benar-benar siap.
      let p = Math.min(t / MIN, 1);
      if (!pageReady) p = Math.min(p, 0.95);
      const val = Math.round(p * 100);
      count.textContent = val;
      bar.style.width = val + '%';
      if (p < 1 || !pageReady) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loader.classList.add('done');
          finish();
          try { sessionStorage.setItem('ld-seen', '1'); } catch (e) {}
          setTimeout(() => loader.classList.add('gone'), 1300);
        }, 250);
      }
    };
    requestAnimationFrame(tick);
  });
  // Pengaman: kalau ada yang macet, tetap buka setelah 9 detik.
  setTimeout(() => { pageReady = true; }, 9000);
}

/* ---------- 2. Tombol tema: ikut sistem → terang → gelap ---------- */
function initTheme() {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;
  const icons = { auto: 'icAuto', light: 'icSun', dark: 'icMoon' };
  const labels = { auto: 'ikut sistem', light: 'terang', dark: 'gelap' };
  const order = ['auto', 'light', 'dark'];
  const root = document.documentElement;
  let mode = root.dataset.theme || 'auto';

  const apply = () => {
    if (mode === 'auto') delete root.dataset.theme;
    else root.dataset.theme = mode;
    Object.entries(icons).forEach(([m, id]) => {
      const el = document.getElementById(id);
      if (el) el.toggleAttribute('hidden', m !== mode); // ikon SVG perlu atribut, bukan properti
    });
    btn.title = 'Tema: ' + labels[mode];
    try {
      if (mode === 'auto') localStorage.removeItem('theme');
      else localStorage.setItem('theme', mode);
    } catch (e) {}
  };
  btn.addEventListener('click', () => {
    mode = order[(order.indexOf(mode) + 1) % order.length];
    apply();
  });
  apply();
}

/* ---------- 3. Elemen muncul saat di-scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) return els.forEach((el) => el.classList.add('in'));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }),
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- 4. Logo tools keluar dari badan ---------- */
function initBurst() {
  document.querySelectorAll('[data-burst]').forEach((box) => {
    if (canHover) {
      // Desktop: muncul saat kursor masuk ke foto, hilang saat keluar.
      box.addEventListener('mouseenter', () => box.classList.add('is-open'));
      box.addEventListener('mouseleave', () => box.classList.remove('is-open'));
    } else {
      // HP/tablet (tanpa hover): muncul otomatis saat foto terlihat, bisa di-tap juga.
      const io = new IntersectionObserver(
        ([e]) => box.classList.toggle('is-open', e.isIntersecting),
        { threshold: 0.55 }
      );
      io.observe(box);
      box.addEventListener('click', () => box.classList.toggle('is-open'));
    }
  });
}

/* ---------- 5. Navbar: sembunyi saat scroll ke bawah, menandai menu aktif ---------- */
function initNav() {
  const nav = document.getElementById('nav');
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('hide', y > last && y > 300);
    last = y;
  }, { passive: true });

  // Menu hanya ditandai otomatis untuk bagian yang ada di halaman ini
  const links = [...document.querySelectorAll('.nav-links a')].filter((a) => a.pathname === location.pathname);
  const map = new Map(links.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.remove('on'));
        map.get(e.target.id)?.classList.add('on');
      }
    }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- 6. Tab karya ---------- */
function initTabs() {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      // Website live preview baru dimuat saat tab Website dibuka (biar halaman ringan).
      if (tab.id === 't-web') {
        document.querySelectorAll('iframe[data-src]').forEach((f) => {
          f.src = f.dataset.src;
          f.removeAttribute('data-src');
        });
      }
    });
  });
}

/* ---------- 7. Lightbox: klik karya untuk melihat lebih besar ---------- */
function initLightbox() {
  const dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const img = document.getElementById('lbImg');
  const title = document.getElementById('lbTitle');
  const link = document.getElementById('lbLink');
  // Animasi loading "ocha." selama gambar dimuat
  const loader = document.createElement('div');
  loader.className = 'lb-loader';
  loader.innerHTML = '<b>' + 'ocha.'.split('').map((c, i) => `<i style="--i:${i}">${c}</i>`).join('') + '</b><span></span>';
  img.before(loader);
  dlg.append(document.getElementById('lbClose')); // tombol tutup di pojok kanan atas gambar
  // Dokumen (PDF): lembar yang dibalik + tombol ‹ 1/12 › di bar bawah
  const leaf = document.createElement('div');
  leaf.className = 'lb-leaf';
  leaf.innerHTML = '<img alt="" /><span></span>';
  const leafImg = leaf.querySelector('img');
  dlg.append(leaf);
  const pager = document.createElement('span');
  pager.className = 'lb-pager';
  pager.innerHTML = '<button type="button" class="lb-pg prev" aria-label="Halaman sebelumnya">‹</button><span class="lb-count"></span><button type="button" class="lb-pg next" aria-label="Halaman berikutnya">›</button>';
  title.after(pager);
  const prev = pager.querySelector('.prev'), next = pager.querySelector('.next'), counter = pager.querySelector('.lb-count');

  // Suara kertas dibalik (dibuat langsung oleh browser)
  let ac = null;
  const flipSound = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const sr = ac.sampleRate, t = ac.currentTime, dur = 0.75, len = Math.floor(sr * dur);
      const buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
      let brown = 0, crack = 0;
      for (let i = 0; i < len; i++) {
        const x = i / len;
        brown = (brown + (Math.random() * 2 - 1) * 0.06) * 0.985;                   // desir kertas
        if (Math.random() < 0.012 * (1 - x)) crack = (Math.random() * 2 - 1) * 0.9; // kresek kertas
        crack *= 0.86;
        const env = Math.pow(Math.sin(Math.PI * Math.min(1, x / 0.85)), 1.5);
        d[i] = brown * 3.2 * env + crack * (1 - x) * 0.8;
      }
      const src = ac.createBufferSource(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 120;
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(3200, t); lp.frequency.exponentialRampToValueAtTime(900, t + dur);
      g.gain.value = 0.55;
      src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(ac.destination); src.start(t);
      const o = ac.createOscillator(), og = ac.createGain(), tt = t + dur * 0.78;     // halaman jatuh: "pluk" lembut
      o.type = 'sine'; o.frequency.setValueAtTime(120, tt); o.frequency.exponentialRampToValueAtTime(55, tt + 0.12);
      og.gain.setValueAtTime(0.0001, tt); og.gain.exponentialRampToValueAtTime(0.18, tt + 0.015); og.gain.exponentialRampToValueAtTime(0.0001, tt + 0.16);
      o.connect(og); og.connect(ac.destination); o.start(tt); o.stop(tt + 0.2);
    } catch (e) {}
  };

  let token = 0, keepY = 0, doc = null, busy = false; // doc = { base, n, total }
  const fullOf = (c) => (c.dataset.full || '').replace('w_1400', 'w_1100');
  const pageUrl = (n, w = 1400) => doc.base.replace('{n}', n).replace('{w}', w);
  document.querySelectorAll('[data-full]').forEach((c) => c.addEventListener('pointerenter', () => {
    new Image().src = c.dataset.base ? c.dataset.base.replace('{n}', 1).replace('{w}', 1400) : fullOf(c);
  }, { once: true }));

  const paint = () => {
    dlg.classList.toggle('is-doc', !!doc);
    if (!doc) return;
    counter.textContent = `${doc.n} / ${doc.total || '…'}`;
    prev.disabled = busy || doc.n <= 1;
    next.disabled = busy || (!!doc.total && doc.n >= doc.total);
  };
  const show = (src) => {
    const my = ++token;
    dlg.classList.add('is-loading');
    img.removeAttribute('src');
    img.onload = () => { if (my === token) dlg.classList.remove('is-loading'); };
    img.onerror = () => { if (my === token) dlg.classList.remove('is-loading'); };
    img.src = src;
    if (img.complete && img.naturalWidth) dlg.classList.remove('is-loading');
  };
  // Hitung jumlah halaman PDF di belakang layar (gambar kecil, cepat)
  const count = (my) => {
    const step = (n) => {
      if (!doc || doc.my !== my || n > 80) return;
      const p = new Image();
      p.onload = () => { if (doc && doc.my === my) step(n + 1); };
      p.onerror = () => { if (doc && doc.my === my) { doc.total = n - 1; paint(); } };
      p.src = doc.base.replace('{n}', n).replace('{w}', 40);
    };
    step(2);
  };
  // Balik halaman seperti buku
  const go = (dir) => {
    if (!doc || busy) return;
    const n = doc.n + dir;
    if (n < 1 || (doc.total && n > doc.total)) return;
    busy = true; paint();
    const my = doc.my, url = pageUrl(n);
    const wait = setTimeout(() => dlg.classList.add('is-wait'), 250);
    const p = new Image();
    p.onerror = () => { clearTimeout(wait); dlg.classList.remove('is-wait'); busy = false; if (doc && doc.my === my) { doc.total = doc.n; paint(); } };
    p.onload = () => {
      clearTimeout(wait); dlg.classList.remove('is-wait');
      if (!doc || doc.my !== my) { busy = false; return; }
      Object.assign(leaf.style, { left: img.offsetLeft + 'px', top: img.offsetTop + 'px', width: img.offsetWidth + 'px', height: img.offsetHeight + 'px' });
      if (dir > 0) { leafImg.src = img.src; img.src = url; leaf.className = 'lb-leaf go-next'; }
      else { leafImg.src = url; leaf.className = 'lb-leaf go-prev'; }
      flipSound();
      leaf.addEventListener('animationend', () => {
        img.src = url; leaf.className = 'lb-leaf'; busy = false;
        doc.n = n; paint();
        new Image().src = pageUrl(Math.min(n + 1, doc.total || n + 1)); // siapkan halaman berikutnya
      }, { once: true });
    };
    p.src = url;
  };

  document.querySelectorAll('[data-full]').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      keepY = window.scrollY; // simpan posisi scroll, halaman tetap di tempat
      doc = card.dataset.base ? { base: card.dataset.base, n: 1, total: 0, my: Math.random() } : null;
      busy = false; leaf.className = 'lb-leaf';
      img.alt = card.dataset.title || '';
      title.textContent = card.dataset.title || '';
      link.hidden = !card.dataset.link;
      if (card.dataset.link) link.href = card.dataset.link;
      link.textContent = doc ? 'PDF ↗' : 'Instagram ↗';
      paint();
      dlg.showModal();
      window.scrollTo({ top: keepY, behavior: 'instant' });
      show(doc ? pageUrl(1) : fullOf(card));
      if (doc) { flipSound(); new Image().src = pageUrl(2); count(doc.my); } // suara buka buku
    });
  });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  window.addEventListener('keydown', (e) => {
    if (!dlg.open || !doc) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  let sx = null;
  img.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  img.addEventListener('touchend', (e) => {
    if (sx === null || !doc) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  });
  img.addEventListener('click', (e) => { if (doc) go(e.offsetX < img.clientWidth * 0.35 ? -1 : 1); });
  const close = () => { token++; dlg.close(); };
  document.getElementById('lbClose').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => {
    img.removeAttribute('src'); dlg.classList.remove('is-loading', 'is-doc', 'is-wait'); doc = null; busy = false; leaf.className = 'lb-leaf';
    window.scrollTo({ top: keepY, behavior: 'instant' });
    requestAnimationFrame(() => window.scrollTo({ top: keepY, behavior: 'instant' }));
  });
}

/* ---------- 8. Gambar yang gagal dimuat (belum di-upload ke Cloudinary) ---------- */
function hideBrokenCards() {
  document.querySelectorAll('.wcard img').forEach((img) => {
    img.addEventListener('error', () => { img.style.opacity = '0'; });
  });
}

runLoader();
initTheme();
initReveal();
initBurst();
initNav();
initTabs();
initLightbox();
hideBrokenCards();
