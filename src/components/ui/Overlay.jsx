import { useEffect } from 'react'
import { AnimatePresence, motion, useDragControls } from 'framer-motion'
import { Button } from './Button.jsx'

/**
 * Modal — controlled via open/onClose. Escape and backdrop click close it.
 * Di layar kecil modal menjadi bottom sheet: bisa ditutup dengan swipe
 * ke bawah pada handle/header, atau tombol tutup besar.
 */
export function Modal({ open, onClose, title, children, footer, labelledBy = 'b-modal-title' }) {
  const dragControls = useDragControls()
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="b-modal-backdrop"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="b-modal"
            role="dialog" aria-modal="true" aria-labelledby={labelledBy}
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 64 }}
            transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
            drag="y"
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 550) onClose()
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="b-modal__handle"
              aria-hidden="true"
              onPointerDown={(e) => dragControls.start(e)}
            />
            <div
              className="b-modal__header"
              onPointerDown={(e) => {
                if (window.matchMedia('(max-width: 640px)').matches) dragControls.start(e)
              }}
            >
              <h2 className="b-modal__title" id={labelledBy}>{title}</h2>
              <button className="b-icon-btn" onClick={onClose} aria-label="Tutup dialog">✕</button>
            </div>
            <div className="b-modal__body">{children}</div>
            {footer && <div className="b-modal__footer">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** ConfirmDialog — Modal preset for destructive/confirm actions. */
export function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = 'Ya, lanjutkan', danger = false }) {
  return (
    <Modal
      open={open} onClose={onClose} title={title}
      footer={(
        <>
          <Button variant="secondary" onClick={onClose}>Batal</Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>{confirmLabel}</Button>
        </>
      )}
    >
      {description}
    </Modal>
  )
}

/** Toasts — items: [{ id, tone, title, description }], onDismiss(id). */
export function Toasts({ items, onDismiss }) {
  return (
    <div className="b-toasts" aria-live="polite">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            className={`b-toast b-toast--${t.tone || 'info'}`}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) onDismiss(t.id)
            }}
            role="status"
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <p className="b-toast__title">{t.title}</p>
              {t.description && <p className="b-toast__desc">{t.description}</p>}
            </div>
            <button className="b-icon-btn" onClick={() => onDismiss(t.id)} aria-label="Tutup notifikasi">✕</button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
