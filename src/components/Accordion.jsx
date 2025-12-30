import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Accordion({ items = [] }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-soft">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q + i} className="p-4">
            <button
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <div className="text-sm sm:text-base font-medium text-ink-900">{it.q}</div>
              <div className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700">
                {isOpen ? 'Hide' : 'Show'}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
