import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Badge, Button, Card, Checkbox, ConfirmDialog, EmptyState, Input, Modal,
  Pagination, Select, Skeleton, StatCard, Switch, Table, Tabs, Textarea,
} from '../components/ui/index.js'
import { brandScale, employees, neutralScale, nocturneScale, rupiah, semanticScale, statusTone } from './data.js'
import Cinematic from './Cinematic.jsx'

const fade = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.32, ease: [0.2, 0, 0, 1] },
}

export function Code({ children }) {
  return <pre className="code"><code>{children}</code></pre>
}

function Swatches({ scale }) {
  return (
    <div className="swatch-grid">
      {scale.map(([name, hex]) => (
        <div className="swatch" key={name}>
          <div className="swatch__color" style={{ background: hex }} />
          <div className="swatch__meta"><b>{name}</b><span>{hex}</span></div>
        </div>
      ))}
    </div>
  )
}

export function OverviewSection({ go }) {
  return (
    <>
      <div className="hero">
        <span className="hero__eyebrow">Bloom Enterprise · Nocturne v3</span>
        <h2>Antarmuka yang <span className="it">hidup</span> di malam hari.</h2>
        <p>
          Bukan lagi kartu putih di atas abu-abu. Bloom Nocturne adalah design system
          enterprise berlapis kaca gelap, benang aurora yang mengalir antar komponen,
          dan geometri kelopak — tokens, komponen React, pola, dan template yang
          konsisten, aksesibel, dan siap dipakai di proyek nyata.
        </p>
        <div className="hero__actions">
          <Button size="lg" onClick={() => go('components')}>Lihat komponen</Button>
          <Button size="lg" variant="secondary" onClick={() => go('foundations')}>Design tokens</Button>
          <Button size="lg" variant="ghost" onClick={() => go('templates')}>Template halaman →</Button>
        </div>
        <div className="hero__thread" aria-hidden="true" />
      </div>

      <Cinematic />

      <motion.div className="grid grid--4 section" {...fade}>
        <StatCard label="Komponen UI" value="18" delta="React" deltaNote="siap impor" />
        <StatCard label="Design tokens" value="90+" delta="JSON + CSS" deltaNote="+ Tailwind preset" />
        <StatCard label="Template halaman" value="3" delta="Dashboard, login," deltaNote="pengaturan" />
        <StatCard label="Mode tampilan" value="2" delta="Nocturne & Bone" deltaNote="via data-theme" />
      </motion.div>

      <div className="section">
        <h2>Isi library ini</h2>
        <p>Empat lapisan asset yang bisa dipakai terpisah atau sekaligus, mengikuti struktur design system enterprise pada umumnya.</p>
        <div className="grid grid--2">
          {[
            ['Foundations & Tokens', 'Tinta hijau-hitam dan tulang, empat warna hidup aurora, geometri kelopak, tipografi editorial serif/sans/mono, spacing 4pt, elevation strata, dan motion refined. Tersedia sebagai JSON (format W3C design tokens), CSS custom properties, dan Tailwind preset.'],
            ['Komponen UI React', 'Button, form controls, Badge, Card, StatCard, Table, Tabs, Modal, Toast, Sidebar, Topbar, Breadcrumb, Pagination, EmptyState, dan Skeleton — dengan variant, state, dan aksesibilitas bawaan.'],
            ['Patterns', 'Pola enterprise yang sudah terangkai: form data dengan validasi, data table dengan pencarian, filter, dan pagination, serta dashboard KPI.'],
            ['Templates', 'Template halaman utuh siap adaptasi: dashboard admin, halaman login, dan halaman pengaturan akun/organisasi.'],
          ].map(([title, desc]) => (
            <Card key={title} title={title}><p style={{ margin: 0, color: 'var(--bloom-text-secondary)', lineHeight: 1.65 }}>{desc}</p></Card>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Cara pakai singkat</h2>
        <Code>{`// 1. Impor tokens + style komponen sekali di root aplikasi
import 'tema-bloom-life-react/tokens/tokens.css'
import 'tema-bloom-life-react/src/components/ui/ui.css'

// 2. Impor komponen yang dibutuhkan
import { Button, Input, Table, Badge } from 'tema-bloom-life-react'

// 3. Mode gelap: tambahkan data-theme="dark" pada <html>`}</Code>
        <p>Detail lengkap ada di README dan folder <code>docs/</code> pada repository.</p>
      </div>
    </>
  )
}

function useViewportWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)
  useEffect(() => {
    let raf = 0
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setWidth(window.innerWidth))
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])
  return width
}

function breakpointLabel(width) {
  if (width <= 480) return 'mobile kecil (≤480px)'
  if (width <= 640) return 'mobile (≤640px)'
  if (width <= 768) return 'tablet kecil (≤768px)'
  if (width <= 1024) return 'tablet / drawer (≤1024px)'
  return 'desktop (>1024px)'
}

export function FoundationsSection() {
  const viewportWidth = useViewportWidth()
  return (
    <div className="section" style={{ marginTop: 8 }}>
      <h2>Foundations</h2>
      <p className="lead">Nilai dasar design system. Semua token tersedia di <code>tokens/</code> sebagai JSON, CSS custom properties (<code>--bloom-*</code>), dan Tailwind preset.</p>

      <h3>Warna identitas — Nocturne</h3>
      <p>Empat warna hidup di atas tinta hijau-hitam dan tulang. Gradiennya — benang aurora — bukan dekorasi: ia menandai aksi utama, status aktif, dan arah gerak di seluruh sistem.</p>
      <Swatches scale={nocturneScale} />

      <h3>Skala brand — Aurora</h3>
      <p>Skala turunan aurora untuk state dan permukaan. <code>brand-700</code> adalah primary di mode terang Bone; aurora penuh menjadi primary di mode gelap Nocturne.</p>
      <Swatches scale={brandScale} />

      <h3>Warna netral</h3>
      <p>Netral tinta–tulang untuk teks, latar, border, dan permukaan strata.</p>
      <Swatches scale={neutralScale} />

      <h3>Warna semantik</h3>
      <p>Status dan umpan balik: sukses, peringatan, bahaya, dan informasi. Selalu dampingi warna dengan label teks, jangan mengandalkan warna saja.</p>
      <Swatches scale={semanticScale} />
      <div className="demo"><div className="demo__row">
        <Badge tone="success" dot>Aktif</Badge><Badge tone="warning" dot>Menunggu</Badge>
        <Badge tone="danger" dot>Gagal</Badge><Badge tone="info" dot>Informasi</Badge>
        <Badge tone="brand">Premium</Badge><Badge>Netral</Badge>
      </div></div>

      <h3>Tipografi</h3>
      <p>Tipografi editorial tiga suara: serif <b>Georgia</b> untuk judul dan angka besar, sans <b>Inter</b> untuk antarmuka, mono <b>JetBrains Mono</b> untuk label dan data tabular. Kontras skala yang berani.</p>
      <div className="demo">
        {[['text-4xl / 36px', 36, 700, 'Judul halaman'], ['text-3xl / 30px', 30, 700, 'Judul section'],
          ['text-2xl / 24px', 24, 600, 'Judul kartu besar'], ['text-xl / 20px', 20, 600, 'Subjudul'],
          ['text-md / 16px', 16, 500, 'Teks penekanan'], ['text-base / 14px', 14, 400, 'Teks antarmuka standar'],
          ['text-sm / 13px', 13, 400, 'Teks pendukung'], ['text-xs / 12px', 12, 600, 'LABEL & BADGE']].map(([name, size, weight, sample]) => (
          <div className="type-row" key={name}><span>{name}</span><span style={{ fontSize: size, fontWeight: weight }}>{sample}</span></div>
        ))}
      </div>

      <h3>Spacing — skala 4pt</h3>
      <div className="demo">
        {[4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map((s) => (
          <div className="space-row" key={s}><span>space-{s / 4} · {s}px</span><div className="space-bar" style={{ width: s * 3 }} /></div>
        ))}
      </div>

      <h3>Responsivitas & breakpoint</h3>
      <p>
        Library ini mobile-first dan reaktif terhadap perubahan ukuran layar maupun orientasi.
        Coba ubah ukuran jendela atau putar HP Anda — indikator ini dan layout di sekitarnya
        menyesuaikan secara langsung.
      </p>
      <div className="demo">
        <div className="demo__row">
          <span className="viewport-badge" aria-live="polite">
            Lebar viewport: {viewportWidth}px · {breakpointLabel(viewportWidth)}
          </span>
        </div>
        <div className="grid grid--2" style={{ marginTop: 16 }}>
          <Card title="≤1024px — navigasi drawer">
            <p style={{ margin: 0, color: 'var(--bloom-text-secondary)', lineHeight: 1.65 }}>
              Sidebar menjadi drawer geser (hamburger, swipe kiri untuk menutup) plus nav bawah
              dengan target sentuh besar dan safe-area.
            </p>
          </Card>
          <Card title="≤640px — komponen mobile">
            <p style={{ margin: 0, color: 'var(--bloom-text-secondary)', lineHeight: 1.65 }}>
              Tabel menjadi kartu bertumpuk berlabel, modal menjadi bottom sheet yang bisa
              di-swipe ke bawah, form satu kolom, input 16px agar iOS tidak zoom otomatis,
              dan semua target sentuh minimal 44px.
            </p>
          </Card>
        </div>
      </div>

      <h3>Radius, elevation & motion</h3>
      <div className="grid grid--3">
        <Card title="Radius kelopak"><p style={{ margin: 0, color: 'var(--bloom-text-secondary)' }}>Geometri khas Nocturne: radius asimetris 30/6 — satu sudut membulat penuh, satu nyaris siku — di semua permukaan, dari tombol sampai modal.</p></Card>
        <Card title="Elevation strata"><p style={{ margin: 0, color: 'var(--bloom-text-secondary)' }}>Permukaan kaca berlapis dengan bayangan dalam dan cahaya aurora halus; shadow-sm/md/lg untuk kartu, dropdown, modal.</p></Card>
        <Card title="Motion"><p style={{ margin: 0, color: 'var(--bloom-text-secondary)' }}>160/280/480ms dengan easing cubic-bezier(.22,1,.36,1). Cair dan refined, tanpa memantul, menghormati prefers-reduced-motion.</p></Card>
      </div>
    </div>
  )
}

export function ComponentsSection({ toast }) {
  const [tab, setTab] = useState('ringkasan')
  const [modal, setModal] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [page, setPage] = useState(2)
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const emailError = email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Format email belum valid.' : undefined

  const simulate = () => { setLoading(true); setTimeout(() => { setLoading(false); toast('success', 'Data tersimpan', 'Perubahan berhasil disimpan ke server.') }, 1100) }

  return (
    <div className="section" style={{ marginTop: 8 }}>
      <h2>Components</h2>
      <p className="lead">Galeri komponen UI React di <code>src/components/ui/</code>. Setiap komponen memakai design tokens, mendukung keyboard focus yang terlihat, dan mode terang/gelap.</p>

      <h3>Button</h3>
      <div className="demo">
        <div className="demo__row">
          <Button>Primary</Button><Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button><Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="demo__row">
          <Button size="sm">Kecil</Button><Button>Sedang</Button><Button size="lg">Besar</Button>
          <Button loading={loading} onClick={simulate}>{loading ? 'Menyimpan…' : 'Simpan (coba loading)'}</Button>
        </div>
      </div>
      <Code>{`<Button variant="primary" size="md" loading={saving} onClick={save}>
  Simpan perubahan
</Button>`}</Code>

      <h3>Form controls</h3>
      <div className="demo">
        <div className="form-grid">
          <Input label="Nama lengkap" placeholder="cth. Ayu Lestari" required />
          <Input label="Email kerja" type="email" placeholder="nama@perusahaan.id" value={email}
            onChange={(e) => setEmail(e.target.value)} error={emailError} hint="Dipakai untuk notifikasi akun." />
          <Select label="Departemen" placeholder="Pilih departemen" options={['Engineering', 'Product', 'Design', 'Finance', 'People'].map((d) => ({ value: d, label: d }))} />
          <Input label="Kode karyawan" value="EMP-2026-001" disabled hint="Dibuat otomatis oleh sistem." />
        </div>
        <div style={{ marginTop: 16 }}>
          <Textarea label="Catatan" placeholder="Tulis catatan tambahan…" />
        </div>
        <div className="demo__row" style={{ marginTop: 16 }}>
          <Checkbox label="Saya menyetujui kebijakan perusahaan" defaultChecked />
          <Switch label="Notifikasi email" defaultChecked />
          <Switch label="Mode pemeliharaan" />
        </div>
      </div>

      <h3>Card & StatCard</h3>
      <div className="grid grid--3">
        <StatCard label="Total karyawan" value="1.284" delta="+4,2%" deltaNote="vs bulan lalu" />
        <StatCard label="Kehadiran hari ini" value="96,8%" delta="+0,6%" deltaNote="vs kemarin" />
        <StatCard label="Pengajuan tertunda" value="37" delta="-12" deltaDirection="down" deltaNote="perlu ditinjau" />
      </div>
      <div style={{ marginTop: 16 }}>
        <Card title="Ringkasan organisasi" subtitle="Diperbarui 5 menit lalu" actions={<Badge tone="success" dot>Sehat</Badge>}
          footer={<><Button variant="secondary">Unduh laporan</Button><Button onClick={() => toast('info', 'Laporan dibuat', 'File PDF sedang disiapkan.')}>Buat laporan</Button></>}>
          <p style={{ margin: 0, color: 'var(--bloom-text-secondary)', lineHeight: 1.65 }}>
            Kartu standar untuk mengelompokkan konten terkait, dengan slot header, aksi, dan footer.
          </p>
        </Card>
      </div>

      <h3>Tabs, Breadcrumb & Pagination</h3>
      <div className="demo">
        <Tabs label="Detail karyawan" value={tab} onChange={setTab} items={[
          { id: 'ringkasan', label: 'Ringkasan' }, { id: 'kehadiran', label: 'Kehadiran' },
          { id: 'penggajian', label: 'Penggajian' }, { id: 'dokumen', label: 'Dokumen' },
        ]} />
        <p style={{ color: 'var(--bloom-text-secondary)' }}>Tab aktif: <b>{tab}</b>. Indikator bergerak halus mengikuti tab terpilih.</p>
        <div className="demo__row" style={{ justifyContent: 'space-between' }}>
          <Pagination page={page} totalPages={9} onChange={setPage} />
          <span style={{ color: 'var(--bloom-text-muted)', fontSize: 13 }}>Halaman {page} dari 9</span>
        </div>
      </div>

      <h3>Modal, Confirm & Toast</h3>
      <div className="demo"><div className="demo__row">
        <Button onClick={() => setModal(true)}>Buka modal</Button>
        <Button variant="danger" onClick={() => setConfirm(true)}>Hapus data…</Button>
        <Button variant="secondary" onClick={() => toast('success', 'Berhasil', 'Operasi selesai tanpa kendala.')}>Toast sukses</Button>
        <Button variant="secondary" onClick={() => toast('warning', 'Perhatian', 'Sesi akan berakhir dalam 5 menit.')}>Toast peringatan</Button>
      </div></div>
      <Modal open={modal} onClose={() => setModal(false)} title="Detail persetujuan"
        footer={<><Button variant="secondary" onClick={() => setModal(false)}>Tutup</Button>
          <Button onClick={() => { setModal(false); toast('success', 'Disetujui', 'Pengajuan telah disetujui.') }}>Setujui</Button></>}>
        Di HP modal menjadi sheet kelopak yang naik dari bawah dan bisa di-swipe; di layar lebar ia kartu melayang di tengah. Escape untuk menutup.
        Gunakan untuk keputusan yang membutuhkan fokus penuh dari pengguna.
      </Modal>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} danger
        title="Hapus data karyawan?" confirmLabel="Ya, hapus"
        description="Data yang dihapus tidak dapat dikembalikan. Tindakan ini tercatat di log audit."
        onConfirm={() => { setConfirm(false); toast('danger', 'Data dihapus', 'Record telah dihapus dari sistem.') }} />

      <h3>EmptyState & Skeleton</h3>
      <div className="grid grid--2">
        <Card><EmptyState icon="▢" title="Belum ada data" description="Data yang Anda cari belum tersedia. Tambahkan data pertama untuk memulai."
          action={<Button onClick={() => toast('info', 'Formulir dibuka', 'Silakan lengkapi data baru.')}>Tambah data</Button>} /></Card>
        <Card title="Memuat data…">
          <div style={{ display: 'grid', gap: 12 }}>
            <Skeleton height={20} width="55%" /><Skeleton height={14} /><Skeleton height={14} width="82%" /><Skeleton height={14} width="64%" />
          </div>
        </Card>
      </div>
    </div>
  )
}

const employeeColumns = [
  { key: 'name', label: 'Nama', render: (r) => <b>{r.name}</b> },
  { key: 'role', label: 'Jabatan' },
  { key: 'department', label: 'Departemen' },
  { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]} dot>{r.status}</Badge> },
  { key: 'salary', label: 'Gaji pokok', align: 'right', render: (r) => rupiah(r.salary) },
]

export function PatternsSection({ toast }) {
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 5
  const filtered = useMemo(() => employees.filter((e) =>
    (e.name + e.role).toLowerCase().includes(query.toLowerCase()) && (!dept || e.department === dept)), [query, dept])
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const rows = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="section" style={{ marginTop: 8 }}>
      <h2>Patterns</h2>
      <p className="lead">Pola antarmuka enterprise yang terangkai dari komponen di atas. Data pada contoh ini adalah data contoh.</p>

      <h3>Data table — pencarian, filter & pagination</h3>
      <div className="toolbar">
        <Input label="Cari karyawan" placeholder="Nama atau jabatan…" value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1) }} />
        <div className="toolbar__select">
          <Select label="Departemen" placeholder="Semua departemen" value={dept}
            onChange={(e) => { setDept(e.target.value); setPage(1) }}
            options={[...new Set(employees.map((e) => e.department))].map((d) => ({ value: d, label: d }))} />
        </div>
        <Button onClick={() => toast('info', 'Tambah karyawan', 'Formulir data karyawan dibuka.')}>+ Tambah karyawan</Button>
      </div>
      {rows.length
        ? <Table columns={employeeColumns} rows={rows} caption={`${filtered.length} karyawan`} />
        : <Card><EmptyState icon="⌕" title="Tidak ada hasil" description="Tidak ada karyawan yang cocok dengan pencarian dan filter saat ini."
            action={<Button variant="secondary" onClick={() => { setQuery(''); setDept(''); setPage(1) }}>Reset filter</Button>} /></Card>}
      <div className="demo__row" style={{ justifyContent: 'space-between', marginTop: 14 }}>
        <span style={{ color: 'var(--bloom-text-muted)', fontSize: 13 }}>Menampilkan {rows.length} dari {filtered.length} data</span>
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>

      <h3>Form enterprise — data karyawan</h3>
      <Card title="Data karyawan baru" subtitle="Field bertanda * wajib diisi"
        footer={<><Button variant="secondary">Batal</Button>
          <Button onClick={() => toast('success', 'Karyawan ditambahkan', 'Data contoh berhasil disimpan.')}>Simpan karyawan</Button></>}>
        <div className="form-grid">
          <Input label="Nama lengkap" required placeholder="cth. Ayu Lestari" />
          <Input label="Email kerja" type="email" required placeholder="nama@perusahaan.id" />
          <Select label="Departemen" required placeholder="Pilih departemen"
            options={['Engineering', 'Product', 'Design', 'Finance', 'People', 'Operations'].map((d) => ({ value: d, label: d }))} />
          <Select label="Status kepegawaian" options={['Tetap', 'Kontrak', 'Probation', 'Magang'].map((s) => ({ value: s, label: s }))} />
          <Input label="Tanggal mulai" type="date" />
          <Input label="Gaji pokok (Rp)" type="number" placeholder="cth. 15000000" />
        </div>
        <div style={{ marginTop: 16 }}><Textarea label="Catatan HR" placeholder="Catatan internal (opsional)…" /></div>
        <div className="demo__row" style={{ marginTop: 16 }}>
          <Switch label="Kirim email sambutan" defaultChecked />
          <Checkbox label="Buat akun sistem otomatis" defaultChecked />
        </div>
      </Card>

      <h3>Dashboard KPI</h3>
      <div className="grid grid--4">
        <StatCard label="Pendapatan bulan ini" value="Rp4,82 M" delta="+8,1%" deltaNote="vs bulan lalu" />
        <StatCard label="Pengguna aktif" value="48.291" delta="+2,4%" deltaNote="30 hari terakhir" />
        <StatCard label="Tiket terbuka" value="126" delta="-18" deltaDirection="down" deltaNote="sejak kemarin" />
        <StatCard label="Uptime layanan" value="99,95%" delta="+0,02%" deltaNote="30 hari terakhir" />
      </div>
    </div>
  )
}

export function TemplatesSection({ toast }) {
  const [loginEmail, setLoginEmail] = useState('')
  const [settingsTab, setSettingsTab] = useState('profil')
  return (
    <div className="section" style={{ marginTop: 8 }}>
      <h2>Templates</h2>
      <p className="lead">Template halaman utuh yang dirangkai dari asset library ini. Salin strukturnya, ganti data contoh dengan data aplikasi Anda.</p>

      <h3>Template — Dashboard admin</h3>
      <div className="template-frame">
        <div className="b-topbar template-topbar">
          <b>✿ Bloom Nocturne Admin</b>
          <span className="template-topbar__page" style={{ color: 'var(--bloom-text-muted)', fontSize: 13 }}>Overview</span>
          <div className="b-topbar__spacer" />
          <Badge tone="success" dot>Sistem normal</Badge>
          <Button size="sm" variant="secondary" onClick={() => toast('info', 'Ekspor dimulai', 'Laporan sedang disiapkan.')}>Ekspor</Button>
        </div>
        <div className="template-body">
          <div className="grid grid--4">
            <StatCard label="Total karyawan" value="1.284" delta="+4,2%" deltaNote="vs bulan lalu" />
            <StatCard label="Kehadiran" value="96,8%" delta="+0,6%" deltaNote="hari ini" />
            <StatCard label="Cuti berjalan" value="23" delta="3 kembali" deltaNote="minggu ini" />
            <StatCard label="Persetujuan" value="37" delta="-12" deltaDirection="down" deltaNote="tertunda" />
          </div>
          <div style={{ marginTop: 16 }}>
            <Table columns={employeeColumns} rows={employees.slice(0, 4)} caption="Karyawan terbaru" />
          </div>
        </div>
      </div>

      <h3>Template — Halaman login</h3>
      <div className="template-frame">
        <div className="login-wrap">
          <Card className="login-card">
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div className="docs-logo" style={{ margin: '0 auto 12px' }}>B</div>
              <h3 style={{ margin: '0 0 4px', fontSize: 20, fontFamily: 'var(--bloom-font-serif)', fontWeight: 400 }}>Masuk ke Bloom Nocturne</h3>
              <p style={{ margin: 0, color: 'var(--bloom-text-secondary)', fontSize: 13 }}>Gunakan akun kerja Anda untuk melanjutkan.</p>
            </div>
            <div style={{ display: 'grid', gap: 14 }}>
              <Input label="Email kerja" type="email" placeholder="nama@perusahaan.id" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
              <Input label="Kata sandi" type="password" placeholder="••••••••" />
              <div className="demo__row" style={{ justifyContent: 'space-between' }}>
                <Checkbox label="Ingat saya" />
                <a href="#templates" onClick={(e) => e.preventDefault()} style={{ fontSize: 13 }}>Lupa kata sandi?</a>
              </div>
              <Button size="lg" onClick={() => toast('success', 'Login contoh', 'Ini template — sambungkan ke auth aplikasi Anda.')}>Masuk</Button>
              <Button size="lg" variant="secondary" onClick={() => toast('info', 'SSO', 'Sambungkan ke penyedia SSO organisasi Anda.')}>Masuk dengan SSO</Button>
            </div>
          </Card>
        </div>
      </div>

      <h3>Template — Pengaturan</h3>
      <div className="template-frame">
        <div className="template-body">
          <Tabs label="Pengaturan" value={settingsTab} onChange={setSettingsTab} items={[
            { id: 'profil', label: 'Profil' }, { id: 'organisasi', label: 'Organisasi' },
            { id: 'keamanan', label: 'Keamanan' }, { id: 'notifikasi', label: 'Notifikasi' },
          ]} />
          <div style={{ marginTop: 20, display: 'grid', gap: 16 }}>
            {settingsTab === 'profil' && (<>
              <div className="form-grid">
                <Input label="Nama tampilan" defaultValue="Ayu Lestari" />
                <Input label="Jabatan" defaultValue="Product Manager" />
              </div>
              <Textarea label="Bio singkat" defaultValue="Memimpin pengembangan produk enterprise." />
            </>)}
            {settingsTab === 'organisasi' && (<>
              <div className="form-grid">
                <Input label="Nama organisasi" defaultValue="PT Contoh Nusantara" />
                <Select label="Zona waktu" options={['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura', 'UTC'].map((z) => ({ value: z, label: z }))} />
              </div>
            </>)}
            {settingsTab === 'keamanan' && (<>
              <Switch label="Autentikasi dua faktor (2FA)" defaultChecked />
              <Switch label="Wajib SSO untuk semua anggota" />
              <div><Button variant="secondary" onClick={() => toast('info', 'Sesi', 'Daftar sesi aktif dibuka.')}>Lihat sesi aktif</Button></div>
            </>)}
            {settingsTab === 'notifikasi' && (<>
              <Switch label="Ringkasan email harian" defaultChecked />
              <Switch label="Notifikasi persetujuan" defaultChecked />
              <Switch label="Pengumuman produk" />
            </>)}
            <div className="demo__row" style={{ justifyContent: 'flex-end' }}>
              <Button variant="secondary">Batal</Button>
              <Button onClick={() => toast('success', 'Pengaturan disimpan', 'Perubahan telah diterapkan.')}>Simpan perubahan</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
