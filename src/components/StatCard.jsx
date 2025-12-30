import React from 'react'
import { motion } from 'framer-motion'

export default function StatCard({ label, value, note }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
    >
      <div className="text-sm text-slate-600">{label}</div>
      <div className="mt-2 text-3xl font-semibold tracking-tight text-ink-900">{value}</div>
      {note && <div className="mt-2 text-xs text-slate-500">{note}</div>}
    </motion.div>
  )
}
