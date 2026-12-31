# Bloom Life — 2027 Wellbeing Workspace (React)

Versi React dari preview tema Bloom Life: aplikasi wellbeing personal dengan
sidebar terang, Overview gelap *moonlight*, dan halaman-halaman pastel lembut.
Dibangun ulang dari preview HTML satu file (`../tema-bloom-life/`) memakai
**React + framer-motion** agar transisi dan animasinya terasa nyata.

> **Catatan data:** semua nama, angka, dan isi (Emma, habit, budget $313.50,
> halaman buku 95, dsb.) adalah **data contoh untuk preview**, bukan data asli.
> Photowall berupa gradasi contoh, bukan foto sungguhan.

## Cara menjalankan

```bash
npm install
npm run dev      # mode pengembangan (Vite)
npm run build    # hasil produksi ke folder dist/
npm run preview  # pratinjau hasil build
```

Hasil `dist/` memakai base path relatif (`base: './'` di `vite.config.js`),
jadi bisa dibuka dari file statis atau subfolder mana pun tanpa konfigurasi
server khusus.

## Stack & library animasi

- **Vite + React 18** (JavaScript, bukan TypeScript — ringan untuk tema).
- **framer-motion 11** untuk seluruh animasi:
  - `AnimatePresence mode="wait"` — pindah halaman fade + slide + scale halus,
    termasuk transisi tema gelap Overview ↔ terang halaman lain.
  - `layoutId="activePill"` — pill ungu menu aktif sidebar meluncur antar menu.
  - `variants` stagger — kartu masuk berurutan di setiap halaman.
  - `whileHover` / `whileTap` — kartu terangkat, tombol tertekan.
  - Modal scale-in + backdrop fade (`AnimatePresence`), tutup via klik luar,
    tombol ✕, atau Esc.
  - Agenda: drag & drop HTML5 + `layout`/`layoutId` framer-motion sehingga
    kartu tugas meluncur ke kolom hari tujuan.
  - Progress bar, donut chart (stroke SVG), isi savings jar, bar movement:
    beranimasi dengan spring/`animate`.
  - Tablet Medication berubah dengan spring; Happiness Jar glow berdenyut;
    sparkle Overview berkedip pelan; daun pohon pertumbuhan muncul staggered.
  - `MotionConfig reducedMotion="user"` + media query CSS menghormati
    `prefers-reduced-motion`.

## Struktur proyek

```
src/
  main.jsx               entry React
  App.jsx                shell, routing menu -> halaman, toast, MotionConfig
  styles.css             design tokens + seluruh gaya komponen
  data.js                data contoh (menu, habit, tugas, buku, budget, mood…)
  components/
    Sidebar.jsx          sidebar + pill menu aktif (layoutId)
    Header.jsx           topbar breadcrumb + pencarian + avatar
    Modal.jsx            modal AnimatePresence (scale-in, backdrop fade)
    Toast.jsx            toast umpan balik
    motion.js            variants & easing bersama
  pages/
    Overview.jsx         gelap moonlight: habit bunga, pohon SVG, heatmap, air
    Agenda.jsx           pastel, drag & drop tugas antar hari, sticky note
    Bookshelf.jsx        rak buku + modal reading journal (+1/+10 halaman)
    Medication.jsx       blister tablet klik catat dosis + riwayat
    Budget.jsx           donut SVG + savings jars + modal deposit
    Wellbeing.jsx        happiness jar, future self, mood in colors 364 hari
    HomeBodyPhotos.jsx   chores, movement chart, photowall
    Placeholder.jsx      halaman placeholder elegan menu lain
```

Menu Calendar membuka Agenda; Photos/Body/Home membuka halaman gabungan;
Habits, Goals, Journal, Self care, Travel, Health, Settings adalah
placeholder "a seed, not yet a flower".

## Design tokens

| Token | Nilai | Pakai untuk |
|---|---|---|
| `--plum` | `#2a0a1e` | Latar Overview gelap (moonlight) |
| `--plum2` | `#43102f` | Gradasi plum |
| `--magenta` | `#c2187a` | Aksen mode gelap, tombol pink |
| `--pink` | `#f7a8c4` | Glow, daun pohon, highlight |
| `--pink-soft` | `#fde7f0` | Chip memori, latar lembut |
| `--cream` | `#faf7f2` | Latar halaman terang pastel |
| `--paper` | `#fffdf9` | Permukaan kartu terang |
| `--ink` | `#2b2135` | Teks utama mode terang |
| `--muted` | `#8a7f96` | Teks sekunder |
| `--line` | `#ece4f2` | Border kartu/sidebar |
| `--violet` | `#7c5cff` | Aksen ungu: tombol, progress, menu aktif |
| `--violet-soft` | `#ece7ff` | Pill menu aktif |
| chip pastel | `#ffd9e8` `#cdeedd` `#fdeec0` `#d3e7fd` `#ffe0cc` `#e6dcfb` | Tugas agenda, mood |

- Tipografi: judul & angka besar **Georgia serif**; UI font sistem
  (Inter bila tersedia, lalu system-ui/Segoe UI/Roboto). Tanpa aset eksternal.
- Radius: kartu 22px, hero 26px, chip/tombol pill 999px, input 13px.
- Easing bersama `cubic-bezier(.22,.9,.28,1)` — refined, tidak bouncy.
- Responsif: ≤1020px grid menyempit; ≤760px sidebar jadi bar bawah
  yang bisa digeser horizontal, kartu bertumpuk.

## Mengangkat ke proyek real

1. Pindahkan tokens `:root` di `styles.css` ke design system proyek.
2. Ganti `src/data.js` dengan API/store per modul; interaksi yang ada
   (drag-drop tugas, klik tablet, deposit jar, +halaman buku, mood grid)
   adalah kontrak UX-nya — pertahankan perilakunya.
3. Photowall gradasi diganti foto asli; pohon/toples/donut tetap SVG ringan.
4. Routing menu saat ini state lokal di `App.jsx`; ganti dengan router
   bila proyek real membutuhkannya.
