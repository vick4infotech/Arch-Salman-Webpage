import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Button from './Button'

function getWeekKey(d = new Date()) {
  // ISO week key: YYYY-Www
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const dayNum = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7)
  const yyyy = date.getUTCFullYear()
  const ww = String(weekNo).padStart(2, '0')
  return `${yyyy}-W${ww}`
}

const emojis = ['🌸','💐','✨','🎉','🌼','🎊','🌺','⭐️']

function Particles() {
  const parts = useMemo(() => {
    const n = 48
    return Array.from({ length: n }).map((_, i) => ({
      id: i,
      e: emojis[i % emojis.length],
      x: Math.random() * 100,
      y: 110 + Math.random() * 20,
      s: 0.9 + Math.random() * 1.2,
      d: 2.2 + Math.random() * 1.8,
      r: (Math.random() * 40) - 20,
      delay: Math.random() * 0.6,
    }))
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {parts.map((p) => (
        <motion.div
          key={p.id}
          className="absolute text-2xl sm:text-3xl"
          style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.r}deg) scale(${p.s})` }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 1, 0], y: [-10, -240] }}
          transition={{ duration: p.d, delay: p.delay, ease: 'easeOut' }}
        >
          {p.e}
        </motion.div>
      ))}
    </div>
  )
}

export default function BirthdayBanner() {
  const weekKey = useMemo(() => getWeekKey(new Date()), [])
  const storageKey = `birthday_closed_${weekKey}`
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const closed = localStorage.getItem(storageKey)
    if (!closed) setOpen(true)
  }, [storageKey])

  function close() {
    localStorage.setItem(storageKey, '1')
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Birthday message"
        >
          <motion.div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-soft"
            initial={{ y: 18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 10, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="relative bg-gradient-to-br from-ink-900 via-moss-700 to-ink-800 px-6 py-7 sm:px-8 sm:py-9">
              <div className="absolute inset-0 opacity-30">
                <img src="/brand/nigeria-flag.svg" alt="" className="h-full w-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/35 to-black/50" />
              <Particles />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-gold-400 ring-1 ring-white/10">
                  🎂 Celebration Week
                </div>

                <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Happy Birthday, Architect Salman Idris
                </h2>

                <p className="mt-3 text-sm sm:text-base text-slate-100/90">
                  May this new year bring strength, wisdom, and even greater impact across Kabba / Bunu / Ijumu.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button variant="accent" onClick={close}>Close</Button>
                </div>
              </div>
            </div>

            <div className="bg-white px-6 py-5 sm:px-8">
              <div className="flex items-center gap-4">
                <img src="/brand/logo.png" alt="Salman Idris" className="h-12 w-12 rounded-2xl object-cover ring-1 ring-slate-200" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink-900 truncate">Hon. Architect Salman Idris</div>
                  <div className="text-xs text-slate-600 truncate">Member, House of Representatives — Kabba / Bunu / Ijumu</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
