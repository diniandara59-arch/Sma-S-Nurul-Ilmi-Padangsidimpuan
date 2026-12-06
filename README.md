# Website Redesign — SMAS Nurul Ilmi Padangsidimpuan

Proyek frontend statis modern (HTML5, CSS Design Tokens, Vanilla JavaScript) untuk website resmi **SMAS Nurul Ilmi Padangsidimpuan** (YPI BM Muda Siregar).

## Struktur Proyek
- `index.html` — Beranda (Hero, Keunggulan 4 Pilar, Sambutan Kepala Sekolah interaktif, Statistik, Berita Terbaru, CTA PPDB, Footer 4 kolom).
- `profil.html` — Visi & Misi, Sejarah Singkat, Program Unggulan (Boarding School & Full Day School), dan Fasilitas.
- `berita.html` — Portal Berita & Pengumuman dengan pencarian real-time, filter kategori, dan modal detail artikel.
- `kontak.html` — Informasi kontak resmi, alur singkat PPDB, dan form pesan dengan validasi interaktif.
- `styles/tokens.css` & `styles/main.css` — Design tokens selaras dengan UI Guide Figma.
- `scripts/data.js` & `scripts/app.js` — Data artikel sekolah dan interaksi UI.
- `vercel.json` & `netlify.toml` — Konfigurasi siap deploy ke Vercel / Netlify.

## Menjalankan Secara Lokal
```bash
npx serve . -l 3000
```

## Deploy ke Vercel atau Netlify
- **Vercel**: Jalankan `vercel` di root folder proyek atau hubungkan repositori Git langsung ke dashboard Vercel (tanpa build step).
- **Netlify**: Drag-and-drop folder proyek ke Netlify Drop atau jalankan `netlify deploy --prod --dir=.`.
