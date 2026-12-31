import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from './Button.jsx'

/** Modal — controlled via open/onClose. Escape and backdrop click close it. */
export function Modal({ open, onClose, title, children, footer, labelledBy = 'b-modal-title' }) {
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
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="b-modal__header">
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
            initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            role="status"
          >
            <div style={{ flex: 1 }}>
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
