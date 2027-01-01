import { useEffect, useRef, useState } from 'react'

/**
 * Adegan gulir sinematik Bloom Nocturne.
 *
 * Teknik diadaptasi dari Motionsites-AI/cinematic-scroll (MIT) — tanpa
 * menyalin kode/asetnya: posisi gulir adalah tombol putar (scroll as
 * playhead), panggung terpaku (pinned stage), lapisan berlabel yang
 * berpisah lalu menyatu kembali, benang cahaya yang menggambar jalurnya,
 * dan judul yang berganti pada waktunya. Gulir balik memutar film mundur.
 * Semua adegan berkode (CSS/SVG/JS), tanpa video atau aset eksternal.
 * Menghormati prefers-reduced-motion: adegan menjadi statis.
 */
const LINES = [
  <>Satu sistem, <em>empat lapisan.</em></>,
  <>Tokens menyala, <em>komponen bernapas.</em></>,
  <>Pola menata, <em>data menenangkan.</em></>,
  <>Semua menyatu jadi <em>dashboard hidup.</em></>,
]

const LAYERS = [
  { tag: 'Lapisan 01 · Tokens', body: (
    <div className="dots" aria-hidden="true">
      <i style={{ background: '#b8e62e' }} /><i style={{ background: '#2ee6a8' }} />
      <i style={{ background: '#8b7bff' }} /><i style={{ background: '#ffb224' }} />
    </div>) },
  { tag: 'Lapisan 02 · Komponen', body: <p className="big">Tombol <em>kelopak</em></p> },
  { tag: 'Lapisan 03 · Pola', body: <p className="big">Data <em>tenang</em></p> },
  { tag: 'Lapisan 04 · Template', body: <p className="big">Dashboard <em>hidup</em></p> },
]

const clamp = (v) => Math.max(0, Math.min(1, v))
const seg = (p, a, b) => clamp((p - a) / (b - a))
const ease = (t) => 1 - Math.pow(1 - t, 3)

export default function Cinematic() {
  const rootRef = useRef(null)
  const layerRefs = useRef([])
  const strandRef = useRef(null)
  const barRef = useRef(null)
  const [phase, setPhase] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const phaseRef = useRef(0)

  useEffect(() => {
    const root = rootRef.current
    const strand = strandRef.current
    if (!root || !strand) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const len = strand.getTotalLength()
    strand.style.strokeDasharray = String(len)
    if (reduced) {
      strand.style.strokeDashoffset = '0'
      return
    }
    let ticking = false
    let swapTimer = 0
    const render = () => {
      ticking = false
      const rect = root.getBoundingClientRect()
      const total = root.offsetHeight - window.innerHeight
      const p = total > 0 ? clamp(-rect.top / total) : 0
      if (barRef.current) barRef.current.style.width = `${p * 100}%`
      strand.style.strokeDashoffset = String(len * (1 - ease(seg(p, 0.05, 0.9))))
      const apart = ease(seg(p, 0.12, 0.45)) * (1 - ease(seg(p, 0.68, 0.95)))
      layerRefs.current.forEach((el, i) => {
        if (!el) return
        const spread = i - 1.5
        const spreadY = window.innerWidth < 640 ? 34 : 64
        const y = spread * apart * spreadY + (1 - apart) * i * 7
        const x = spread * apart * (window.innerWidth < 640 ? 8 : 14)
        const rot = spread * apart * 2.4
        const sc = 1 - Math.abs(spread) * apart * 0.045 - (3 - i) * 0.012 * (1 - apart)
        el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${sc})`
        el.style.zIndex = String(10 + i)
      })
      const ph = Math.min(3, Math.floor(p * 4))
      if (ph !== phaseRef.current) {
        phaseRef.current = ph
        setSwapping(true)
        clearTimeout(swapTimer)
        swapTimer = setTimeout(() => { setPhase(ph); setSwapping(false) }, 180)
      }
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(render) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    render()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      clearTimeout(swapTimer)
    }
  }, [])

  return (
    <div className="cine" ref={rootRef} aria-label="Adegan gulir sinematik Bloom Nocturne">
      <div className="cine-stage">
        <p className="cine-cap">Adegan gulir · 0{phase + 1} / 04</p>
        <p className={`cine-word${swapping ? ' is-swapping' : ''}`}>{LINES[phase]}</p>
        <div className="cine-obj">
          <svg className="cine-strand" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="bloom-strand-grad" x1="0" x2="1">
                <stop offset="0" stopColor="#b8e62e" /><stop offset=".45" stopColor="#2ee6a8" />
                <stop offset=".8" stopColor="#8b7bff" /><stop offset="1" stopColor="#ffb224" />
              </linearGradient>
            </defs>
            <path ref={strandRef} d="M-10 250 C90 250 90 60 200 60 S320 210 410 120" />
          </svg>
          {LAYERS.map((layer, i) => (
            <div
              className="cine-layer"
              key={layer.tag}
              ref={(el) => { layerRefs.current[i] = el }}
            >
              <p className="tag">{layer.tag}</p>
              {layer.body}
            </div>
          ))}
        </div>
        <p className="cine-hint">Gulir — film berjalan</p>
        <div className="cine-prog" aria-hidden="true"><i ref={barRef} /></div>
      </div>
    </div>
  )
}
