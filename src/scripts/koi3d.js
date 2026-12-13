// =====================================================================
//  Koi 3D di hero (light mode). Dibuat langsung dengan WebGL, tanpa library
//  dan tanpa file model. Warna mengikuti jenis koi asli (Kohaku, Sanke,
//  Ogon, Showa). Ikan mendekati kursor.
//   - Klik ikan  → ikan menggeliat lalu kabur.
//   - Klik air   → riak air.
//   - Klik 2x / tap 2x di air → tabur pakan, ikan-ikan berebut makan.
// =====================================================================

const canvas = document.querySelector('canvas[data-koi]');
const gl = canvas && canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });

if (gl) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.matchMedia('(max-width: 760px)').matches;

  /* ---------- Matematika kecil ---------- */
  const persp = (fov, asp, n, f) => {
    const t = 1 / Math.tan(fov / 2);
    return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0];
  };
  const CAM_Z = 10, FOV = (30 * Math.PI) / 180;

  /* ---------- Shader ---------- */
  const VS = `
  attribute vec3 aPos; attribute vec3 aNor; attribute float aT; attribute vec2 aFin;
  uniform mat4 uProj; uniform vec3 uFish; uniform float uHead; uniform float uRoll; uniform float uLen;
  uniform float uPhase; uniform float uAmp; uniform float uFlap; uniform float uShadow;
  varying vec3 vNor; varying vec3 vRest; varying vec3 vView; varying float vT; varying vec2 vFin;
  void main(){
    vec3 p = aPos; vec3 n = aNor;
    // gelombang berenang: makin ke ekor makin besar
    float w = pow(max(aT + 0.12, 0.0), 1.7);
    float off = sin(aT * 5.2 - uPhase) * uAmp * w;
    float slope = cos(aT * 5.2 - uPhase) * uAmp * w * 5.2 / uLen;
    p.y += off; n.x += -n.y * slope;
    // sirip dada mengepak, sirip ekor berkibar
    if (aFin.x > 0.5) p.z += sin(uPhase * 0.7 + aPos.y * 3.0) * uFlap * aFin.y;
    if (aFin.x < -0.5) p.z += sin(uPhase * 1.3 - aFin.y * 4.0) * 0.05 * uLen * aFin.y;
    // miring (roll) saat berbelok, lalu putar sesuai arah
    float cr = cos(uRoll), sr = sin(uRoll);
    p = vec3(p.x, p.y * cr - p.z * sr, p.y * sr + p.z * cr);
    n = vec3(n.x, n.y * cr - n.z * sr, n.y * sr + n.z * cr);
    float ch = cos(uHead), sh = sin(uHead);
    p = vec3(p.x * ch - p.y * sh, p.x * sh + p.y * ch, p.z);
    n = vec3(n.x * ch - n.y * sh, n.x * sh + n.y * ch, n.z);
    vec3 world = p + uFish;
    if (uShadow > 0.5) world = vec3(world.x + 0.16, world.y - 0.2, -0.6);
    vNor = normalize(n); vRest = aPos; vT = aT; vFin = aFin;
    vView = normalize(vec3(0.0, 0.0, ${CAM_Z.toFixed(1)}) - world);
    gl_Position = uProj * vec4(world - vec3(0.0, 0.0, ${CAM_Z.toFixed(1)}), 1.0);
  }`;
  const FS = `
  precision highp float;
  uniform vec3 uBase; uniform vec3 uSpot; uniform vec3 uSpot2; uniform float uSeed; uniform float uLen;
  uniform float uShadow; uniform float uFade;
  varying vec3 vNor; varying vec3 vRest; varying vec3 vView; varying float vT; varying vec2 vFin;
  float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p){
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  void main(){
    if (uShadow > 0.5) { gl_FragColor = vec4(0.14, 0.09, 0.23, 1.0) * 0.07 * uFade; return; }
    vec3 q = vRest / uLen * 4.2 + uSeed;
    float nn = noise(q) * 0.65 + noise(q * 2.3) * 0.35;
    float spot = smoothstep(0.5, 0.56, nn);
    float spot2 = smoothstep(0.72, 0.76, noise(q * 1.6 + 7.0));
    vec3 col = mix(uBase, uSpot, spot);
    col = mix(col, uSpot2, spot2 * 0.9);
    // kepala selalu sedikit berwarna (khas kohaku), sisik halus
    col = mix(col, uSpot, smoothstep(0.16, 0.05, vT) * 0.55 * step(0.0, vRest.z));
    col *= 0.97 + 0.03 * sin(vRest.x / uLen * 70.0 + vRest.y / uLen * 40.0);
    vec3 N = normalize(vNor); if (abs(vFin.x) > 0.5 && !gl_FrontFacing) N = -N;
    vec3 L = normalize(vec3(-0.45, 0.55, 0.85));
    float dif = max(dot(N, L), 0.0);
    vec3 H = normalize(L + vView);
    float spec = pow(max(dot(N, H), 0.0), 60.0) * 0.85;
    float rim = pow(1.0 - max(dot(N, vView), 0.0), 2.5);
    vec3 c = col * (0.62 + 0.48 * dif) + vec3(spec) + rim * vec3(0.8, 0.7, 1.0) * 0.18;
    float a = 1.0;
    if (abs(vFin.x) > 0.5) {
      // sirip: tembus pandang dengan garis-garis halus
      float streak = 0.9 + 0.1 * sin(vRest.y / uLen * 60.0);
      vec3 fc = mix(uBase, uSpot, 0.45 + 0.4 * spot);
      c = mix(fc, vec3(1.0), 0.15) * (0.85 + 0.25 * dif) * streak + vec3(spec * 0.4);
      a = 0.78 * (1.0 - vFin.y * 0.6);
    }
    // mata
    vec2 e = vec2(vRest.x / uLen - 0.39, abs(vRest.y / uLen) - 0.055);
    if (vFin.x == 0.0 && length(e) < 0.022 && vRest.z > -0.01) { c = vec3(0.08, 0.05, 0.12) + vec3(spec); }
    gl_FragColor = vec4(c * a, a) * uFade;
  }`;

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.warn(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const U = {};
  ['uProj', 'uFish', 'uHead', 'uRoll', 'uLen', 'uPhase', 'uAmp', 'uFlap', 'uShadow', 'uBase', 'uSpot', 'uSpot2', 'uSeed', 'uFade']
    .forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
  const A = { aPos: 3, aNor: 3, aT: 1, aFin: 2 };
  const loc = Object.fromEntries(Object.keys(A).map((k) => [k, gl.getAttribLocation(prog, k)]));

  /* ---------- Bentuk ikan (dibuat dari rumus) ---------- */
  function buildFish(Lr) {
    const pos = [], t = [], fin = [], idx = [];
    const addGrid = (nu, nv, f, finType) => {
      const base = pos.length / 3;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
        const r = f(i / nu, j / nv);
        pos.push(r[0], r[1], r[2]); t.push(r[3]); fin.push(finType, r[4] ?? 0);
      }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const a = base + i * (nv + 1) + j, b = a + nv + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    };
    const rad = (s) => Lr * 0.135 * Math.sqrt(Math.sin(Math.PI * Math.min(0.98, s * 0.95 + 0.02))) * (1 - 0.72 * s);
    const X = (s) => (0.5 - s) * Lr;
    // badan: tabung elips
    addGrid(56, 28, (u, v) => {
      const a = v * Math.PI * 2, r = rad(u);
      const z = Math.sin(a) * r * (Math.sin(a) > 0 ? 0.78 : 0.55);
      return [X(u), Math.cos(a) * r, z, u, 0];
    }, 0);
    // sirip ekor (lebar, bercabang)
    addGrid(14, 16, (u, v) => {
      const s = v * 2 - 1, span = Lr * (0.03 + 0.17 * Math.pow(u, 0.9));
      const back = Lr * 0.3 * u * (0.62 + 0.45 * Math.pow(Math.abs(s), 1.4));
      return [X(0.97) - back, s * span, 0.01 * Lr, 0.97 + u * 0.55, u];
    }, -1);
    // sirip dada kiri & kanan
    [1, -1].forEach((side) => addGrid(8, 8, (u, v) => {
      const s0 = 0.24 + 0.16 * v;
      return [X(s0) - Lr * 0.1 * u, side * (rad(s0) * 0.85 + Lr * 0.12 * u * (1 - 0.5 * v)), -rad(s0) * 0.15 - Lr * 0.02 * u, s0, u];
    }, 1));
    // sirip punggung
    addGrid(18, 4, (u, v) => {
      const s0 = 0.32 + 0.4 * u;
      return [X(s0) - Lr * 0.03 * v, 0, rad(s0) * 0.78 + Lr * 0.05 * v * Math.sin(Math.PI * u), s0, v];
    }, 2);
    // normal: rata-rata normal segitiga
    const nor = new Float32Array(pos.length);
    for (let i = 0; i < idx.length; i += 3) {
      const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
      const e1 = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]];
      const e2 = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      [a, b, c].forEach((k) => { nor[k] += n[0]; nor[k + 1] += n[1]; nor[k + 2] += n[2]; });
    }
    // Sirip: normal menghadap ke atas
    for (let i = 0; i < fin.length / 2; i++) if (fin[i * 2] !== 0) { nor[i * 3] = 0; nor[i * 3 + 1] = 0; nor[i * 3 + 2] = 1; }
    // Normal badan dipastikan menghadap keluar
    for (let i = 0; i < fin.length / 2; i++) if (fin[i * 2] === 0) {
      const d = nor[i * 3 + 1] * pos[i * 3 + 1] + nor[i * 3 + 2] * pos[i * 3 + 2];
      if (d < 0) { nor[i * 3] *= -1; nor[i * 3 + 1] *= -1; nor[i * 3 + 2] *= -1; }
    }
    const bodyCount = 57 * 29;
    const buf = (data, size, name) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return { b, size, name }; };
    const bodyIdx = 56 * 28 * 6;
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    return {
      bufs: [buf(new Float32Array(pos), 3, 'aPos'), buf(nor, 3, 'aNor'), buf(new Float32Array(t), 1, 'aT'), buf(new Float32Array(fin), 2, 'aFin')],
      ib, bodyIdx, total: idx.length, bodyCount,
    };
  }
  const geo = buildFish(1);
  const bind = () => {
    geo.bufs.forEach(({ b, size, name }) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc[name]); gl.vertexAttribPointer(loc[name], size, gl.FLOAT, false, 0, 0); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, geo.ib);
  };
  bind();

  /* ---------- Ikan-ikannya ---------- */
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const kinds = [
    { len: 1.6, base: '#fbf8f2', spot: '#e4401c', spot2: '#e4401c', seed: 1.3 },  // Kohaku: putih + merah
    { len: 1.35, base: '#fbf8f2', spot: '#de3a1a', spot2: '#18161b', seed: 4.1 }, // Taisho Sanke: putih, merah, hitam
    { len: 1.2, base: '#f1ad3a', spot: '#f8cd68', spot2: '#f1ad3a', seed: 8.7 },  // Yamabuki Ogon: emas
    { len: 1.05, base: '#1d1b20', spot: '#e2401c', spot2: '#f6f2ec', seed: 2.9 }, // Showa: hitam, merah, putih
  ].slice(0, small ? 3 : 4);

  let W = 1, H = 1, halfW = 1, halfH = 1;
  const fish = kinds.map((k, i) => ({
    ...k, base: hex(k.base), spot: hex(k.spot), spot2: hex(k.spot2),
    x: (i % 2 ? 1 : -1) * (1.5 + i), y: (i - 1.5) * 1.1, head: i * 1.7, roll: 0, speed: 0.55, phase: i * 2,
    tx: 0, ty: 0, retarget: 0, scare: 0, gulp: 0,
  }));
  const pointer = { x: 0, y: 0, on: false, at: 0 };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    canvas.width = Math.max(1, r.width * dpr); canvas.height = Math.max(1, r.height * dpr);
    W = r.width; H = r.height;
    gl.viewport(0, 0, canvas.width, canvas.height);
    halfH = CAM_Z * Math.tan(FOV / 2); halfW = halfH * (W / H);
    gl.uniformMatrix4fv(U.uProj, false, persp(FOV, W / H, 0.1, 50));
  };
  resize();
  window.addEventListener('resize', resize);

  const toWorld = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width * 2 - 1) * halfW, -((e.clientY - r.top) / r.height * 2 - 1) * halfH];
  };
  const hero = canvas.closest('section') || document.body;
  hero.addEventListener('pointermove', (e) => { [pointer.x, pointer.y] = toWorld(e); pointer.on = true; pointer.at = performance.now(); });
  hero.addEventListener('pointerleave', () => (pointer.on = false));

  const pick = (f) => {
    const sx = Math.random() < 0.5 ? -1 : 1;
    f.tx = sx * (0.35 + Math.random() * 0.55) * halfW;
    f.ty = (Math.random() * 2 - 1) * halfH * 0.75;
    f.retarget = performance.now() + 4000 + Math.random() * 4000;
  };
  fish.forEach(pick);

  let last = performance.now(), visible = true, fade = 0;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);

  const step = (now) => {
    requestAnimationFrame(step);
    const dt = Math.max(0.001, Math.min(0.05, (now - last) / 1000)); last = now;
    if (!visible || canvas.offsetParent === null) return; // tersembunyi (dark mode / tidak terlihat)
    fade = Math.min(1, fade + dt * 0.8);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    fish.forEach((f, i) => {
      // tujuan: kursor (kalau aktif) atau titik acak
      const food = nearestFood(f);
      const follow = !food && !f.scare && pointer.on && now - pointer.at < 2500 && i < 3;
      let tx = f.tx, ty = f.ty;
      if (f.scare > 0) { tx = f.fx; ty = f.fy; }            // kabur menjauh
      else if (food) { tx = food.x; ty = food.y; }           // berebut pakan
      else if (follow) { tx = pointer.x + Math.cos(now / 900 + i * 2) * (0.7 + i * 0.35); ty = pointer.y + Math.sin(now / 900 + i * 2) * (0.5 + i * 0.3); }
      else if (now > f.retarget || Math.hypot(tx - f.x, ty - f.y) < 0.5) pick(f);
      // hindari ikan lain
      fish.forEach((g) => { if (g !== f) { const d = Math.hypot(g.x - f.x, g.y - f.y); if (d < (food ? 0.45 : 1.2)) { tx += (f.x - g.x) * 1.5; ty += (f.y - g.y) * 1.5; } } });
      const want = Math.atan2(ty - f.y, tx - f.x);
      let diff = ((want - f.head + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      const agile = f.scare > 0 ? 3.2 : food ? 2.4 : 1.6;
      const turn = Math.max(-agile, Math.min(agile, diff * 1.8)) * dt;
      f.head += turn;
      f.roll += ((-turn / dt) * 0.22 - f.roll) * Math.min(1, dt * 4);
      const dist = Math.hypot(tx - f.x, ty - f.y);
      f.scare = Math.max(0, f.scare - dt * 0.7);
      f.gulp = Math.max(0, f.gulp - dt * 3);
      let target = Math.min(1.25, 0.35 + dist * 0.18) * (follow ? 1.15 : 1);
      if (food) target = Math.min(2.1, 0.9 + dist * 0.5);
      if (f.scare > 0) target = 1.2 + f.scare * 2.4;
      target = reduce ? 0 : target / Math.sqrt(f.len / 1.4);
      f.speed += (target - f.speed) * Math.min(1, dt * 1.5);
      f.x += Math.cos(f.head) * f.speed * dt; f.y += Math.sin(f.head) * f.speed * dt;
      f.phase += dt * (3 + f.speed * 6 + f.scare * 22);   // menggeliat cepat saat kaget
      if (food) { // mulut sampai di pakan → dimakan
        const mx = f.x + Math.cos(f.head) * f.len * 0.45, my = f.y + Math.sin(f.head) * f.len * 0.45;
        if (Math.hypot(food.x - mx, food.y - my) < 0.22 + f.len * 0.08) { eat(food); f.gulp = 1; }
      }

      const draw = (shadow) => {
        gl.uniform3f(U.uFish, f.x, f.y, 0);
        gl.uniform1f(U.uHead, f.head); gl.uniform1f(U.uRoll, f.roll + Math.sin(f.phase * 0.5) * f.scare * 0.5); gl.uniform1f(U.uLen, f.len);
        gl.uniform1f(U.uPhase, f.phase); gl.uniform1f(U.uAmp, f.len * (0.05 + f.speed * 0.05 + f.scare * 0.12 + f.gulp * 0.04)); gl.uniform1f(U.uFlap, f.len * 0.05);
        gl.uniform1f(U.uShadow, shadow ? 1 : 0); gl.uniform1f(U.uFade, fade);
        gl.uniform3fv(U.uBase, f.base); gl.uniform3fv(U.uSpot, f.spot); gl.uniform3fv(U.uSpot2, f.spot2); gl.uniform1f(U.uSeed, f.seed);
      };
      f._draw = draw;
    });

    moveFood(dt);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    // 1) bayangan di "lantai"
    //    (depth test LESS supaya lapisan yang menumpuk tidak menggelap dua kali)
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS);
    fish.forEach((f) => { f._draw(true); drawFish(f.len, true); });
    gl.clear(gl.DEPTH_BUFFER_BIT);
    // 2) badan (padat) + sirip (transparan)
    gl.depthFunc(gl.LEQUAL);
    fish.forEach((f) => { f._draw(false); drawFish(f.len, false); });
  };

  // Tiap ukuran ikan punya geometri sendiri (dibuat sekali, lalu disimpan)
  const scaled = new Map();
  function drawFish(len, shadowOnly) {
    if (!scaled.has(len)) {
      const g = buildFish(len);
      scaled.set(len, g);
    }
    const g = scaled.get(len);
    g.bufs.forEach(({ b, size, name }) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(loc[name], size, gl.FLOAT, false, 0, 0); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.ib);
    gl.depthMask(true);
    // bayangan: cukup badannya saja
    if (shadowOnly) { gl.drawElements(gl.TRIANGLES, g.bodyIdx, gl.UNSIGNED_SHORT, 0); return; }
    gl.drawElements(gl.TRIANGLES, g.bodyIdx, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(false);
    gl.drawElements(gl.TRIANGLES, g.total - g.bodyIdx, gl.UNSIGNED_SHORT, g.bodyIdx * 2);
    gl.depthMask(true);
  }

  /* ---------- Riak air, klik ikan, tabur pakan ---------- */
  const rippleLayer = document.createElement('div');
  rippleLayer.className = 'koi-ripples';
  canvas.after(rippleLayer);
  const toScreen = (x, y) => [((x / halfW) + 1) / 2 * W, (1 - y / halfH) / 2 * H];
  const ripple = (px, py, n = 3, small = false) => {
    for (let k = 0; k < n; k++) {
      const d = document.createElement('i');
      if (small) d.className = 'sm';
      d.style.left = px + 'px'; d.style.top = py + 'px';
      d.style.animationDelay = k * 0.18 + 's';
      rippleLayer.appendChild(d);
      setTimeout(() => d.remove(), 1800 + k * 180);
    }
  };

  // Pakan ikan
  const foods = [];
  const nearestFood = (f) => {
    let best = null, bd = 1e9;
    for (const p of foods) { if (p.gone) continue; const d = Math.hypot(p.x - f.x, p.y - f.y); if (d < bd) { bd = d; best = p; } }
    return best;
  };
  const eat = (p) => {
    p.gone = true;
    const [sx, sy] = toScreen(p.x, p.y);
    ripple(sx, sy, 1, true);
    p.el.classList.add('eaten');
    setTimeout(() => p.el.remove(), 300);
    foods.splice(foods.indexOf(p), 1);
  };
  const feed = (x, y) => {
    for (let k = 0; k < 9; k++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.75;
      const el = document.createElement('b');
      el.className = 'koi-food';
      el.style.animationDelay = k * 0.03 + 's';
      rippleLayer.appendChild(el);
      foods.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r * 0.8, vx: (Math.random() - 0.5) * 0.08, vy: (Math.random() - 0.5) * 0.08, el, born: performance.now() });
    }
    if (foods.length > 30) foods.splice(0, foods.length - 30).forEach((p) => p.el.remove());
  };
  // posisi pakan ikut digambar tiap frame (pakan pelan-pelan hanyut)
  const moveFood = (dt) => {
    for (const p of [...foods]) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (performance.now() - p.born > 20000) eat(p);
      const [sx, sy] = toScreen(p.x, p.y);
      p.el.style.transform = `translate(${sx}px, ${sy}px)`;
    }
  };

  // Ikan di bawah titik klik?
  const hitFish = (x, y) => fish.find((f) => {
    const dx = x - f.x, dy = y - f.y, c = Math.cos(-f.head), s = Math.sin(-f.head);
    const lx = dx * c - dy * s, ly = dx * s + dy * c;
    return Math.abs(lx) < f.len * 0.62 && Math.abs(ly) < f.len * 0.22;
  });
  const startle = (f, x, y, power) => {
    const ang = Math.atan2(f.y - y, f.x - x) + (Math.random() - 0.5) * 0.8;
    f.fx = Math.max(-halfW * 0.95, Math.min(halfW * 0.95, f.x + Math.cos(ang) * 4.5));
    f.fy = Math.max(-halfH * 0.9, Math.min(halfH * 0.9, f.y + Math.sin(ang) * 4.5));
    f.scare = Math.max(f.scare, power);
    f.retarget = performance.now() + 3500;
  };

  let lastTap = 0, lastX = 0, lastY = 0;
  hero.addEventListener('pointerup', (e) => {
    if (e.target.closest('a, button, input, textarea')) return;
    const r = rippleLayer.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const [x, y] = toWorld(e);
    const now = performance.now();
    const dbl = now - lastTap < 320 && Math.hypot(e.clientX - lastX, e.clientY - lastY) < 40;
    lastTap = dbl ? 0 : now; lastX = e.clientX; lastY = e.clientY;
    if (dbl) { feed(x, y); ripple(px, py, 2); return; }       // klik 2x: pakan
    const f = hitFish(x, y);
    if (f) {                                                 // klik ikan: menggeliat lalu kabur
      startle(f, x, y, 1);
      fish.forEach((g) => { if (g !== f && Math.hypot(g.x - x, g.y - y) < 2.2) startle(g, x, y, 0.6); });
      ripple(px, py, 2, true);
    } else ripple(px, py);
  });

  requestAnimationFrame(step);
}
