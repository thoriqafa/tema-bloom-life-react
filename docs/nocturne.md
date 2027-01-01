# Bloom Nocturne v3

Identitas baru menggantikan tampilan standar v2: tinta hijau-hitam `#070B0A`,
tulang `#EEF2EA`, chlorophyll `#B8E62E`, aurora `#2EE6A8`, ultraviolet
`#8B7BFF`, amber `#FFB224`; geometri kelopak radius asimetris 30/6; benang
aurora sebagai penanda aksi utama, status aktif, dan arah gerak; tipografi
editorial serif/sans/mono; permukaan strata kaca; dock nav mobile melayang.
Mode gelap **Nocturne** adalah wajah utama showcase, mode terang **Bone**
tersedia via toggle.

## Adegan gulir sinematik

Overview showcase memuat adegan gulir sinematik (`src/showcase/Cinematic.jsx`):
posisi gulir adalah tombol putar, panggung terpaku selama 340vh, empat lapisan
sistem desain (Tokens → Komponen → Pola → Template) berpisah berlabel lalu
menyatu kembali, benang aurora menggambar jalurnya, dan judul berganti per
fase. Gulir balik memutar adegan mundur. Teknik ini diadaptasi dari
[Motionsites-AI/cinematic-scroll](https://github.com/Motionsites-AI/cinematic-scroll)
(MIT) — teknik dan polanya saja, tanpa menyalin kode atau asetnya. Semua adegan
berkode CSS/SVG/JS, tanpa video. Menghormati `prefers-reduced-motion`.

## Kompatibilitas

Nama token `--bloom-*` dan nama komponen dipertahankan dari v2, jadi proyek
yang sudah memakai library ini mendapat identitas Nocturne dengan memperbarui
`tokens/` dan `ui.css`. Token baru: `--bloom-chlorophyll`, `--bloom-aurora`,
`--bloom-ultraviolet`, `--bloom-amber`, `--bloom-ink`, `--bloom-bone`,
`--bloom-aurora-thread`, `--bloom-radius-petal(-sm)`, `--bloom-font-serif`.
