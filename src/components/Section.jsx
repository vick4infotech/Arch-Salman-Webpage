import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/cn'

export default function Section({ id, title, subtitle, children, className = '', dense = false }) {
  return (
    <section id={id} className={cn(dense ? 'py-10' : 'py-14 sm:py-16', className)}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {(title || (subtitle && subtitle.trim())) && (
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="mb-8"
          >
            {title && (
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-900">
                {title}
              </h2>
            )}
            {subtitle && subtitle.trim() && (
              <p className="mt-2 max-w-3xl text-base sm:text-lg text-slate-600">
                {subtitle}
              </p>
            )}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  )
}
