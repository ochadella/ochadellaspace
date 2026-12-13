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
export function cld(path, width = 600) {
  if (/^(\/|https?:)/.test(String(path))) return path; // gambar lokal / alamat lengkap
  const id = CLOUDINARY.folder ? `${CLOUDINARY.folder}/${path}` : path;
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
    'Ada yang kugambar, ada yang kurancang, ada yang kubangun sampai bernapas. Selebihnya, temukan sendiri.',
  about:
    'Aku datang dari dunia logika, lalu tersesat di dunia warna, dan memilih untuk tidak pulang. Kini keduanya berjalan bersamaku: visual yang bercerita, pengalaman yang terasa, dan website yang hidup.',
  aboutCreative:
    'I enjoy exploring ideas, colors, and visual storytelling. For me, every creative process is an opportunity to learn, experiment, and create something meaningful.',
  aboutLogical:
    'An Informatics Engineering student with an interest in visual design, multimedia, and web development. Always curious about how creativity and technology can work together.',
  email: 'ochadella66@gmail.com',
  phone: '+62 821 4206 3367',
  whatsapp: 'https://wa.me/6282142063367',
  cv: 'https://drive.google.com/file/d/1rg4ceAueS6NksU__Bkgl25oefaSwe_Mv/view?usp=sharing',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com/chdelf' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ochadella' },
    { label: 'GitHub', url: 'https://github.com/ochadella' },
  ],
  // Foto utama tanpa background (Cloudinary: ocha-tanpa-background)
  photo: cld('ocha-tanpa-background', 1000),
  // Foto yang muncul saat badan "dicat" kursor (versi jas almamater).
  // revealCropTop = bagian atas foto ini yang dipotong supaya posisinya pas dengan foto utama.
  photoReveal: cld('f43558df-c552-41db-b60e-33c9e952cd24', 1200),
  revealCropTop: 0.2352,
};

// ---------- Tools (logo yang keluar saat foto di-hover & marquee di hero) ----------
// label = teks di logo, bg = warna kotak, fg = warna tulisan
// ---------- Tools & logo (SVG HD dari devicon; aplikasi HP pakai ikon resmi situsnya) ----------
const dv = (k, v = 'original') => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${k}/${k}-${v}.svg`;
const fav = (d) => `https://www.google.com/s2/favicons?domain=${d}&sz=256`;
const T = (name, site, devicon) => ({ name, icon: devicon ? dv(devicon) : site ? fav(site) : '', fb: site ? fav(site) : '' });
export const toolbox = {
  lightroom: T('Lightroom', 'lightroom.adobe.com'), canva: T('Canva', 'canva.com', 'canva'), picsart: T('PicsArt', 'picsart.com'), snapseed: { ...T('Snapseed', 'snapseed.online'), icon: 'https://res.cloudinary.com/t2qfzrh1/image/upload/c_crop,x_92,y_15,w_88,h_76/c_pad,w_128,h_128,b_white/v1797155769/download.png' },
  capcut: T('CapCut', 'capcut.com'), vn: T('VN Editor', 'vlognow.me'), alight: { ...T('Alight Motion', 'alightmotion.com'), icon: 'https://res.cloudinary.com/t2qfzrh1/image/upload/c_crop,x_364,y_28,w_808,h_808/w_256/v1797155769/Alight-Motion-Logo-1536x864.png' }, kinemaster: T('KineMaster', 'kinemaster.com'), inshot: T('InShot', 'inshot.com'), blender: T('Blender', 'blender.org', 'blender'),
  figma: T('Figma', 'figma.com', 'figma'),
  html: T('HTML', 'w3.org', 'html5'), css: T('CSS', 'w3.org', 'css3'), js: T('JavaScript', 'javascript.info', 'javascript'), php: T('PHP', 'php.net', 'php'), python: T('Python', 'python.org', 'python'), java: T('Java', 'java.com', 'java'), go: T('Go', 'go.dev', 'go'), sql: T('SQL'), bash: T('Bash', 'gnu.org', 'bash'),
  react: T('React', 'react.dev', 'react'), next: T('Next.js', 'nextjs.org', 'nextjs'), astro: T('Astro', 'astro.build', 'astro'), tailwind: T('Tailwind CSS', 'tailwindcss.com', 'tailwindcss'), jquery: T('jQuery', 'jquery.com', 'jquery'), framer: T('Framer Motion', 'motion.dev', 'framermotion'), three: T('Three.js', 'threejs.org', 'threejs'),
  laravel: T('Laravel', 'laravel.com', 'laravel'), node: T('Node.js', 'nodejs.org', 'nodejs'), flutter: T('Flutter', 'flutter.dev', 'flutter'), rn: T('React Native', 'reactnative.dev', 'react'), android: T('Android Studio', 'developer.android.com', 'androidstudio'), rest: T('REST API'),
  mysql: T('MySQL', 'mysql.com', 'mysql'), postgres: T('PostgreSQL', 'postgresql.org', 'postgresql'), sqlite: T('SQLite', 'sqlite.org', 'sqlite'), mongo: T('MongoDB', 'mongodb.com', 'mongodb'), supabase: T('Supabase', 'supabase.com', 'supabase'), pma: T('phpMyAdmin', 'phpmyadmin.net'),
  vscode: T('VS Code', 'code.visualstudio.com', 'vscode'), github: T('GitHub', 'github.com', 'github'), docker: T('Docker', 'docker.com', 'docker'), postman: T('Postman', 'postman.com', 'postman'), mamp: T('MAMP', 'mamp.info'), laragon: T('Laragon', 'laragon.org'), vercel: T('Vercel', 'vercel.com', 'vercel'), railway: { ...T('Railway', 'railway.com', 'railway'), icon: 'https://res.cloudinary.com/t2qfzrh1/image/upload/w_256/v1797155776/Railway_Logo.png' }, linux: T('Linux / Terminal', 'kernel.org', 'linux'),
  chatgpt: T('ChatGPT', 'chatgpt.com'), claude: T('Claude', 'claude.ai'), gemini: T('Gemini', 'gemini.google.com'),
};
export const toolCount = Object.keys(toolbox).length;

// Logo di marquee hero + yang keluar dari belakang foto (label = kunci toolbox)
export const tools = ['figma', 'canva', 'lightroom', 'capcut', 'alight', 'blender', 'html', 'css', 'js', 'react', 'next', 'astro', 'tailwind', 'laravel', 'flutter', 'vscode', 'github'].map((k) => ({ label: k, bg: '#ffffff', ...toolbox[k] }));

// Logo yang keluar DARI BELAKANG badan saat foto di-hover.
// x, y = posisi akhir (persen) relatif ke kotak foto · r = miring · ry = putaran 3D · z = maju ke depan (px)
export const burst = [
  { tool: 'figma', x: 50, y: -10, r: 6, ry: 0, z: 40 },
  { tool: 'canva', x: 16, y: 14, r: -12, ry: 28, z: 70 },
  { tool: 'lightroom', x: 84, y: 12, r: 10, ry: -28, z: 70 },
  { tool: 'blender', x: -6, y: 36, r: 8, ry: 35, z: 50 },
  { tool: 'capcut', x: 106, y: 34, r: -9, ry: -35, z: 50 },
  { tool: 'html', x: -14, y: 62, r: -6, ry: 40, z: 90 },
  { tool: 'js', x: 114, y: 60, r: 9, ry: -40, z: 90 },
  { tool: 'react', x: -10, y: 88, r: 12, ry: 30, z: 60 },
  { tool: 'laravel', x: 110, y: 86, r: -6, ry: -30, z: 60 },
];

// ---------- Perjalanan (timeline) ----------
// GANTI dengan data aslimu ya. Yang ini contoh, disusun dari karya-karya di portofoliomu.
export const education = [
  { year: '2023 – sekarang', title: 'D4 Teknik Informatika', place: 'Universitas Airlangga', note: 'Fokus: pengembangan web & desain antarmuka' },
  { year: '2020 – 2023', title: 'SMA / SMK', place: 'Nama sekolahmu', note: 'Isi jurusan atau prestasi' },
];
export const experience = [
  { year: '2025', title: 'Video Editor · Company Profile', place: 'BEM UNAIR', note: 'Konsep, editing, dan motion' },
  { year: '2025', title: 'Graphic Designer · Publikasi Lomba', place: 'AIRCON 3.0', note: 'Poster, maskot, dan konten media sosial' },
  { year: '2025', title: 'Social Media Designer', place: 'CERITALOKA', note: 'Grand design & feed Instagram' },
  { year: '2024', title: 'Frontend Developer · Proyek Kampus', place: 'RSHP Website', note: 'Membangun website responsif' },
];

// ---------- Sertifikat & penghargaan (kosongkan kalau belum ada) ----------
// Upload gambarnya ke Cloudinary, lalu isi seperti contoh di bawah.
// Kalau diisi, folder "Sertifikat" otomatis muncul.
export const certificates = [
  // { file: 'sertifikat1', title: 'Nama sertifikat', cat: 'Penyelenggara · 2025' },
];

// ---------- Layanan ----------
export const services = [
  { no: '01', title: 'Graphic Design & Branding', desc: 'Merancang identitas visual, poster, maskot, merchandise, sertifikat, dan materi publikasi yang konsisten.', tags: ['canva', 'lightroom', 'picsart', 'snapseed'] },
  { no: '02', title: 'Social Media & Multimedia', desc: 'Feeds, carousel, Instagram Story, fotografi, videografi, dan video editing yang enak ditonton.', tags: ['capcut', 'vn', 'kinemaster', 'inshot'] },
  { no: '03', title: 'Motion Graphics & Animation', desc: 'Menghidupkan visual lewat motion graphics, animasi 2D, animasi 3D, dan storyboarding.', tags: ['alight', 'blender', 'capcut'] },
  { no: '04', title: 'UI Design & Frontend', desc: 'Merancang antarmuka di Figma lalu membangunnya jadi website responsif dan interaktif.', tags: ['figma', 'react', 'next', 'astro', 'tailwind'] },
  { no: '05', title: 'Backend & Mobile Development', desc: 'Membangun sistem backend, REST API, dan aplikasi mobile yang siap dipakai.', tags: ['laravel', 'node', 'flutter', 'rn', 'android'] },
  { no: '06', title: 'Database & Deployment', desc: 'Mengelola database, tools pengembangan, sampai website online di platform deployment.', tags: ['mysql', 'postgres', 'docker', 'vercel', 'railway'] },
];

// stats dihitung otomatis, lihat bagian paling bawah file

// ---------- Karya: Desain (Cloudinary: designX) ----------
export const designs = [
  {file: 'Tangkapan_Layar_2026-12-13_pukul_15.00.12',title: 'Konten Instagram',cat: 'Social media',link: 'https://www.instagram.com/p/DgkOsamGLz5/'},
  {file: 'Banner',title: 'Banner IMM Jensoed',cat: 'Banner'},
  {file: 'TEATER',title: 'Feeds Teater',cat: 'Social media'},
  { file: 'addyours', title: 'Add Yours · Instastory', cat: 'Social media' },
  {file: "IMG_1701", title: "Hari Pahlawan · Seribu Senyum", cat: "Social media", link: "https://www.instagram.com/p/Dfjg63ISWse/"},
  {file: "IMG_1697", title: "Selamat Hari Guru · Seribu Senyum", cat: "Social media", link: "https://www.instagram.com/p/DgKrHBtGI9T/"},
  {file: "ig-design-3", title: "Pendidikan di Tengah Bencana", cat: "Social media", link: "https://www.instagram.com/p/DgfFJdGmE2w/"},
  {file: "IMG_1694", title: "Perjalanan ke Kampung Toray", cat: "Social media", link: "https://www.instagram.com/p/Dghp9DxmNGj/"},
  {file: "IMG_1696", title: "Sumber Air untuk Palangka Raya", cat: "Social media", link: "https://www.instagram.com/p/DgSP_mKmHwQ/"},
  {file: "IMG_1699", title: "Bantu Air Bersih untuk Papua", cat: "Poster", link: "https://www.instagram.com/p/DgKIQqfSjlA/"},
  {file: "IMG_1698", title: "Peduli Karhutla Papua", cat: "Poster", link: "https://www.instagram.com/p/DgGkstOzhso/"},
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
  {file: "ig-video-1", title: "Website Resmi BEM UNAIR 2026", link: "https://www.instagram.com/reel/Dge3_LNSY66/"},
  {file: "ig-video-2", title: "Open Recruitment BEM UNAIR 2026", link: "https://www.instagram.com/reel/DYFWNGBzt-i/"},
  {file: "ig-video-3", title: "Sekadar Jadi NPC · Seribu Senyum", link: "https://www.instagram.com/reel/DgRIiJ-TrIO/"},
  {file: "ig-video-4", title: "Papua Butuh Kita · Seribu Senyum", link: "https://www.instagram.com/reel/DfwadHEShvC/"},
  {file: "ig-video-5", title: "Pendidikan Tak Boleh Padam · Seribu Senyum", link: "https://www.instagram.com/reel/DgFK-oFS1Ct/"},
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
  { file: 'video12', title: 'Konten Sosial Media', link: 'https://www.instagram.com/reel/DVtcVM-Ccrs/' },
];

// ---------- Karya: UI/UX ----------
// Sengaja dikosongkan dulu. Isi lagi nanti dengan format seperti di bawah:
// { file: 'namaFile', title: 'Judul', desc: 'Deskripsi', tags: ['Figma'], link: 'https://...', cta: 'Coba prototype' }
export const uiux = [];

// ---------- Karya: Website / Frontend ----------
export const webs = [
  {
    file: '',
    live: 'https://bemunair2026.vercel.app/',
    title: 'BEM UNAIR 2026',
    desc: 'Website resmi BEM Universitas Airlangga 2026, responsif dan di-deploy di Vercel.',
    tags: ['Frontend', 'Website', 'Vercel'],
    link: 'https://bemunair2026.vercel.app/',
  },
  {
    file: "",
    live: "https://tedxua-frontend.vercel.app/",
    title: "TEDx Universitas Airlangga 2026",
    desc: "Website resmi TEDxUniversitasAirlangga 2026: event, merchandise, art showcase, dan sponsorship.",
    tags: ["Frontend", "Web Development", "Vercel"],
    link: "https://tedxua-frontend.vercel.app/",
  },
  {
    file: '',
    live: 'https://garudasaktiua.vercel.app',
    title: 'Garuda Sakti Universitas Airlangga',
    desc: 'Website UKM keilmuan Garuda Sakti UNAIR: struktur organisasi, program kerja, arsip, dan kontak.',
    tags: ['Frontend', 'Website', 'Vercel'],
    link: 'https://garudasaktiua.vercel.app',
  },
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

// =====================================================================
//  KATEGORI (folder & halaman /karya/...)
//  Urutan di sini = urutan folder di halaman utama.
// =====================================================================
export const graphics = designs.filter((d) => d.cat !== 'Foto');
export const photos = designs.filter((d) => d.cat === 'Foto');

/* ---------- Pitch deck & dokumen (PDF di Cloudinary, dibuka seperti buku) ---------- */
/** Gambar halaman ke-n dari PDF di Cloudinary */
export const deckPage = (pdf, n = 1, width = 1200) =>
  `https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/upload/pg_${n},f_auto,q_auto,w_${width}/${pdf}.jpg`;
export const deckPdf = (pdf) => `https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/upload/${pdf}.pdf`;
const deck = (pdf, title, type = 'Pitch deck', orient = 'landscape') => ({ pdf, title, type, orient, cat: 'Dokumen', file: deckPage(pdf, 1, 600) });
export const decks = [
  deck('GUIDEBOOK_LKTI_AIRCON_compressed', 'Guidebook LKTI AIRCON', 'Guidebook', 'portrait'),
  deck('GenVIS_compressed', 'GenVIS'),
  deck('GUIDEBOOK_LCC_AIRCON_compressed', 'Guidebook LCC AIRCON', 'Guidebook', 'portrait'),
  deck('pitchdeck_TERANGAI_compressed', 'Pitch Deck TERANGAI'),
  deck('pitchdeck_LOREAL', "Pitch Deck L'Oréal"),
  deck('PITCHDECKRUANGKALA', 'Pitch Deck Ruang Kala'),
];

export const categories = [
  { slug: 'desain', label: 'Desain', title: 'Desain grafis', kind: 'design', desc: 'Poster event, maskot, branding, dan konten media sosial.' },
  { slug: 'video', label: 'Video', title: 'Video & motion', kind: 'video', desc: 'Company profile, after movie, reels, dan konten video.' },
  { slug: 'uiux', label: 'UI/UX', title: 'UI/UX design', kind: 'project', desc: 'Prototype dan alur pengguna yang aku rancang di Figma.' },
  { slug: 'website', label: 'Website', title: 'Website', kind: 'project', desc: 'Website responsif yang aku desain dan bangun sendiri.' },
  { slug: 'foto', label: 'Foto', title: 'Fotografi', kind: 'photo', desc: 'Event, street, dan landscape. Fotonya bisa digeser-geser.' },
  ...(certificates.length ? [{ slug: 'sertifikat', label: 'Sertifikat', title: 'Sertifikat & penghargaan', kind: 'gallery', desc: 'Pelatihan, lomba, dan pencapaian.' }] : []),
];

/** Semua karya dalam satu kategori */
export function itemsOf(slug) {
  return { desain: [...graphics, ...decks], video: videos, uiux, website: webs, foto: photos, sertifikat: certificates }[slug] || [];
}

/** 3 gambar pertama untuk "kertas" yang mengintip dari folder */
export function thumbsOf(slug) {
  return itemsOf(slug).slice(0, 3).map((d) => ({ file: d.file || "", live: d.live || "", title: d.title || "" })); // 3 teratas = terbaru
}

// ---------- Angka statistik: dihitung otomatis dari jumlah karya ----------
export const stats = [
  { value: (designs.length + decks.length) + '+', label: 'Desain & foto' },
  { value: (videos.length) + '+', label: 'Video & reels' },
  { value: (webs.length + uiux.length) + '+', label: 'Website & prototype' },
];
