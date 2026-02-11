import React from 'react'
import { cn } from '../lib/cn'
import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white'

const variants = {
  primary: 'bg-ink-900 text-white hover:bg-ink-800 shadow-soft',
  secondary: 'bg-white text-ink-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50',
  ghost: 'bg-transparent text-ink-900 hover:bg-slate-100',
  accent: 'bg-gradient-to-r from-moss-700 to-ink-800 text-white hover:opacity-95 shadow-soft',
}

export default function Button({ as = 'button', to, href, variant = 'primary', className = '', children, ...props }) {
  const cls = cn(base, variants[variant] || variants.primary, className)

  if (as === 'link' && to) return <Link className={cls} to={to} {...props}>{children}</Link>
  if (as === 'a' && href) return <a className={cls} href={href} {...props}>{children}</a>

  return <button className={cls} {...props}>{children}</button>
}
