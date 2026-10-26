import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext.jsx'

const ease = [0.22, 1, 0.36, 1]

/**
 * Accessible modal shell: Esc / backdrop close, scroll lock, focus moved in
 * on open, focus kept inside while open, and returned to the trigger on close.
 */
export default function Dialog({ open, onClose, label, children, className = '', dark = false }) {
  const { t } = useLang()
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  // Keep the latest onClose without re-running the open/close effect on every render
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const trigger = document.activeElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current()
      if (e.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      trigger?.focus?.({ preventScroll: true })
    }
  }, [open])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="dialog"
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-sm"
            onClick={onClose}
            aria-label={t.close}
            tabIndex={-1}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={`relative max-h-[92svh] w-full overflow-y-auto ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink'} ${className}`}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className={`absolute end-3 top-3 z-10 flex h-11 w-11 items-center justify-center transition-colors ${
                dark ? 'text-paper/80 hover:text-paper' : 'bg-paper/90 text-ink hover:bg-ink hover:text-paper'
              }`}
              aria-label={t.close}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
