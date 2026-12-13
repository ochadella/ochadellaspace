# Portofolio Ocha Della (Astro)

Website portofolio **tanpa backend**. Isinya:

- **Loader pembuka:** outline nama "OCHA DELLA" tergambar pelan-pelan, terisi warna, lalu tirai terbuka. Loader cuma muncul sekali per sesi browser.
- **Dua tema otomatis:** pengunjung yang pakai dark mode melihat tema gelap (Cosmic Fuchsia), sisanya melihat tema terang (Butter Lilac). Ada juga tombol di navbar untuk ganti mode manual: ikut sistem → terang → gelap.
- **Bagian "Tentang aku" yang beda di tiap mode:** mode terang pakai poster nama besar, mode gelap pakai efek bayangan berlapis. Di dua-duanya, **logo tools keluar dari badan saat di-hover**. Di HP, logonya muncul otomatis saat foto terlihat.
- **Layanan:** Graphic Design, Social Media & Video, UI/UX Design, Frontend Development
- **Karya:** tab Desain & Video bergerak terus (berhenti saat di-hover, klik untuk memperbesar), tab UI/UX & Website berupa kartu proyek
- Tanpa library animasi, cuma butuh package `astro`

---

## 1. Jalankan di laptop

1. Install **Node.js versi LTS** dari https://nodejs.org
2. Buka terminal di folder ini, lalu jalankan:

```bash
npm install
npm run dev
```

3. Buka http://localhost:4321

---

## 2. Foto di Cloudinary

Semua 49 foto sudah ada di Cloudinary-mu (`t2qfzrh1`), di Home tanpa folder, dan semuanya sudah dicek bisa dibuka. Daftar lengkap link-nya ada di `LINK-CLOUDINARY.md`.

Contoh: `https://res.cloudinary.com/t2qfzrh1/image/upload/design20`

**Upload karya baru:** upload ke Home di Cloudinary, lalu catat **Public ID**-nya (misalnya `design34`). Setelah itu tambahkan di `src/data/site.js`:

```js
{ file: 'design34', title: 'Judul karya', cat: 'Poster' },
```

---

## 3. Ganti isi website

**Semua teks, link, dan daftar karya ada di satu file: `src/data/site.js`.**

| Mau ganti apa | Di mana |
|---|---|
| Nama, peran, intro, email, WA, CV, sosmed | `profile` di `site.js` |
| Logo tools & posisi logo saat hover | `tools` dan `burst` di `site.js` |
| Layanan & angka statistik | `services` dan `stats` di `site.js` |
| Karya desain, video, UI/UX, website | `designs`, `videos`, `uiux`, `webs` di `site.js` |
| Warna tema terang & gelap | bagian atas `src/styles/global.css` |
| Animasi & interaksi | `src/scripts/main.js` |

**Catatan:**
- Link WhatsApp di web lamamu kurang angka 2 (`wa.me/682...`). Sudah aku perbaiki jadi `wa.me/6282142063367`.
- Pasangan thumbnail dan link di daftar `videos` aku tebak dari urutan file. Cek lagi ya, kalau ada yang tertukar tinggal ditukar di `site.js`.
- GitHub di bagian kontak aku isi `github.com/ochadella` (dari alamat GitHub Pages-mu).

---

## 4. Deploy gratis ke Cloudflare Pages

1. Upload folder project ini ke repo GitHub baru (tanpa `node_modules`).
2. Buka https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Pilih repo-nya, lalu isi:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Klik **Deploy**. Situsmu online di `namaproyek.pages.dev`.

Setiap kali kamu `git push`, situsnya otomatis ter-update. Setelah dapat alamatnya, ganti `site:` di `astro.config.mjs`.
