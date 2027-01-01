# Bloom Nocturne — Enterprise Design Assets

Design system asset library untuk membangun **website dan aplikasi enterprise**
dengan identitas yang khas: tinta hijau-hitam dan tulang, benang aurora
(chlorophyll → aurora → ultraviolet → amber), geometri kelopak radius asimetris
30/6, tipografi editorial serif/sans/mono, dan permukaan strata kaca.
Mode gelap **Nocturne** adalah wajah utama; mode terang **Bone** via toggle.

Showcase/dokumentasi interaktif: **https://thoriqafa.github.io/tema-bloom-life-react/**

> Repo ini adalah library asset design — bukan website produk jadi. Asset di dalamnya
> dimaksudkan untuk disalin/diimpor ke proyek website enterprise Anda.

## Isi asset

### 1. Design tokens — `tokens/`

| File | Isi |
| --- | --- |
| `tokens/colors.json` | Warna identitas Nocturne (ink/bone/chlorophyll/aurora/ultraviolet/amber), skala brand aurora, netral tinta–tulang, semantik, token Bone/Nocturne |
| `tokens/typography.json` | Tipografi editorial: serif Georgia, sans Inter, mono JetBrains Mono; skala 12–36px, weight, line-height |
| `tokens/spacing.json` | Spacing skala 4pt, radius kelopak asimetris, shadow strata, motion 160/280/480ms, breakpoint |
| `tokens/tokens.json` | Gabungan semua token (format W3C Design Tokens) |
| `tokens/tokens.css` | CSS custom properties `--bloom-*`, mode gelap via `data-theme="dark"` |
| `tokens/tailwind.preset.js` | Preset Tailwind CSS dari token yang sama |

### 2. Komponen UI React — `src/components/ui/`

Button, Input, Select, Textarea, Checkbox, Switch, Badge, Card, StatCard, Table,
Tabs, Modal, ConfirmDialog, Toasts, Sidebar, Topbar, Breadcrumb, Pagination,
EmptyState, dan Skeleton — semuanya memakai geometri kelopak, benang aurora
untuk aksi utama/status aktif, dan permukaan strata. Setiap komponen memiliki
variant, state (hover, focus, disabled, loading, error), dan dukungan
aksesibilitas (label, `aria-*`, focus ring aurora, navigasi keyboard). Motion
160–480ms easing cubic-bezier(.22,1,.36,1), menghormati `prefers-reduced-motion`.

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

Mode gelap Nocturne: tambahkan `data-theme="dark"` pada elemen `<html>`
(showcase membukanya sebagai default); tanpa atribut itu tampil mode terang
Bone. Seluruh token semantik dan komponen menyesuaikan otomatis.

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
- **Beridentitas** — geometri kelopak dan benang aurora dikenali di semua
  permukaan; gradien adalah penanda aksi/status/arah gerak, bukan dekorasi.
- **Aksesibel** — kontras teks memenuhi WCAG AA, fokus keyboard terlihat, status
  tidak hanya dibedakan oleh warna.
- **Motion refined** — transisi cair 160–480ms, micro-interaction di setiap
  komponen, adegan gulir sinematik di showcase; nonaktif saat reduced motion.
- **Responsive & reactive** — mobile-first dari lebar 320px: navigasi drawer +
  nav bawah di ≤1024px, tabel menjadi kartu dan modal menjadi bottom sheet
  (swipe untuk menutup) di ≤640px, target sentuh minimal 44px, input 16px
  agar iOS tidak zoom otomatis, safe-area notch, dan layout menyesuaikan
  saat resize/rotasi. Detail di [`docs/responsive.md`](docs/responsive.md).

## Lisensi

MIT — lihat [LICENSE](LICENSE).
