# Panduan Penggunaan

## Memakai design tokens

### CSS custom properties (cara tercepat)

Impor `tokens/tokens.css` sekali di root aplikasi, lalu gunakan variabelnya:

```css
.panel {
  background: var(--bloom-surface);
  border: 1px solid var(--bloom-border);
  border-radius: var(--bloom-radius-lg);
  padding: var(--bloom-space-6);
  color: var(--bloom-text);
}
```

Mode gelap aktif dengan `data-theme="dark"` pada `<html>` atau container mana pun.

### Tailwind CSS

```js
// tailwind.config.js
import bloomPreset from './tokens/tailwind.preset.js'

export default {
  presets: [bloomPreset],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
}
```

Kelas yang tersedia antara lain `bg-brand-600`, `text-neutral-700`,
`bg-success-50`, `rounded-lg`, `shadow-md`, `duration-base`, `ease-bloom`.
Tetap impor `tokens.css` agar variabel semantik (surface, background, primary)
dan mode gelap bekerja.

### JSON tokens

`tokens/tokens.json` mengikuti format W3C Design Tokens dan dapat diproses
dengan Style Dictionary atau tool sejenis untuk menghasilkan format platform lain
(iOS, Android, SCSS, dan sebagainya).

## Memakai komponen React

```jsx
import 'tema-bloom-life-react/tokens/tokens.css'
import 'tema-bloom-life-react/ui.css'
import { Button, Input, Select, Table, Badge, Modal } from 'tema-bloom-life-react'
```

Syarat: React 18+ dan Framer Motion 11+ (untuk Tabs, Modal, Toasts, Button).
Komponen tidak membawa data; semua konten datang dari props.

Contoh data table:

```jsx
<Table
  columns={[
    { key: 'name', label: 'Nama' },
    { key: 'status', label: 'Status',
      render: (row) => <Badge tone="success" dot>{row.status}</Badge> },
    { key: 'salary', label: 'Gaji', align: 'right' },
  ]}
  rows={employees}
/>
```

## Menyalin asset ke proyek yang sudah ada

1. Salin folder `tokens/` ke proyek Anda.
2. Salin `src/components/ui/` dan impor `ui.css` setelah `tokens.css`.
3. Sesuaikan warna brand di tokens bila identitas perusahaan berbeda — komponen
   mengikuti otomatis karena semuanya membaca variabel `--bloom-*`.

## Menjalankan showcase

```bash
npm install
npm run dev
```

Showcase adalah dokumentasi interaktif library ini: Foundations, Components,
Patterns, dan Templates, dengan mode terang/gelap dan navigasi mobile.

## Bloom Nocturne v3

Mode gelap Nocturne adalah wajah utama showcase (`data-theme="dark"` pada `<html>`); mode terang Bone adalah default token tanpa atribut. Token khas: `--bloom-aurora-thread` (gradien benang aurora), `--bloom-radius-petal` (30px 6px 30px 6px), `--bloom-font-serif`. Komponen lama tetap kompatibel karena nama token `--bloom-*` dipertahankan.
