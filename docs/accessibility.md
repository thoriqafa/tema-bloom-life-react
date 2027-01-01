# Panduan Aksesibilitas

Library ini dirancang mengikuti WCAG 2.2 AA sebagai target minimum.

## Kontras warna

- Teks utama `neutral-900` (#1b202c) di atas `neutral-50` (#f8f9fb): kontras > 12:1.
- Teks sekunder `neutral-600` (#556075) di atas putih: kontras ≈ 6:1.
- Teks di atas primary `brand-600` (#7c3489) memakai putih: kontras ≈ 7:1.
- Di mode gelap, primary `brand-300` (#d0a3d9) di atas `neutral-950` dan teks
  `brand-950` di atasnya sama-sama memenuhi AA untuk teks normal.
- Warna semantik (success/warning/danger/info) selalu dipasangkan dengan label
  teks pada Badge dan Toast — jangan menyampaikan status hanya lewat warna.

## Fokus & keyboard

- Semua kontrol interaktif menampilkan focus ring 2px (`--bloom-focus`) dengan
  offset, terlihat di mode terang maupun gelap.
- Modal menutup dengan tombol `Escape`, klik backdrop, atau tombol tutup;
  scroll latar dikunci selama modal terbuka.
- Tabs, Pagination, Sidebar, Checkbox, dan Switch memakai elemen native
  (`button`/`input`) sehingga dapat dioperasikan penuh dengan keyboard dan
  terbaca benar oleh screen reader.
- Urutan tab mengikuti urutan visual; jangan memakai `tabIndex` positif.

## Label & semantik

- Input, Select, dan Textarea selalu memiliki `<label>` terhubung; pesan error
  memakai `role="alert"` dan `aria-invalid`.
- Tabel memakai `<th scope="col">` dan caption opsional.
- Breadcrumb dan Pagination memakai `aria-label` dan `aria-current`.
- Toast diumumkan lewat `aria-live="polite"`.

## Motion

- Durasi transisi 120–320ms dengan easing standar; tidak ada animasi memantul
  atau berputar terus-menerus selain indikator loading.
- `prefers-reduced-motion: reduce` menonaktifkan animasi dekoratif dan
  memperlambat spinner; Framer Motion dikonfigurasi `reducedMotion="user"`.

## Target sentuh

- Tinggi kontrol standar 38px (besar 44px); pada antarmuka sentuh utama,
  gunakan ukuran `lg` agar mendekati rekomendasi target 44px.
- Navigasi mobile showcase memakai bar bawah dengan target selebar layar.

## Checklist sebelum rilis

1. Navigasi seluruh halaman hanya dengan keyboard — fokus selalu terlihat.
2. Periksa kontras teks baru dengan token yang dipilih.
3. Pastikan setiap status berwarna memiliki label teks.
4. Uji dengan reduced motion aktif.
5. Uji zoom 200% — layout tidak boleh kehilangan konten atau fungsi.

## Nocturne v3

Fokus keyboard memakai ring aurora; teks di atas benang aurora memakai tinta gelap `#08110b`. Status tidak hanya dibedakan warna (label mono + titik berdenyut). Animasi medan aurora, logo berputar, dan adegan gulir nonaktif pada `prefers-reduced-motion`.
