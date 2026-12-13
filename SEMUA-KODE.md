# Semua kode portofolio Ocha (urut dari awal sampai akhir)

Buat file dengan nama dan folder persis seperti judul tiap bagian, lalu salin isinya. Atau pakai saja file zip-nya, isinya sama.

## Struktur folder

```text
ocha-portfolio/
├── package.json
├── astro.config.mjs
├── .gitignore
├── src/data/site.js
├── src/styles/global.css
├── src/layouts/Base.astro
├── src/pages/index.astro
├── src/components/Loader.astro
├── src/components/Nav.astro
├── src/components/Hero.astro
├── src/components/Burst.astro
├── src/components/AboutLight.astro
├── src/components/AboutDark.astro
├── src/components/Services.astro
├── src/components/Works.astro
├── src/components/Contact.astro
├── src/scripts/main.js
├── public/favicon.svg
```


## 1. `package.json`

```json
{
  "name": "ocha-portfolio",
  "type": "module",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "astro": "^5.0.0"
  }
}
```


## 2. `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';

// Ganti dengan alamat situsmu setelah deploy, misalnya https://ocha.pages.dev
export default defineConfig({
  site: 'https://ocha.pages.dev',
});
```


## 3. `.gitignore`

```text
node_modules/
dist/
.astro/
.DS_Store
```


## 4. `src/data/site.js`

```js
// =====================================================================
//  SEMUA ISI WEBSITE ADA DI FILE INI.
//  Mau ganti teks, link, atau tambah karya? Cukup edit di sini.
// =====================================================================

// ---------- Cloudinary ----------
// cloudName diambil dari link Cloudinary-mu: res.cloudinary.com/<cloudName>/...
export const CLOUDINARY = {
  cloudName: 't2qfzrh1',
  // Folder di Cloudinary. Semua fotomu ada di Home (tanpa folder), jadi dikosongkan.
  folder: '',
};

/**
 * Bikin URL gambar Cloudinary yang otomatis dikompres (f_auto,q_auto).
 * path  : nama file tanpa ekstensi, contoh 'design1'
 * width : lebar gambar yang diminta (Cloudinary akan resize otomatis)
 */
export function cld(path, width = 600, useFolder = true) {
  const id = useFolder && CLOUDINARY.folder ? `${CLOUDINARY.folder}/${path}` : path;
  return `https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/upload/f_auto,q_auto,w_${width}/${id}`;
}

// ---------- Profil ----------
export const profile = {
  name: 'Ocha Della',
  short: 'ocha',
  roles: ['Graphic Designer', 'UI/UX Designer', 'Frontend Developer'],
  study: 'D4 Teknik Informatika',
  tagline: 'Creativity in every frame.',
  intro:
    'Aku mendesain visual, merancang pengalaman pengguna, dan membangun website yang rapi, hidup, dan punya tujuan.',
  about:
    'Berawal dari anak IT, aku jatuh cinta pada desain. Sekarang aku menggabungkan keduanya: membuat konten dan identitas visual, merancang UI/UX yang nyaman dipakai, lalu mewujudkannya jadi website yang benar-benar jalan.',
  email: 'ochadella66@gmail.com',
  phone: '+62 821 4206 3367',
  whatsapp: 'https://wa.me/6282142063367',
  cv: 'https://drive.google.com/file/d/1rg4ceAueS6NksU__Bkgl25oefaSwe_Mv/view?usp=sharing',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com/chdelf' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ochadella' },
    { label: 'GitHub', url: 'https://github.com/ochadella' },
  ],
  // Foto tanpa background (Cloudinary: ocha-tanpa-background)
  photo: cld('ocha-tanpa-background', 1000),
};

// ---------- Tools (logo yang keluar saat foto di-hover & marquee di hero) ----------
// label = teks di logo, bg = warna kotak, fg = warna tulisan
export const tools = [
  { label: 'Ps', name: 'Photoshop', bg: '#001E36', fg: '#31A8FF' },
  { label: 'Ai', name: 'Illustrator', bg: '#330000', fg: '#FF9A00' },
  { label: 'Ae', name: 'After Effects', bg: '#00005B', fg: '#9999FF' },
  { label: 'Pr', name: 'Premiere Pro', bg: '#00005B', fg: '#EA77FF' },
  { label: 'Lr', name: 'Lightroom', bg: '#001E36', fg: '#31A8FF' },
  { label: 'Cv', name: 'Canva', bg: '#7D2AE8', fg: '#FFFFFF' },
  { label: 'Fg', name: 'Figma', bg: '#1E1E1E', fg: '#F24E1E' },
  { label: 'Cc', name: 'CapCut', bg: '#111111', fg: '#FFFFFF' },
  { label: '</>', name: 'HTML & CSS', bg: '#E34F26', fg: '#FFFFFF' },
  { label: 'JS', name: 'JavaScript', bg: '#F7DF1E', fg: '#1A1A1A' },
  { label: 'Lv', name: 'Laravel', bg: '#FF2D20', fg: '#FFFFFF' },
  { label: 'Tw', name: 'Tailwind CSS', bg: '#0B1120', fg: '#38BDF8' },
  { label: 'As', name: 'Astro', bg: '#17191E', fg: '#FF5D01' },
  { label: 'VS', name: 'VS Code', bg: '#0065A9', fg: '#FFFFFF' },
];

// Logo yang "meletus" keluar dari badan saat di-hover.
// x, y = posisi (persen) relatif ke kotak foto, r = rotasi (derajat)
export const burst = [
  { tool: 'Ps', x: -8, y: 18, r: -12 },
  { tool: 'Ai', x: 106, y: 12, r: 10 },
  { tool: 'Ae', x: -16, y: 52, r: 8 },
  { tool: 'Pr', x: 112, y: 48, r: -9 },
  { tool: 'Lr', x: -4, y: 84, r: 12 },
  { tool: 'Cv', x: 104, y: 82, r: -6 },
  { tool: 'Fg', x: 50, y: -6, r: 6 },
  { tool: '</>', x: 22, y: 2, r: -8 },
  { tool: 'JS', x: 80, y: 0, r: 9 },
];

// ---------- Layanan ----------
export const services = [
  {
    no: '01',
    title: 'Graphic Design & Branding',
    desc: 'Poster event, identitas visual, maskot, dan materi promosi yang konsisten.',
    tags: ['Photoshop', 'Illustrator', 'Canva'],
  },
  {
    no: '02',
    title: 'Social Media & Video',
    desc: 'Feed, carousel, reels, dan video company profile yang enak ditonton.',
    tags: ['Premiere Pro', 'After Effects', 'CapCut'],
  },
  {
    no: '03',
    title: 'UI/UX Design',
    desc: 'Riset sederhana, user flow, wireframe, sampai prototype interaktif di Figma.',
    tags: ['Figma', 'Prototyping', 'User flow'],
  },
  {
    no: '04',
    title: 'Frontend Development',
    desc: 'Mengubah desain jadi website responsif yang cepat, rapi, dan beranimasi.',
    tags: ['HTML/CSS/JS', 'Laravel', 'Astro'],
  },
];

export const stats = [
  { value: '33+', label: 'Desain & foto' },
  { value: '15+', label: 'Video & reels' },
  { value: '5', label: 'Website & prototype' },
];

// ---------- Karya: Desain (Cloudinary: designX) ----------
export const designs = [
  { file: 'design20', title: 'AIRCON 3.0 · Lomba Karya Tulis Ilmiah', cat: 'Poster' },
  { file: 'design21', title: 'Introduce Mascot', cat: 'Poster' },
  { file: 'design22', title: 'Mascot Design · Juju', cat: 'Maskot' },
  { file: 'design23', title: 'Filosofi Maskot', cat: 'Maskot' },
  { file: 'design24', title: 'Academic Competition & Exploration', cat: 'Poster' },
  { file: 'design25', title: 'AIRCON 3.0 · Poster Lomba', cat: 'Poster' },
  { file: 'design26', title: 'AIRCON 3.0 · Cerdas Cermat', cat: 'Poster' },
  { file: 'design30', title: 'Grand Design CERITALOKA', cat: 'Branding', link: 'https://www.instagram.com/p/DVhoomRCUbO/' },
  { file: 'design31', title: 'Instagram Feed', cat: 'Social media', link: 'https://www.instagram.com/p/DWomC3lE-qS/' },
  { file: 'design32', title: 'Coming Soon · Darul Arqam Dasar', cat: 'Social media', link: 'https://www.instagram.com/p/DW32zWCkWMy/' },
  { file: 'design33', title: 'Papa Dad', cat: 'Social media', link: 'https://www.instagram.com/p/DXO3KzyEQ4O/' },
  { file: 'design1', title: 'Announce Poster', cat: 'Poster' },
  { file: 'design2', title: 'Instagram Feed Layout', cat: 'Social media' },
  { file: 'design4', title: 'Brand Identity', cat: 'Branding' },
  { file: 'design5', title: 'Social Media Campaign', cat: 'Social media' },
  { file: 'design6', title: 'Urban Poster', cat: 'Poster' },
  { file: 'design8', title: 'Branding Kit', cat: 'Branding' },
  { file: 'design9', title: 'Instagram Story Template', cat: 'Social media' },
  { file: 'design27', title: 'Instagram Feed Layout', cat: 'Social media' },
  { file: 'design28', title: 'Add Yours', cat: 'Social media' },
  { file: 'design29', title: 'Add Yours', cat: 'Social media' },
  { file: 'design3', title: 'Party Photography', cat: 'Foto' },
  { file: 'design7', title: 'Landscape Session', cat: 'Foto' },
  { file: 'design14', title: 'Cinema Photography', cat: 'Foto' },
  { file: 'design10', title: 'Landscape Photography', cat: 'Foto' },
  { file: 'design11', title: 'Random Photography', cat: 'Foto' },
  { file: 'design12', title: 'Random Photography', cat: 'Foto' },
  { file: 'design13', title: 'Landscape Photography', cat: 'Foto' },
  { file: 'design15', title: 'Lifestyle Photography', cat: 'Foto' },
  { file: 'design16', title: 'Event Photography', cat: 'Foto' },
  { file: 'design17', title: 'Street Photography', cat: 'Foto' },
  { file: 'design18', title: 'Party Photography', cat: 'Foto' },
  { file: 'design19', title: 'Street Photography', cat: 'Foto' },
];

// ---------- Karya: Video (Cloudinary: videoX) ----------
// Cek lagi pasangan thumbnail & link-nya ya, sesuaikan kalau ada yang tertukar.
export const videos = [
  { file: 'video1', title: 'Company Profile BEM UNAIR', link: 'https://youtu.be/C-ZxXGp47F0' },
  { file: 'video2', title: 'Konten Besar AMERTA', link: 'https://youtu.be/vYQh6Y_dUOg' },
  { file: 'video3', title: 'Riset Kita Vol. 1', link: 'https://www.instagram.com/reel/DLfHiN_t2dF/' },
  { file: 'video4', title: 'After Movie Airlangga Convention', link: 'https://www.instagram.com/reel/DSSJlUnExip/' },
  { file: 'video5', title: 'Content', link: 'https://www.instagram.com/reel/DTDicIoEupd/' },
  { file: 'video6', title: 'Poster Promotion', link: 'https://www.instagram.com/reel/DKwr42jyiLT/' },
  { file: 'video7', title: 'Research Video', link: 'https://www.instagram.com/reel/DQQtHkJEu-M/' },
  { file: 'video8', title: 'Introduce', link: 'https://www.instagram.com/reel/DNiAWRPx7sW/' },
  { file: 'video9', title: 'Poster Promotion', link: 'https://www.instagram.com/reel/DVpUOF7k1AS/' },
  { file: 'video10', title: 'Transition Video Edit', link: 'https://www.instagram.com/reel/DKycbFmS92F/' },
  { file: 'video11', title: 'Apa Kata Mereka?', link: 'https://www.instagram.com/reel/DVtWXJjCUXm/' },
  { file: 'video12', title: 'Konten Sosial Media', link: 'https://www.instagram.com/reel/DbIW0yhS7WQ/' },
];

// ---------- Karya: UI/UX ----------
export const uiux = [
  {
    file: 'trashine',
    title: 'Trashine · Prototype Aplikasi',
    desc: 'Prototype interaktif untuk tugas UAS: user flow, wireframe, dan UI lengkap di Figma.',
    tags: ['Figma', 'Prototype', 'UI/UX'],
    link: 'https://www.figma.com/proto/UKBZWy3krmz6w3xntTDbhY/project-uas?node-id=4-2375&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A2375',
    cta: 'Coba prototype',
  },
  {
    file: '',
    title: 'Website Video Demo',
    desc: 'Rekaman demo alur penggunaan website dari sisi pengguna.',
    tags: ['UX flow', 'Demo'],
    link: 'https://drive.google.com/file/d/1rm7L6qDHv_0xvW5N-9KISGofbjBLUxMU/view',
    cta: 'Tonton demo',
  },
];

// ---------- Karya: Website / Frontend ----------
export const webs = [
  {
    file: '',
    live: 'https://rshp.vercel.app/',
    title: 'RSHP Website',
    desc: 'Website informasi yang responsif, di-deploy di Vercel.',
    tags: ['Frontend', 'Responsive', 'Vercel'],
    link: 'https://rshp.vercel.app/',
  },
  {
    file: 'forfazaproject',
    title: 'Forfaza Project',
    desc: 'Website interaktif personal dengan animasi dan desain yang hangat.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ochadella.github.io/forfaza/',
  },
  {
    file: 'foraraloterbaik',
    title: 'Foraraloterbaik Project',
    desc: 'Website ucapan interaktif yang di-hosting gratis di GitHub Pages.',
    tags: ['HTML', 'CSS', 'GitHub Pages'],
    link: 'https://ochadella.github.io/foraraloterbaik/',
  },
];
```


## 5. `src/styles/global.css`

```css
/* =====================================================================
   TEMA WARNA
   - Terang  : L10 Butter Lilac  (default)
   - Gelap   : D10 Cosmic Fuchsia (otomatis kalau laptop/HP pengunjung pakai dark mode)
   Ganti warna cukup di dua blok variabel di bawah ini.
   ===================================================================== */
:root {
  --bg: #fffbf0;
  --bg2: #fbf3df;
  --ink: #24183a;
  --muted: #7a6e86;
  --p: #7e5bef;   /* warna utama */
  --s: #f78fb3;   /* aksen 1 */
  --t: #ffb86b;   /* aksen 2 */
  --line: rgba(36, 24, 58, 0.09);
  --glass: rgba(255, 255, 255, 0.6);
  --glassb: rgba(255, 255, 255, 0.95);
  --blur-txt: color-mix(in srgb, var(--p) 16%, transparent);
  --grid: rgba(36, 24, 58, 0.045);
  --glow: color-mix(in srgb, var(--p) 45%, transparent);
  --grad: linear-gradient(100deg, var(--s), var(--p) 50%, var(--t));
  --btn: linear-gradient(100deg, var(--s), var(--p));
  --curtain: #fbf3df;
  color-scheme: light;

  --f-disp: 'Inter Tight', 'Inter', system-ui, sans-serif;
  --f-serif: 'Instrument Serif', Georgia, serif;
  --f-body: 'DM Sans', system-ui, sans-serif;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --pop: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Tema gelap: dipakai kalau sistem pengunjung dark mode (kecuali dia pilih terang),
   atau kalau dia menekan tombol tema dan memilih gelap. */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    --bg: #0a0620; --bg2: #110a2e; --ink: #f5f3ff; --muted: #a9a2d0;
    --p: #6d4bff; --s: #d946ef; --t: #f0abfc;
    --line: rgba(255, 255, 255, 0.1); --glass: rgba(255, 255, 255, 0.06); --glassb: rgba(255, 255, 255, 0.14);
    --blur-txt: color-mix(in srgb, var(--s) 24%, transparent); --grid: rgba(255, 255, 255, 0.04);
    --glow: color-mix(in srgb, var(--s) 55%, transparent); --curtain: #110a2e; color-scheme: dark;
  }
}
:root[data-theme='dark'] {
  --bg: #0a0620; --bg2: #110a2e; --ink: #f5f3ff; --muted: #a9a2d0;
  --p: #6d4bff; --s: #d946ef; --t: #f0abfc;
  --line: rgba(255, 255, 255, 0.1); --glass: rgba(255, 255, 255, 0.06); --glassb: rgba(255, 255, 255, 0.14);
  --blur-txt: color-mix(in srgb, var(--s) 24%, transparent); --grid: rgba(255, 255, 255, 0.04);
  --glow: color-mix(in srgb, var(--s) 55%, transparent); --curtain: #110a2e; color-scheme: dark;
}

/* Bagian yang beda tampilan antara terang & gelap (section "Tentang aku") */
.only-dark { display: none; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .only-dark { display: block; }
  :root:not([data-theme='light']) .only-light { display: none; }
}
:root[data-theme='dark'] .only-dark { display: block; }
:root[data-theme='dark'] .only-light { display: none; }

/* ===================================================================== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg); color: var(--ink); font-family: var(--f-body);
  line-height: 1.55; -webkit-font-smoothing: antialiased; overflow-x: hidden;
  transition: background 0.5s, color 0.5s;
}
body.is-loading { overflow: hidden; }
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; height: auto; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
::selection { background: var(--s); color: #fff; }

.wrap { width: min(1280px, 100% - 3rem); margin-inline: auto; }
.disp { font-family: var(--f-disp); font-weight: 800; letter-spacing: -0.045em; }
.serif { font-family: var(--f-serif); font-style: italic; font-weight: 400; letter-spacing: -0.01em; }
.grad { background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.label { font-size: 0.8rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--muted); font-weight: 500; }
.glass {
  background: var(--glass); border: 1px solid var(--glassb); border-radius: 24px;
  -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px);
}
.orb { position: absolute; border-radius: 50%; filter: blur(110px); pointer-events: none; }
.gridbg {
  position: absolute; inset: 0; pointer-events: none;
  background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 72px 72px;
}
.grain {
  position: fixed; inset: 0; pointer-events: none; z-index: 90; opacity: 0.05; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>");
}

.btn {
  display: inline-flex; align-items: center; gap: 0.6rem; padding: 1rem 1.7rem; border-radius: 99px;
  font-weight: 600; font-size: 0.95rem; transition: transform 0.4s var(--pop), box-shadow 0.4s;
}
.btn:hover { transform: translateY(-3px); }
.btn.pri { background: var(--btn); color: #fff; box-shadow: 0 14px 34px -12px var(--glow); }
.btn.pri:hover { box-shadow: 0 20px 44px -10px var(--glow); }
.btn.sec { border: 1px solid var(--glassb); background: var(--glass); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }

/* Kotak logo tools */
.tile {
  --size: 60px;
  width: var(--size); height: var(--size); border-radius: calc(var(--size) * 0.26); flex: none;
  display: grid; place-items: center; background: var(--tb); color: var(--tf);
  font: 800 calc(var(--size) * 0.36) / 1 'Inter', sans-serif; letter-spacing: -0.02em;
  box-shadow: 0 14px 30px -10px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.15), inset 0 -3px 0 rgba(0, 0, 0, 0.25);
}

/* Animasi muncul saat di-scroll */
[data-reveal] { opacity: 0; transform: translateY(40px); transition: opacity 1s var(--ease), transform 1s var(--ease); transition-delay: var(--d, 0s); }
[data-reveal].in { opacity: 1; transform: none; }

/* ===================== LOADER ===================== */
.loader { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; pointer-events: none; }
.loader .half { position: absolute; top: 0; bottom: 0; width: 50.5%; background: var(--curtain); transition: transform 1.1s var(--ease); }
.loader .half.l { left: 0; }
.loader .half.r { right: 0; }
.loader .beam {
  position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; transform: translateX(-50%); background: var(--s);
  box-shadow: 0 0 30px 6px var(--s); opacity: 0; transition: opacity 0.5s;
}
.loader .ld-inner { position: relative; z-index: 2; width: min(1100px, 92vw); text-align: center; transition: opacity 0.5s, transform 0.8s var(--ease); }
.loader svg { width: 100%; height: auto; overflow: visible; }
.ld-name, .ld-sub {
  font-family: var(--f-disp); font-weight: 800; fill: url(#ldGrad); fill-opacity: 0;
  stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 1400; stroke-dashoffset: 1400; paint-order: stroke;
}
.ld-name { font-size: 300px; letter-spacing: -14px; }
.ld-sub { font-size: 92px; letter-spacing: 34px; stroke-width: 1; stroke-dasharray: 600; stroke-dashoffset: 600; }
.loader.go .ld-name { animation: draw 2.2s var(--ease) forwards, fillin 0.9s ease 1.7s forwards; }
.loader.go .ld-sub { animation: draw 2s var(--ease) 0.35s forwards, fillin 0.9s ease 1.9s forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@keyframes fillin { to { fill-opacity: 1; stroke-opacity: 0.25; } }
.ld-meta { display: flex; justify-content: space-between; align-items: end; margin-top: 1.5rem; }
.ld-count { font-family: var(--f-disp); font-weight: 800; font-size: 3rem; letter-spacing: -0.04em; line-height: 1; }
.ld-bar { height: 2px; background: var(--line); margin-top: 1rem; border-radius: 9px; overflow: hidden; }
.ld-bar i { display: block; height: 100%; width: 0; background: var(--btn); }
.loader.done .half.l { transform: translateX(-101%); }
.loader.done .half.r { transform: translateX(101%); }
.loader.done .beam { opacity: 1; }
.loader.done .ld-inner { opacity: 0; transform: scale(1.06); }
.loader.gone { display: none; }

/* ===================== NAV ===================== */
.nav { position: fixed; top: 1.2rem; left: 0; right: 0; z-index: 50; transition: transform 0.5s var(--ease); }
.nav.hide { transform: translateY(-140%); }
.nav .wrap { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.logo { font-family: var(--f-disp); font-weight: 800; font-size: 1.5rem; letter-spacing: -0.04em; }
.logo b { color: var(--s); }
.nav-links { display: flex; gap: 0.25rem; padding: 0.4rem; border-radius: 99px; }
.nav-links a { padding: 0.55rem 1.1rem; border-radius: 99px; font-size: 0.9rem; font-weight: 500; color: var(--muted); transition: background 0.3s, color 0.3s; }
.nav-links a:hover, .nav-links a.on { background: var(--ink); color: var(--bg); }
.nav-right { display: flex; align-items: center; gap: 0.6rem; }
.theme-btn { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; font-size: 0.75rem; font-weight: 700; }
.theme-btn svg { width: 20px; height: 20px; }
.theme-btn svg[hidden] { display: none; }
.nav-cta { padding: 0.8rem 1.3rem; font-size: 0.85rem; }

/* ===================== HERO ===================== */
.hero { position: relative; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; padding: 7rem 0 9rem; text-align: center; }
.hero .orb.a { width: 60vw; height: 36vw; background: var(--p); opacity: 0.28; left: 20vw; top: 22%; }
.hero .orb.b { width: 30vw; height: 30vw; background: var(--s); opacity: 0.18; right: -6vw; top: 6%; }
.hero-title { font-size: clamp(3.4rem, 11.5vw, 11rem); line-height: 0.9; margin: 1.4rem 0 1.6rem; }
.hero-title .serif { display: inline-block; font-size: 1.1em; padding: 0 0.08em 0.06em 0; }
.hero-title .line { display: block; overflow: hidden; padding-bottom: 0.04em; }
.hero-title .line > span { display: inline-block; transform: translateY(110%); transition: transform 1.2s var(--ease); }
body.loaded .hero-title .line > span { transform: none; }
body.loaded .hero-title .line:nth-child(2) > span { transition-delay: 0.12s; }
.hero-sub { max-width: 560px; margin: 0 auto; color: var(--muted); font-size: 1.1rem; }
.hero-cta { display: flex; gap: 0.75rem; justify-content: center; margin-top: 2.2rem; flex-wrap: wrap; }
.hero-fade { opacity: 0; transform: translateY(20px); transition: opacity 1s var(--ease) 0.4s, transform 1s var(--ease) 0.4s; }
body.loaded .hero-fade { opacity: 1; transform: none; }
.roles { display: inline-flex; gap: 0.6rem; flex-wrap: wrap; justify-content: center; }
.roles span { padding: 0.45rem 0.9rem; border-radius: 99px; font-size: 0.82rem; font-weight: 500; }

.tool-marquee { position: absolute; left: -5%; right: -5%; bottom: 2.4rem; transform: rotate(-3deg); overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.tool-track { display: flex; gap: 1rem; width: max-content; animation: slide 40s linear infinite; padding: 1rem 0; }
.tool-track .tile { --size: 58px; }

/* ===================== MARQUEE UMUM ===================== */
@keyframes slide { to { transform: translateX(-50%); } }

/* ===================== ABOUT ===================== */
.about { position: relative; overflow: hidden; background: var(--bg2); }
.about-inner { position: relative; height: min(900px, 100svh); min-height: 720px; }
.photo-box { position: absolute; left: 50%; bottom: 0; width: min(560px, 80vw); aspect-ratio: 810 / 826; transform: translateX(-50%); z-index: 5; }
.photo-box img.me { position: absolute; inset: auto 0 0 0; width: 100%; z-index: 3; }

/* Logo yang keluar dari badan saat di-hover */
.burst .tile { --size: 70px; position: absolute; left: 50%; top: 45%; z-index: 4; opacity: 0; transform: translate(-50%, -50%) scale(0.2) rotate(0deg); transition: left 0.75s var(--pop), top 0.75s var(--pop), transform 0.75s var(--pop), opacity 0.4s; transition-delay: calc(var(--i) * 45ms); }
.burst.is-open .tile { left: var(--x); top: var(--y); opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(var(--r)); }
.burst.is-open .tile span { animation: bob 3.2s ease-in-out calc(var(--i) * -0.4s) infinite; display: block; }
@keyframes bob { 50% { transform: translateY(-8px); } }
.burst-hint { position: absolute; z-index: 6; left: 78%; top: 66%; white-space: nowrap; padding: 0.5rem 1rem; border-radius: 99px; font-size: 0.8rem; font-weight: 600; display: flex; gap: 0.5rem; align-items: center; transition: opacity 0.3s; }
.burst-hint i { width: 8px; height: 8px; border-radius: 50%; background: var(--s); box-shadow: 0 0 10px var(--s); animation: pulse 1.6s infinite; }
.burst.is-open .burst-hint { opacity: 0; }
@keyframes pulse { 50% { transform: scale(1.6); opacity: 0.5; } }

/* versi terang: poster nama besar */
.poster-a { position: absolute; left: 0; right: 0; top: 10%; text-align: center; font-size: clamp(6rem, 21vw, 19rem); line-height: 0.82; letter-spacing: -0.06em; }
.poster-b { position: absolute; left: 0; right: 0; top: calc(10% + 0.8 * clamp(6rem, 21vw, 19rem)); text-align: center; font-size: clamp(6rem, 21vw, 19rem); line-height: 0.82; letter-spacing: -0.06em; color: transparent; -webkit-text-stroke: 2px color-mix(in srgb, var(--ink) 28%, transparent); }
.quote { position: absolute; z-index: 6; font-size: clamp(1.1rem, 2vw, 1.9rem); color: var(--s); }
.quote.q1 { left: 4%; top: 50%; transform: rotate(-8deg); }
.quote.q2 { right: 3%; top: 56%; transform: rotate(6deg); }
.about .lbl { position: absolute; left: 0; top: 3.5rem; z-index: 6; }
.about-card { position: absolute; z-index: 4; max-width: 280px; padding: 1.2rem 1.4rem; font-size: 0.95rem; color: var(--muted); }
.about-card b { color: var(--ink); display: block; font-family: var(--f-disp); font-size: 1.15rem; margin-bottom: 0.3rem; letter-spacing: -0.02em; }
.about-card.c1 { left: 0; bottom: 3rem; }
.about-card.c2 { right: 0; bottom: 3rem; }

/* versi gelap: echo */
.about-dark .glowfloor { position: absolute; left: 0; right: 0; bottom: 0; height: 60%; background: linear-gradient(transparent, color-mix(in srgb, var(--p) 38%, transparent)); }
.echo-box { position: absolute; left: 50%; bottom: 0; width: min(560px, 80vw); aspect-ratio: 810 / 826; transform: translateX(-50%); z-index: 4; }
.echo { position: absolute; inset: auto 0 0 0; width: 100%; filter: saturate(0) brightness(1.7) blur(1px); mix-blend-mode: screen; z-index: 1; animation: echo 6s ease-in-out infinite; }
.echo.e1 { --dx: -26%; opacity: 0.1; }
.echo.e2 { --dx: 26%; opacity: 0.1; }
.echo.e3 { --dx: -14%; opacity: 0.17; animation-delay: -1s; }
.echo.e4 { --dx: 14%; opacity: 0.17; animation-delay: -1s; }
@keyframes echo { 0%, 100% { transform: translateX(var(--dx)); } 50% { transform: translateX(calc(var(--dx) * 0.7)); } }
.hi-l { position: absolute; left: 0; top: 16%; z-index: 6; font-size: clamp(4rem, 9vw, 8.5rem); line-height: 0.9; }
.hi-r { position: absolute; right: 0; top: 20%; z-index: 6; text-align: right; font-size: clamp(4rem, 9vw, 8.5rem); line-height: 0.9; }
.dark-text { position: absolute; left: 0; bottom: 4rem; z-index: 6; max-width: 340px; color: var(--muted); }
.dark-cta { position: absolute; right: 0; bottom: 4rem; z-index: 6; display: flex; gap: 0.6rem; }

/* ===================== SERVICES ===================== */
.section { position: relative; padding: 8rem 0; overflow: hidden; }
.sec-head { text-align: center; margin-bottom: 3.5rem; }
.sec-head h2 { font-size: clamp(2.6rem, 6vw, 4.8rem); line-height: 1; margin-top: 0.9rem; }
.sec-head p { color: var(--muted); margin-top: 1rem; font-size: 1.05rem; }
.svc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.svc { isolation: isolate; padding: 1.8rem; display: flex; flex-direction: column; gap: 0.9rem; min-height: 300px; transition: transform 0.5s var(--pop), border-color 0.4s; position: relative; overflow: hidden; }
.svc::before { content: ''; position: absolute; inset: 0; background: var(--btn); opacity: 0; transition: opacity 0.5s; z-index: -1; }
.svc:hover { transform: translateY(-8px); border-color: transparent; }
.svc:hover::before { opacity: 0.12; }
.svc .no { color: var(--muted); font-size: 0.85rem; }
.svc h3 { font-family: var(--f-disp); font-size: 1.6rem; line-height: 1.05; letter-spacing: -0.03em; }
.svc p { color: var(--muted); font-size: 0.95rem; flex: 1; }
.chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.chips span { font-size: 0.75rem; padding: 0.3rem 0.7rem; border-radius: 99px; border: 1px solid var(--line); }
.stats { display: flex; justify-content: center; gap: 1rem; margin-top: 2.5rem; flex-wrap: wrap; }
.stat { padding: 1.3rem 1.8rem; min-width: 190px; text-align: center; }
.stat b { display: block; font-family: var(--f-disp); font-size: 2.6rem; letter-spacing: -0.04em; line-height: 1.1; }
.stat span { color: var(--muted); font-size: 0.9rem; }

/* ===================== WORKS ===================== */
.tabs { display: inline-flex; gap: 0.25rem; padding: 0.4rem; border-radius: 99px; margin-top: 1.6rem; flex-wrap: wrap; justify-content: center; }
.tabs button { padding: 0.6rem 1.2rem; border-radius: 99px; font-size: 0.9rem; font-weight: 500; color: var(--muted); transition: background 0.3s, color 0.3s; }
.tabs button[aria-selected='true'] { background: var(--btn); color: #fff; }
.panel[hidden] { display: none; }
.panel { animation: fadeUp 0.6s var(--ease); }
@keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } }

.rows { display: flex; flex-direction: column; gap: 1.2rem; transform: rotate(-4deg); margin: 2rem -6vw; padding: 2rem 0; mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.row { overflow: hidden; }
.row .track { display: flex; gap: 1.1rem; width: max-content; animation: slide var(--dur, 60s) linear infinite; }
.row.rev .track { animation-direction: reverse; }
.rows:hover .track { animation-play-state: paused; }
.wcard { position: relative; flex: none; width: 230px; height: 300px; border-radius: 20px; overflow: hidden; border: 1px solid var(--glassb); background: var(--bg2); transition: transform 0.5s var(--pop), box-shadow 0.5s; cursor: pointer; }
.wcard img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s var(--ease); }
.wcard:hover { transform: translateY(-12px) rotate(-1deg); box-shadow: 0 30px 60px -20px var(--glow); z-index: 2; }
.wcard:hover img { transform: scale(1.06); }
.wcard .cap { position: absolute; left: 0.6rem; right: 0.6rem; bottom: 0.6rem; padding: 0.7rem 0.9rem; border-radius: 14px; background: rgba(20, 8, 40, 0.55); color: #fff; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); font-size: 0.85rem; font-weight: 600; line-height: 1.25; opacity: 0; transform: translateY(10px); transition: 0.4s var(--ease); }
.wcard .cap small { display: block; font-weight: 400; opacity: 0.75; font-size: 0.72rem; margin-top: 2px; }
.wcard:hover .cap { opacity: 1; transform: none; }
.wcard.vid .play { position: absolute; left: 50%; top: 50%; width: 54px; height: 54px; margin: -27px 0 0 -27px; border-radius: 50%; background: rgba(255, 255, 255, 0.9); color: #24183a; display: grid; place-items: center; font-size: 1.1rem; }
.hint { text-align: center; color: var(--muted); font-size: 0.85rem; }

.pgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: 1.2rem; margin-top: 3rem; }
.pcard { overflow: hidden; display: flex; flex-direction: column; transition: transform 0.5s var(--pop), box-shadow 0.5s; }
.pcard:hover { transform: translateY(-8px); box-shadow: 0 30px 60px -24px var(--glow); }
.pcard .shot { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: var(--btn); border-bottom: 1px solid var(--line); }
.pcard .shot img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform 0.8s var(--ease); }
.pcard:hover .shot img { transform: scale(1.05); }
.pcard .shot iframe { position: absolute; left: 0; top: 0; width: 250%; height: 250%; border: 0; transform: scale(0.4); transform-origin: 0 0; pointer-events: none; background: #fff; }
.pcard .shot .ph { position: absolute; inset: 0; display: grid; place-items: center; color: #fff; font-family: var(--f-disp); font-weight: 800; font-size: 2rem; letter-spacing: -0.03em; }
.browser { display: flex; gap: 6px; padding: 10px 12px; background: var(--glass); border-bottom: 1px solid var(--line); }
.browser i { width: 10px; height: 10px; border-radius: 50%; background: var(--line); }
.pcard .body { padding: 1.4rem 1.5rem 1.6rem; display: flex; flex-direction: column; gap: 0.7rem; flex: 1; }
.pcard h3 { font-family: var(--f-disp); font-size: 1.4rem; letter-spacing: -0.03em; }
.pcard p { color: var(--muted); font-size: 0.95rem; flex: 1; }
.pcard .go { font-weight: 600; color: var(--p); }

/* Lightbox */
.lightbox { margin: auto; border: 0; background: transparent; max-width: min(92vw, 900px); max-height: 92vh; color: #fff; }
.lightbox::backdrop { background: rgba(10, 4, 24, 0.82); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.lightbox img { max-height: 80vh; width: auto; margin: 0 auto; border-radius: 16px; }
.lightbox .lb-bar { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-top: 0.8rem; }
.lightbox .lb-close { width: 42px; height: 42px; border-radius: 50%; background: rgba(255, 255, 255, 0.15); color: #fff; font-size: 1.2rem; }
.lightbox a { text-decoration: underline; }

/* ===================== CONTACT ===================== */
.contact { position: relative; padding: 9rem 0 3rem; overflow: hidden; }
.contact h2 { font-size: clamp(3.4rem, 10vw, 9rem); line-height: 0.92; }
.mail { display: inline-block; margin-top: 2.4rem; font-size: clamp(1.2rem, 3vw, 2.2rem); font-family: var(--f-disp); font-weight: 700; letter-spacing: -0.02em; border-bottom: 2px solid var(--s); padding-bottom: 0.2rem; }
.contact .links { display: flex; gap: 0.7rem; flex-wrap: wrap; margin-top: 2.4rem; }
.foot { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-top: 7rem; padding-top: 1.5rem; border-top: 1px solid var(--line); color: var(--muted); font-size: 0.85rem; }

/* ===================== RESPONSIVE ===================== */
@media (max-width: 1000px) {
  .svc-grid { grid-template-columns: repeat(2, 1fr); }
  .about-card { display: none; }
}
@media (max-width: 760px) {
  .nav-links { display: none; }
  .nav-cta { display: none; }
  .svc-grid { grid-template-columns: 1fr; }
  .svc { min-height: 0; }
  .about-inner { height: 640px; min-height: 0; }
  .burst .tile { --size: 50px; }
  .quote { display: none; }
  .hi-l, .hi-r { top: 12%; }
  .hi-r { top: 22%; }
  .dark-text { display: none; }
  .dark-cta { left: 0; right: 0; bottom: 1.2rem; justify-content: center; }
  .wcard { width: 170px; height: 225px; }
  .section { padding: 6rem 0; }
}

/* Pengunjung yang mematikan animasi di sistemnya */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  .row, .tool-marquee { overflow-x: auto; }
  [data-reveal] { opacity: 1; transform: none; }
}

/* Pengaman: kalau JavaScript gagal jalan, loader tetap hilang setelah 10 detik */
.loader { animation: ld-safety 0.01s 10s forwards; }
@keyframes ld-safety { to { visibility: hidden; } }
body.is-loading { animation: unlock 0.01s 10s forwards; }
@keyframes unlock { to { overflow: auto; } }
```


## 6. `src/layouts/Base.astro`

```astro
---
import '../styles/global.css';
import { profile } from '../data/site.js';
const title = `${profile.name} · ${profile.roles.join(', ')}`;
---

<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={profile.intro} />
    <meta name="theme-color" content="#0a0620" media="(prefers-color-scheme: dark)" />
    <meta name="theme-color" content="#fffbf0" media="(prefers-color-scheme: light)" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@600;700;800&family=Inter:wght@800&display=swap"
    />
    <link rel="preconnect" href="https://res.cloudinary.com" />
    <title>{title}</title>
    <script is:inline>
      // Pasang tema sebelum halaman tampil, supaya tidak "berkedip".
      try {
        var t = localStorage.getItem('theme');
        if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
      } catch (e) {}
    </script>
  </head>
  <body class="is-loading">
    <slot />
    <div class="grain" aria-hidden="true"></div>
    <script>
      import '../scripts/main.js';
    </script>
  </body>
</html>
```


## 7. `src/pages/index.astro`

```astro
---
import Base from '../layouts/Base.astro';
import Loader from '../components/Loader.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import AboutLight from '../components/AboutLight.astro';
import AboutDark from '../components/AboutDark.astro';
import Services from '../components/Services.astro';
import Works from '../components/Works.astro';
import Contact from '../components/Contact.astro';
---

<Base>
  <Loader />
  <Nav />
  <main>
    <Hero />
    <div id="tentang">
      <AboutLight />
      <AboutDark />
    </div>
    <Services />
    <Works />
    <Contact />
  </main>
</Base>
```


## 8. `src/components/Loader.astro`

```astro
---
import { profile } from '../data/site.js';
const first = profile.name.split(' ')[0].toUpperCase();
const last = profile.name.split(' ').slice(1).join(' ').toUpperCase();
---

<div class="loader" id="loader" aria-hidden="true">
  <div class="half l"></div>
  <div class="half r"></div>
  <div class="beam"></div>
  <div class="ld-inner">
    <svg viewBox="0 0 1200 420" role="img" aria-label={profile.name}>
      <defs>
        <linearGradient id="ldGrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style="stop-color: var(--s)"></stop>
          <stop offset="0.5" style="stop-color: var(--p)"></stop>
          <stop offset="1" style="stop-color: var(--t)"></stop>
        </linearGradient>
      </defs>
      <text class="ld-name" x="600" y="270" text-anchor="middle">{first}</text>
      <text class="ld-sub" x="617" y="395" text-anchor="middle">{last}</text>
    </svg>
    <div class="ld-meta">
      <span class="label">Portfolio · 2026</span>
      <span class="ld-count"><span id="ldCount">0</span><span class="grad">%</span></span>
    </div>
    <div class="ld-bar"><i id="ldBar"></i></div>
  </div>
</div>
```


## 9. `src/components/Nav.astro`

```astro
---
import { profile } from '../data/site.js';
const links = [
  { label: 'Home', href: '#home' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Karya', href: '#karya' },
  { label: 'Kontak', href: '#kontak' },
];
---

<header class="nav" id="nav">
  <div class="wrap">
    <a href="#home" class="logo">{profile.short}<b>.</b></a>
    <nav class="nav-links glass" aria-label="Menu utama">
      {links.map((l) => (
        <a href={l.href}>{l.label}</a>
      ))}
    </nav>
    <div class="nav-right">
      <button class="theme-btn glass" id="themeBtn" type="button" aria-label="Ganti tema" title="Tema: ikut sistem">
        <svg id="icAuto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"></path></svg>
        <svg id="icSun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" hidden><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>
        <svg id="icMoon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" hidden><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg>
      </button>
      <a href="#kontak" class="btn pri nav-cta">Work with me ↗</a>
    </div>
  </div>
</header>
```


## 10. `src/components/Hero.astro`

```astro
---
import { profile, tools } from '../data/site.js';
const loop = [...tools, ...tools];
---

<section class="hero" id="home">
  <div class="gridbg"></div>
  <div class="orb a"></div>
  <div class="orb b"></div>
  <div class="wrap" style="position: relative; z-index: 2">
    <div class="roles hero-fade">
      {profile.roles.map((r) => (
        <span class="glass">{r}</span>
      ))}
    </div>
    <h1 class="hero-title disp">
      <span class="line"><span>Creativity in</span></span>
      <span class="line"><span class="serif grad">every frame.</span></span>
    </h1>
    <p class="hero-sub hero-fade">{profile.intro}</p>
    <div class="hero-cta hero-fade">
      <a href="#karya" class="btn pri">Lihat karya ↗</a>
      <a href={profile.cv} target="_blank" rel="noopener" class="btn sec">Download CV</a>
    </div>
  </div>
  <div class="tool-marquee" aria-label="Tools yang aku pakai">
    <div class="tool-track">
      {loop.map((t) => (
        <div class="tile" title={t.name} style={`--tb:${t.bg};--tf:${t.fg}`}>{t.label}</div>
      ))}
    </div>
  </div>
</section>
```


## 11. `src/components/Burst.astro`

```astro
---
// Foto + logo tools yang "meletus" keluar saat badan di-hover.
import { profile, tools, burst } from '../data/site.js';
const items = burst.map((b, i) => ({ ...b, ...tools.find((t) => t.label === b.tool), i }));
---

<div class="photo-box burst" data-burst>
  <img
    class="me"
    src={profile.photo}
    alt={`Foto ${profile.name}`}
    width="810"
    height="826"
    loading="lazy"
  />
  {items.map((t) => (
    <div class="tile" title={t.name} style={`--tb:${t.bg};--tf:${t.fg};--x:${t.x}%;--y:${t.y}%;--r:${t.r}deg;--i:${t.i}`}><span>{t.label}</span></div>
  ))}
  <div class="burst-hint glass"><i></i>Arahkan kursor ke aku</div>
</div>
```


## 12. `src/components/AboutLight.astro`

```astro
---
// Tampilan "Tentang aku" untuk MODE TERANG: poster nama besar.
import Burst from './Burst.astro';
import { profile } from '../data/site.js';
const first = profile.name.split(' ')[0].toUpperCase();
const last = profile.name.split(' ').slice(1).join(' ').toUpperCase();
---

<section class="about only-light">
  <div class="orb" style="width: 50vw; height: 50vw; background: var(--p); opacity: 0.3; left: 25vw; top: 25%"></div>
  <div class="wrap about-inner">
    <div class="label lbl">Tentang aku</div>
    <div class="poster-a disp grad">{first}</div>
    <div class="poster-b disp">{last}</div>
    <div class="about-card c1 glass" data-reveal>
      <b>Creative by passion.</b>
      {profile.about}
    </div>
    <div class="about-card c2 glass" data-reveal style="--d: 0.15s">
      <b>Techie by training.</b>
      {profile.study} · {profile.roles.join(' · ')}
    </div>
    <span class="quote q1 serif">"from idea to impact"</span>
    <span class="quote q2 serif">"design it, then build it"</span>
    <Burst />
  </div>
</section>
```


## 13. `src/components/AboutDark.astro`

```astro
---
// Tampilan "Tentang aku" untuk MODE GELAP: efek bayangan berlapis (echo).
import Burst from './Burst.astro';
import { profile } from '../data/site.js';
const first = profile.name.split(' ')[0];
const last = profile.name.split(' ').slice(1).join(' ');
---

<section class="about about-dark only-dark">
  <div class="glowfloor"></div>
  <div class="wrap about-inner">
    <div class="label lbl">Tentang aku</div>
    <div class="hi-l disp" data-reveal>Hi,<br />I'm</div>
    <div class="hi-r disp grad" data-reveal style="--d: 0.15s">{first}<br /><span class="serif">{last}.</span></div>
    <div class="echo-box" aria-hidden="true">
      <img class="echo e1" src={profile.photo} alt="" loading="lazy" />
      <img class="echo e2" src={profile.photo} alt="" loading="lazy" />
      <img class="echo e3" src={profile.photo} alt="" loading="lazy" />
      <img class="echo e4" src={profile.photo} alt="" loading="lazy" />
    </div>
    <Burst />
    <p class="dark-text" data-reveal>{profile.about}</p>
    <div class="dark-cta">
      <a href="#kontak" class="btn pri">Hubungi aku ↗</a>
      <a href={profile.cv} target="_blank" rel="noopener" class="btn sec">Download CV</a>
    </div>
  </div>
</section>
```


## 14. `src/components/Services.astro`

```astro
---
import { services, stats } from '../data/site.js';
---

<section class="section" id="layanan">
  <div class="gridbg"></div>
  <div class="wrap" style="position: relative">
    <div class="sec-head" data-reveal>
      <div class="label">Yang aku kerjakan</div>
      <h2 class="disp">Design it, <span class="serif grad">then build it.</span></h2>
      <p>Dari ide visual sampai website yang jalan, semuanya bisa dikerjakan di satu tempat.</p>
    </div>
    <div class="svc-grid">
      {services.map((s, i) => (
        <article class="svc glass" data-reveal style={`--d:${i * 0.1}s`}>
          <span class="no">{s.no}</span>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
          <div class="chips">
            {s.tags.map((t) => (
              <span>{t}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
    <div class="stats">
      {stats.map((s, i) => (
        <div class="stat glass" data-reveal style={`--d:${i * 0.1}s`}>
          <b class="grad">{s.value}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  </div>
</section>
```


## 15. `src/components/Works.astro`

```astro
---
import { designs, videos, uiux, webs, cld } from '../data/site.js';

// Karya desain dibagi jadi 2 baris yang bergerak berlawanan arah.
const half = Math.ceil(designs.length / 2);
const rowA = designs.slice(0, half);
const rowB = designs.slice(half);
// Tiap baris diulang 2x supaya geraknya mulus tanpa putus.
const loopA = [...rowA, ...rowA];
const loopB = [...rowB, ...rowB];
const loopV = [...videos, ...videos];
---

<section class="section" id="karya">
  <div class="orb" style="width: 50vw; height: 30vw; background: var(--p); opacity: 0.22; left: 25vw; top: 40%"></div>
  <div class="wrap" style="position: relative">
    <div class="sec-head" data-reveal>
      <div class="label">Karya pilihan</div>
      <h2 class="disp">Endless <span class="serif grad">creativity.</span></h2>
      <div class="tabs glass" role="tablist" aria-label="Kategori karya">
        <button role="tab" aria-selected="true" aria-controls="p-desain" id="t-desain">Desain</button>
        <button role="tab" aria-selected="false" aria-controls="p-video" id="t-video">Video</button>
        <button role="tab" aria-selected="false" aria-controls="p-uiux" id="t-uiux">UI/UX</button>
        <button role="tab" aria-selected="false" aria-controls="p-web" id="t-web">Website</button>
      </div>
    </div>
  </div>

  <!-- DESAIN: dua baris berjalan terus -->
  <div class="panel" id="p-desain" role="tabpanel" aria-labelledby="t-desain">
    <div class="rows">
      <div class="row" style="--dur: 70s">
        <div class="track">
          {loopA.map((d) => (
            <button class="wcard" type="button" data-full={cld(d.file, 1400)} data-title={d.title} data-link={d.link || ''}>
              <img src={cld(d.file, 480)} alt={d.title} loading="lazy" />
              <span class="cap">{d.title}<small>{d.cat}</small></span>
            </button>
          ))}
        </div>
      </div>
      <div class="row rev" style="--dur: 80s">
        <div class="track">
          {loopB.map((d) => (
            <button class="wcard" type="button" data-full={cld(d.file, 1400)} data-title={d.title} data-link={d.link || ''}>
              <img src={cld(d.file, 480)} alt={d.title} loading="lazy" />
              <span class="cap">{d.title}<small>{d.cat}</small></span>
            </button>
          ))}
        </div>
      </div>
    </div>
    <p class="hint">Arahkan kursor untuk menghentikan, klik untuk melihat lebih besar.</p>
  </div>

  <!-- VIDEO: satu baris berjalan terus -->
  <div class="panel" id="p-video" role="tabpanel" aria-labelledby="t-video" hidden>
    <div class="rows">
      <div class="row" style="--dur: 60s">
        <div class="track">
          {loopV.map((v) => (
            <a class="wcard vid" href={v.link} target="_blank" rel="noopener">
              <img src={cld(v.file, 480)} alt={v.title} loading="lazy" />
              <span class="play">▶</span>
              <span class="cap">{v.title}<small>Tonton ↗</small></span>
            </a>
          ))}
        </div>
      </div>
    </div>
    <p class="hint">Klik untuk menonton di YouTube atau Instagram.</p>
  </div>

  <!-- UI/UX -->
  <div class="panel wrap" id="p-uiux" role="tabpanel" aria-labelledby="t-uiux" hidden>
    <div class="pgrid">
      {uiux.map((p) => (
        <a class="pcard glass" href={p.link} target="_blank" rel="noopener">
          <div class="shot">
            {p.file ? <img src={cld(p.file, 900)} alt={p.title} loading="lazy" /> : <span class="ph">{p.title}</span>}
          </div>
          <div class="body">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div class="chips">
              {p.tags.map((t) => (
                <span>{t}</span>
              ))}
            </div>
            <span class="go">{p.cta} ↗</span>
          </div>
        </a>
      ))}
    </div>
  </div>

  <!-- WEBSITE / FRONTEND -->
  <div class="panel wrap" id="p-web" role="tabpanel" aria-labelledby="t-web" hidden>
    <div class="pgrid">
      {webs.map((w) => (
        <a class="pcard glass" href={w.link} target="_blank" rel="noopener">
          <div class="browser"><i></i><i></i><i></i></div>
          <div class="shot">
            {w.file ? <img src={cld(w.file, 900)} alt={w.title} loading="lazy" /> : <iframe data-src={w.live} title={w.title} loading="lazy" tabindex="-1"></iframe>}
          </div>
          <div class="body">
            <h3>{w.title}</h3>
            <p>{w.desc}</p>
            <div class="chips">
              {w.tags.map((t) => (
                <span>{t}</span>
              ))}
            </div>
            <span class="go">Kunjungi website ↗</span>
          </div>
        </a>
      ))}
    </div>
  </div>
</section>

<dialog class="lightbox" id="lightbox">
  <img id="lbImg" alt="" />
  <div class="lb-bar">
    <div><b id="lbTitle"></b> <a id="lbLink" href="#" target="_blank" rel="noopener" hidden>Lihat di Instagram ↗</a></div>
    <button class="lb-close" id="lbClose" type="button" aria-label="Tutup">✕</button>
  </div>
</dialog>
```


## 16. `src/components/Contact.astro`

```astro
---
import { profile } from '../data/site.js';
const year = new Date().getFullYear();
---

<section class="contact" id="kontak">
  <div class="gridbg"></div>
  <div class="orb" style="width: 40vw; height: 40vw; background: var(--s); opacity: 0.2; right: -10vw; top: 10%"></div>
  <div class="wrap" style="position: relative">
    <div class="label" data-reveal>Kontak</div>
    <h2 class="disp" data-reveal style="margin-top: 1rem">Ayo bikin sesuatu<br /><span class="serif grad">bareng.</span></h2>
    <a class="mail" href={`mailto:${profile.email}`} data-reveal>{profile.email}</a>
    <div class="links" data-reveal>
      <a class="btn pri" href={profile.whatsapp} target="_blank" rel="noopener">WhatsApp ↗</a>
      {profile.socials.map((s) => (
        <a class="btn sec" href={s.url} target="_blank" rel="noopener">{s.label} ↗</a>
      ))}
      <a class="btn sec" href={profile.cv} target="_blank" rel="noopener">CV ↗</a>
    </div>
    <div class="foot">
      <span>© {year} {profile.name}</span>
      <span>{profile.roles.join(' · ')}</span>
    </div>
  </div>
</section>
```


## 17. `src/scripts/main.js`

```js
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
      if (el) el.hidden = m !== mode;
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

  const links = [...document.querySelectorAll('.nav-links a')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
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

/* ---------- 7. Lightbox untuk karya desain ---------- */
function initLightbox() {
  const dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const img = document.getElementById('lbImg');
  const title = document.getElementById('lbTitle');
  const link = document.getElementById('lbLink');
  document.querySelectorAll('.wcard[data-full]').forEach((card) => {
    card.addEventListener('click', () => {
      img.src = card.dataset.full;
      img.alt = card.dataset.title;
      title.textContent = card.dataset.title;
      link.hidden = !card.dataset.link;
      if (card.dataset.link) link.href = card.dataset.link;
      dlg.showModal();
    });
  });
  document.getElementById('lbClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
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
```


## 18. `public/favicon.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#F78FB3"/><stop offset=".5" stop-color="#7E5BEF"/><stop offset="1" stop-color="#FFB86B"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="#24183A"/><text x="32" y="45" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="38" fill="url(#g)">o.</text></svg>
```
