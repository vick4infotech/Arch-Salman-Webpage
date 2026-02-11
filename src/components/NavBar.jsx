import React, { useMemo, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Container from './Container'
import { cn } from '../lib/cn'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/profile', label: 'Profile' },
  { to: '/legislative-achievements', label: 'Legislative Achievements' },
  { to: '/professional-achievements', label: 'Professional Achievements' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'rounded-xl px-3 py-2 text-sm font-medium transition',
          isActive ? 'bg-slate-100 text-ink-900' : 'text-slate-600 hover:text-ink-900 hover:bg-slate-50'
        )
      }
    >
      {label}
    </NavLink>
  )
}

export default function NavBar() {
  const [open, setOpen] = useState(false)

  const desktop = useMemo(
    () => (
      <div className="hidden md:flex items-center gap-1">
        {nav.map((n) => <NavItem key={n.to} {...n} />)}
      </div>
    ),
    []
  )

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-9 w-9 overflow-hidden rounded-2xl ring-1 ring-slate-200 bg-white shadow-soft">
            <img src="/brand/logo.png" alt="Salman Idris" className="h-full w-full object-cover" loading="eager" decoding="async" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-ink-900">Salman Idris</div>
            <div className="text-xs text-slate-600">Portfolio & Public Record</div>
          </div>
        </Link>

        {desktop}

        <button
          className="md:hidden inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-ink-900"
          onClick={() => setOpen((s) => !s)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          Menu
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <Container className="py-3">
              <div className="flex flex-col gap-1">
                {nav.map((n) => <NavItem key={n.to} {...n} onClick={() => setOpen(false)} />)}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
