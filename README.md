# Bloom Enterprise Design Assets

Design system asset library untuk membangun **website dan aplikasi enterprise** secara
konsisten dan profesional: design tokens, komponen UI React yang reusable, pola
antarmuka (patterns), dan template halaman siap adaptasi.

Showcase/dokumentasi interaktif: **https://thoriqafa.github.io/tema-bloom-life-react/**

> Repo ini adalah library asset design — bukan website produk jadi. Asset di dalamnya
> dimaksudkan untuk disalin/diimpor ke proyek website enterprise Anda.

## Isi asset

### 1. Design tokens — `tokens/`

| File | Isi |
| --- | --- |
| `tokens/colors.json` | Palet brand plum (50–950), netral profesional, semantik success/warning/danger/info, token semantik light/dark |
| `tokens/typography.json` | Font family (Inter + JetBrains Mono), skala ukuran 12–36px, weight, line-height |
| `tokens/spacing.json` | Spacing skala 4pt, radius, shadow/elevation, motion duration & easing, breakpoint |
| `tokens/tokens.json` | Gabungan semua token (format W3C Design Tokens) |
| `tokens/tokens.css` | CSS custom properties `--bloom-*`, mode gelap via `data-theme="dark"` |
| `tokens/tailwind.preset.js` | Preset Tailwind CSS dari token yang sama |

### 2. Komponen UI React — `src/components/ui/`

Button, Input, Select, Textarea, Checkbox, Switch, Badge, Card, StatCard, Table,
Tabs, Modal, ConfirmDialog, Toasts, Sidebar, Topbar, Breadcrumb, Pagination,
EmptyState, dan Skeleton. Setiap komponen memiliki variant, state (hover, focus,
disabled, loading, error), dan dukungan aksesibilitas (label, `aria-*`, focus ring
yang terlihat, navigasi keyboard). Transisi memakai Framer Motion dengan durasi
120–320ms dan easing profesional, menghormati `prefers-reduced-motion`.

### 3. Patterns & Templates — showcase

Halaman showcase mendemonstrasikan pola enterprise yang terangkai dari komponen di
atas: data table dengan pencarian/filter/pagination, form data dengan validasi,
dashboard KPI, serta template halaman **dashboard admin**, **login**, dan
**pengaturan**. Data pada showcase adalah data contoh.

### 4. Dokumentasi — `docs/`

- [`docs/usage.md`](docs/usage.md) — cara memakai tokens dan komponen di proyek lain.
- [`docs/accessibility.md`](docs/accessibility.md) — panduan kontras, fokus, keyboard, dan reduced motion.
- [`docs/responsive.md`](docs/responsive.md) — breakpoint, perilaku komponen di mobile, dan target sentuh.

## Cara pakai

```bash
npm install
npm run dev     # jalankan showcase dokumentasi
npm run build   # build showcase ke dist/
```

Di proyek lain, impor tokens dan komponen:

```jsx
import 'tema-bloom-life-react/tokens/tokens.css'
import 'tema-bloom-life-react/ui.css'
import { Button, Input, Table, Badge } from 'tema-bloom-life-react'

export function Contoh() {
  return (
    <>
      <Input label="Email kerja" type="email" placeholder="nama@perusahaan.id" />
      <Button variant="primary">Simpan</Button>
      <Badge tone="success" dot>Aktif</Badge>
    </>
  )
}
```

Mode gelap: tambahkan `data-theme="dark"` pada elemen `<html>`; seluruh token
semantik dan komponen menyesuaikan otomatis.

Tailwind: tambahkan preset dari `tokens/tailwind.preset.js` ke `tailwind.config.js`.

## Struktur folder

```
tokens/                  Design tokens (JSON, CSS, Tailwind preset)
src/
  index.js               Entry point library (ekspor semua komponen)
  components/ui/         Komponen UI React + ui.css
  showcase/              Halaman dokumentasi/showcase (bukan bagian library)
  App.jsx, main.jsx      Shell showcase
  styles.css             Style showcase
docs/                    Panduan penggunaan & aksesibilitas
index.html               Entry showcase
```

Catatan: folder `src/pages/` dan komponen lama dari tema awal masih ada di repo
sebagai referensi historis; wajah utama library adalah struktur di atas.

## Prinsip design

- **Konsisten** — satu sumber kebenaran: semua nilai visual berasal dari tokens.
- **Profesional** — netral dominan, aksen plum terukur, tanpa dekorasi berlebihan.
- **Aksesibel** — kontras teks memenuhi WCAG AA, fokus keyboard terlihat, status
  tidak hanya dibedakan oleh warna.
- **Motion terukur** — transisi halus 120–320ms, tanpa efek memantul; nonaktif
  saat pengguna meminta reduced motion.
- **Responsive & reactive** — mobile-first dari lebar 320px: navigasi drawer +
  nav bawah di ≤1024px, tabel menjadi kartu dan modal menjadi bottom sheet
  (swipe untuk menutup) di ≤640px, target sentuh minimal 44px, input 16px
  agar iOS tidak zoom otomatis, safe-area notch, dan layout menyesuaikan
  saat resize/rotasi. Detail di [`docs/responsive.md`](docs/responsive.md).

## Lisensi

MIT — lihat [LICENSE](LICENSE).
