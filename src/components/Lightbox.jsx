import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Button from './Button'

export default function Lightbox({ open, onClose, items = [], index = 0, onIndexChange }) {
  const item = items[index]

  useEffect(() => {
    function onKey(e) {
      if (!open) return
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowRight') onIndexChange?.((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndexChange?.((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onClose, onIndexChange])

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-soft"
            initial={{ y: 20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-ink-900">Gallery</div>
                {item.caption && <div className="truncate text-xs text-slate-600">{item.caption}</div>}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" onClick={() => onIndexChange?.((index - 1 + items.length) % items.length)}>Prev</Button>
                <Button variant="secondary" onClick={() => onIndexChange?.((index + 1) % items.length)}>Next</Button>
                <Button variant="primary" onClick={onClose}>Close</Button>
              </div>
            </div>

            <div className="relative bg-slate-100">
              <img
                src={item.src}
                alt={item.alt || ''}
                className="h-[60vh] w-full object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
