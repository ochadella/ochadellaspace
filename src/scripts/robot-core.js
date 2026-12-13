// =====================================================================
//  "Bengkel" robot: matematika 3D, shader, dan bentuk bagian-bagian robot.
//  Dipakai oleh intro.js (opening).
// =====================================================================

export const mul = (a, b) => {
  const o = new Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    o[c * 4 + r] = s;
  }
  return o;
};
export const chain = (...m) => m.reduce((a, b) => mul(a, b));
export const T = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
export const S = (s) => [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1];
export const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
export const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
export const RZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
export const persp = (fov, asp, n, f) => {
  const t = 1 / Math.tan(fov / 2);
  return [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0];
};
export const lookAt = (e, c) => {
  let z = [e[0] - c[0], e[1] - c[1], e[2] - c[2]];
  const zl = Math.hypot(...z); z = z.map((v) => v / zl);
  let x = [z[2], 0, -z[0]];
  const xl = Math.hypot(...x) || 1; x = x.map((v) => v / xl);
  const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0,
    -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]), -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]), -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]), 1];
};
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (t) => t * t * (3 - 2 * t);

const VS = `
attribute vec3 aPos; attribute vec3 aNor; attribute float aMat; attribute vec2 aUV;
uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel;
varying vec3 vN; varying vec3 vW; varying float vMat; varying vec2 vUV;
void main(){
  vec4 w = uModel * vec4(aPos, 1.0);
  vW = w.xyz; vN = mat3(uModel) * aNor; vMat = aMat; vUV = aUV;
  gl_Position = uProj * uView * w;
}`;
const FS = `
precision highp float;
uniform float uGlow; uniform vec3 uEye; uniform vec3 uCam; uniform float uDark; uniform sampler2D uTex; uniform float uAlpha;
varying vec3 vN; varying vec3 vW; varying float vMat; varying vec2 vUV;
vec3 env(vec3 R){
  vec3 c = mix(vec3(0.95, 0.92, 0.9), vec3(0.015, 0.01, 0.04), uDark);
  c += vec3(0.85, 0.27, 0.94) * pow(max(R.x, 0.0), 3.0) * mix(0.35, 0.9, uDark);
  c += vec3(0.43, 0.29, 1.0) * pow(max(-R.x, 0.0), 3.0) * mix(0.3, 0.8, uDark);
  c += vec3(1.0) * pow(max(R.y, 0.0), 10.0) * 1.1;
  return c;
}
void main(){
  vec3 N = normalize(vN);
  vec3 V = normalize(uCam - vW);
  if (dot(N, V) < -0.2) N = -N;
  vec3 R = reflect(-V, N);
  vec3 L = normalize(vec3(-0.5, 0.8, 0.7));
  float dif = max(dot(N, L), 0.0);
  float spec = pow(max(dot(N, normalize(L + V)), 0.0), 80.0);
  float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  float rimR = pow(max(dot(N, normalize(vec3(1.0, 0.2, -0.6))), 0.0), 2.0);
  float rimL = pow(max(dot(N, normalize(vec3(-1.0, 0.3, -0.5))), 0.0), 2.0);
  vec3 rim = (vec3(0.85, 0.27, 0.94) * rimR * 0.9 + vec3(0.43, 0.29, 1.0) * rimL * 0.8) * mix(0.45, 1.0, uDark);
  float amb = mix(0.42, 0.16, uDark);
  vec3 c;
  if (vMat < 0.5) {            // keramik putih mengilap
    c = vec3(0.9, 0.89, 0.95) * (amb + 0.66 * dif) + env(R) * (0.1 + 0.55 * fr) + spec * 0.9 + rim * 0.55;
  } else if (vMat < 1.5) {     // kaca hitam
    c = vec3(0.012, 0.01, 0.025) + env(R) * (0.25 + 0.6 * fr) * mix(0.7, 1.0, uDark) + spec * 1.2 + rim * 0.25;
  } else if (vMat < 2.5) {     // bagian menyala
    c = uEye * (1.15 * uGlow) + vec3(0.08) * uGlow;
  } else if (vMat < 3.5) {     // logam gelap
    c = vec3(0.05, 0.045, 0.08) * (0.4 + dif) + env(R) * (0.15 + 0.45 * fr) + spec * 0.6 + rim * 0.35;
  } else if (vMat < 4.5) {     // layar bergambar
    vec2 rr = vec2(0.035, 0.06); vec2 dd = max(abs(vUV - 0.5) - (0.5 - rr), 0.0) / rr; if (length(dd) > 1.0) discard; // sudut layar membulat
    c = texture2D(uTex, vUV).rgb * 1.02 + spec * 0.25 + fr * 0.08;
  } else {                     // furnitur: putih susu lembut
    c = mix(vec3(0.96, 0.93, 0.98), vec3(0.2, 0.17, 0.3), uDark) * (0.5 + 0.5 * dif) + env(R) * 0.15 * fr + spec * 0.35;
  }
  gl_FragColor = vec4(c * uAlpha, uAlpha);
}`;

export const MAT = { WHITE: 0, GLASS: 1, GLOW: 2, METAL: 3, SCREEN: 4, FURN: 5 };

export function createKit(gl) {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.warn(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const U = Object.fromEntries(['uProj', 'uView', 'uModel', 'uGlow', 'uEye', 'uCam', 'uDark', 'uTex', 'uAlpha'].map((n) => [n, gl.getUniformLocation(prog, n)]));
  const L = Object.fromEntries(['aPos', 'aNor', 'aMat', 'aUV'].map((n) => [n, gl.getAttribLocation(prog, n)]));
  Object.values(L).forEach((l) => gl.enableVertexAttribArray(l));
  gl.uniform1f(U.uAlpha, 1);
  gl.uniform3f(U.uEye, 0.9, 0.35, 1.0);

  /* Superelipsoid: bola, kapsul, kotak membulat. Plane: layar datar bergambar. */
  const sp = (x, e) => Math.sign(x) * Math.pow(Math.abs(x), e);
  function part(out, { size: [a, b, c], e = [1, 1], at = [0, 0, 0], rot = [0, 0, 0], mat = 0, seg = 26, plane = false }) {
    const M = chain(T(...at), RZ(rot[2]), RY(rot[1]), RX(rot[0]));
    const base = out.pos.length / 3;
    const push = (p, n, uv) => {
      out.pos.push(M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12], M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13], M[2] * p[0] + M[6] * p[1] + M[10] * p[2] + M[14]);
      out.nor.push(M[0] * n[0] + M[4] * n[1] + M[8] * n[2], M[1] * n[0] + M[5] * n[1] + M[9] * n[2], M[2] * n[0] + M[6] * n[1] + M[10] * n[2]);
      out.mat.push(mat); out.uv.push(uv[0], uv[1]);
    };
    if (plane) { // persegi panjang menghadap +z
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => push([x * a, y * b, 0], [0, 0, 1], [(x + 1) / 2, (1 - y) / 2]));
      out.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      return;
    }
    const nu = seg, nv = Math.round(seg * 0.75);
    for (let i = 0; i <= nv; i++) {
      const v = -Math.PI / 2 + (Math.PI * i) / nv;
      for (let j = 0; j <= nu; j++) {
        const u = -Math.PI + (2 * Math.PI * j) / nu;
        const p = [a * sp(Math.cos(v), e[0]) * sp(Math.cos(u), e[1]), b * sp(Math.sin(v), e[0]), c * sp(Math.cos(v), e[0]) * sp(Math.sin(u), e[1])];
        let n = [sp(Math.cos(v), 2 - e[0]) * sp(Math.cos(u), 2 - e[1]) / a, sp(Math.sin(v), 2 - e[0]) / b, sp(Math.cos(v), 2 - e[0]) * sp(Math.sin(u), 2 - e[1]) / c];
        const l = Math.hypot(...n) || 1;
        push(p, n.map((x) => x / l), [0, 0]);
      }
    }
    for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) {
      const k = base + i * (nu + 1) + j, k2 = k + nu + 1;
      out.idx.push(k, k2, k + 1, k2, k2 + 1, k + 1);
    }
  }
  function group(parts) {
    const out = { pos: [], nor: [], mat: [], uv: [], idx: [] };
    parts.forEach((p) => part(out, p));
    const mk = (arr, tgt = gl.ARRAY_BUFFER, Type = Float32Array) => { const b = gl.createBuffer(); gl.bindBuffer(tgt, b); gl.bufferData(tgt, new Type(arr), gl.STATIC_DRAW); return b; };
    return { pos: mk(out.pos), nor: mk(out.nor), mat: mk(out.mat), uv: mk(out.uv), idx: mk(out.idx, gl.ELEMENT_ARRAY_BUFFER, Uint16Array), n: out.idx.length };
  }
  function draw(g, model) {
    gl.uniformMatrix4fv(U.uModel, false, model);
    gl.bindBuffer(gl.ARRAY_BUFFER, g.pos); gl.vertexAttribPointer(L.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, g.nor); gl.vertexAttribPointer(L.aNor, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, g.mat); gl.vertexAttribPointer(L.aMat, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, g.uv); gl.vertexAttribPointer(L.aUV, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.idx);
    gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0);
  }
  /* Tekstur dari gambar (Cloudinary) atau dari kanvas 2D */
  function texture(src) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([60, 40, 110, 255]));
    const set = (img) => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    if (typeof src === 'string') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => set(img);
      img.src = src;
    } else if (src) set(src);
    return { tex: t, update: set };
  }

  const { WHITE: W0, GLASS, GLOW, METAL } = MAT;
  const parts = {
    // Badan (titik 0 = pinggang)
    torso: group([
      { size: [0.92, 0.66, 0.56], e: [0.6, 0.7], at: [0, 0.58, 0], mat: W0 },
      { size: [0.5, 0.42, 0.4], e: [0.5, 0.8], at: [0, -0.28, 0], mat: GLASS },
      { size: [0.16, 0.16, 0.05], at: [0, 0.62, 0.63], mat: GLOW },
      { size: [0.3, 0.3, 0.06], at: [0, 0.62, 0.6], mat: METAL },
      { size: [0.62, 0.26, 0.44], e: [0.55, 0.7], at: [0, -0.88, 0], mat: W0 },
      { size: [0.2, 0.22, 0.2], e: [0.2, 1], at: [0, 1.36, 0], mat: METAL },
      { size: [0.27, 0.05, 0.27], e: [0.3, 1], at: [0, 1.25, 0], mat: GLASS },
      { size: [0.22, 0.22, 0.22], at: [1.1, 0.85, 0], mat: METAL },
      { size: [0.22, 0.22, 0.22], at: [-1.1, 0.85, 0], mat: METAL },
      { size: [0.36, 0.3, 0.36], e: [0.75, 0.85], at: [1.12, 0.98, 0], mat: W0 },
      { size: [0.36, 0.3, 0.36], e: [0.75, 0.85], at: [-1.12, 0.98, 0], mat: W0 },
      { size: [0.2, 0.2, 0.2], at: [0.36, -1.0, 0], mat: METAL },
      { size: [0.2, 0.2, 0.2], at: [-0.36, -1.0, 0], mat: METAL },
    ]),
    // Kepala (titik 0 = ujung leher)
    head: group([
      { size: [0.58, 0.64, 0.6], e: [0.75, 0.85], at: [0, 0.6, 0], mat: W0 },
      { size: [0.5, 0.28, 0.22], e: [0.45, 0.6], at: [0, 0.6, 0.44], mat: GLASS },
      { size: [0.12, 0.045, 0.04], e: [0.5, 0.5], at: [-0.18, 0.62, 0.65], mat: GLOW },
      { size: [0.12, 0.045, 0.04], e: [0.5, 0.5], at: [0.18, 0.62, 0.65], mat: GLOW },
      { size: [0.2, 0.07, 0.2], e: [0.25, 1], at: [0.58, 0.58, 0], rot: [0, 0, Math.PI / 2], mat: METAL },
      { size: [0.2, 0.07, 0.2], e: [0.25, 1], at: [-0.58, 0.58, 0], rot: [0, 0, Math.PI / 2], mat: METAL },
      { size: [0.07, 0.07, 0.07], at: [0.66, 0.58, 0], mat: GLOW },
      { size: [0.07, 0.07, 0.07], at: [-0.66, 0.58, 0], mat: GLOW },
      { size: [0.05, 0.16, 0.3], e: [0.4, 0.6], at: [0, 1.2, -0.05], mat: METAL },
    ]),
    // Lengan atas (titik 0 = bahu) & lengan bawah (titik 0 = siku)
    upper: group([{ size: [0.18, 0.52, 0.18], e: [0.7, 1], at: [0, -0.62, 0], mat: W0 }, { size: [0.17, 0.17, 0.17], at: [0, -1.22, 0], mat: METAL }]),
    fore: group([{ size: [0.16, 0.48, 0.16], e: [0.7, 1], at: [0, -0.54, 0], mat: W0 }, { size: [0.16, 0.2, 0.11], e: [0.5, 0.7], at: [0, -1.18, 0], mat: GLASS }]),
    // Paha (titik 0 = pinggul) & betis (titik 0 = lutut)
    thigh: group([{ size: [0.22, 0.55, 0.22], e: [0.7, 1], at: [0, -0.6, 0], mat: W0 }, { size: [0.19, 0.19, 0.19], at: [0, -1.18, 0], mat: METAL }]),
    shin: group([{ size: [0.2, 0.5, 0.2], e: [0.7, 1], at: [0, -0.56, 0], mat: W0 }, { size: [0.22, 0.12, 0.36], e: [0.5, 0.6], at: [0, -1.12, 0.1], mat: GLASS }]),
  };
  return { gl, U, L, group, draw, texture, parts };
}

/* Gambar seluruh robot dengan pose tertentu.
   pose: { root, headYaw, headPitch, arms: [[pitch, roll, elbow], [..]], legs: [[hip, knee], [..]] } */
export function drawRobot(kit, pose) {
  const { parts: P, draw } = kit;
  const root = pose.root;
  draw(P.torso, root);
  draw(P.head, chain(root, T(0, 1.42, 0), RY(pose.headYaw || 0), RX(pose.headPitch || 0)));
  const hands = [];
  [1, -1].forEach((side, i) => {
    const [pitch, roll, elbow, twist = 0] = pose.arms[i];
    const sh = chain(root, T(1.1 * side, 0.85, 0), RX(-pitch), RZ(roll * side), RY(twist * side));
    draw(P.upper, sh);
    const el = chain(sh, T(0, -1.22, 0), RX(-elbow));
    draw(P.fore, el);
    hands.push(chain(el, T(0, -1.2, 0)));
  });
  if (pose.legs) [1, -1].forEach((side, i) => {
    const [hip, knee, spread = 0.06] = pose.legs[i];
    const th = chain(root, T(0.36 * side, -1.0, 0), RX(-hip), RZ(spread * side));
    draw(P.thigh, th);
    draw(P.shin, chain(th, T(0, -1.18, 0), RX(knee)));
  });
  return hands;
}
