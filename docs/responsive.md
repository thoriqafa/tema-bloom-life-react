# Responsivitas Mobile

Bloom Enterprise Design Assets dirancang **mobile-first** dan reaktif terhadap
perubahan ukuran viewport maupun orientasi perangkat. Layout menyesuaikan
secara langsung saat jendela di-resize atau HP diputar, tanpa reload.

## Breakpoint

| Lebar | Mode | Perilaku utama |
| --- | --- | --- |
| > 1024px | Desktop | Sidebar dokumentasi tetap di kiri, konten maks 1060px |
| ≤ 1024px | Tablet / drawer | Sidebar menjadi drawer geser (hamburger, swipe kiri / Escape / klik backdrop untuk menutup), nav bawah dengan ikon + label |
| ≤ 768px | Tablet kecil | Grid KPI 2 kolom, toolbar bertumpuk, padding konten mengecil, swatch warna lebih rapat |
| ≤ 640px | Mobile | Tabel menjadi kartu bertumpuk berlabel, modal menjadi bottom sheet, form satu kolom, toast selebar layar di atas nav bawah |
| ≤ 480px | Mobile kecil | Pagination ringkas (prev/next + halaman aktif), aksi hero bertumpuk penuh, breadcrumb diringkas |
| ≤ 360px | Sangat kecil | Grid KPI satu kolom, label tipografi/spacing dipersempit |

Token breakpoint dasar tersedia di `tokens/spacing.json`
(`sm 640 · md 768 · lg 1024 · xl 1280`).

## Perilaku komponen di mobile

- **Target sentuh minimal 44px** untuk button, tab, pagination, item navigasi,
  checkbox, switch, dan tombol ikon (media `pointer: coarse`).
- **Input, select, textarea berukuran font 16px** di ≤640px agar iOS Safari
  tidak melakukan zoom otomatis saat field difokuskan; tinggi minimal 48px.
- **Table** berubah menjadi kartu bertumpuk di ≤640px. Label kolom tampil dari
  atribut `data-label` yang diisi otomatis komponen, jadi tidak ada scroll
  horizontal dan tidak ada data yang terpotong. Di layar lebih lebar tabel
  tetap bisa digeser dengan indikator bayangan tepi.
- **Modal** menjadi bottom sheet di ≤640px: handle geser, swipe ke bawah
  untuk menutup, footer aksi sticky dengan safe-area, tombol aksi membagi
  lebar layar.
- **Tabs** bisa digeser horizontal dengan scroll-snap dan fade di tepi kanan.
- **Pagination** ringkas di ≤480px: hanya tombol prev/next dan halaman aktif.
- **Toasts** selebar layar, di atas nav bawah, bisa di-swipe menyamping
  untuk menutup.
- **StatCard/KPI** menyesuaikan 4 → 2 → 1 kolom mengikuti lebar layar.
- **Card footer** membungkus dan tombolnya membagi lebar secara merata.
- **Pressed state** yang jelas untuk sentuh; hover hanya aktif pada perangkat
  dengan pointer presisi (`hover: hover`), sehingga tidak ada hover lengket
  di HP.
- **Safe-area** (`env(safe-area-inset-*)`) dihormati nav bawah, drawer,
  bottom sheet, dan toast untuk HP ber-notch.
- **Reduced motion** tetap dihormati di semua ukuran layar.

## Menguji

Buka showcase di HP atau perkecil jendela browser. Halaman **Foundations**
memiliki indikator lebar viewport dan breakpoint aktif yang berubah secara
langsung saat ukuran layar berubah.

## Nocturne v3

Navigasi bawah mobile menjadi dock melayang kelopak dengan status aktif benang aurora. Adegan gulir sinematik di Overview memakai panggung terpaku 340vh (gulir sebagai tombol putar, lapisan berlabel berpisah lalu menyatu); pada `prefers-reduced-motion` adegan menjadi statis. Breakpoint dan target sentuh v2.1 dipertahankan.
