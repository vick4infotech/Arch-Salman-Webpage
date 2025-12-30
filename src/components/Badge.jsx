import React from 'react'
import { cn } from '../lib/cn'

const map = {
  Completed: 'bg-moss-700/10 text-moss-700 ring-moss-700/15',
  Ongoing: 'bg-gold-500/10 text-ink-900 ring-gold-500/20',
  Planned: 'bg-slate-100 text-slate-700 ring-slate-200',
  'Verify/Update': 'bg-amber-50 text-amber-900 ring-amber-200',
}

export default function Badge({ children, tone, className = '' }) {
  const style = map[tone || children] || 'bg-slate-100 text-slate-700 ring-slate-200'
  return (
    <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset', style, className)}>
      {children}
    </span>
  )
}
