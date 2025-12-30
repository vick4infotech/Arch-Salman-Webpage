import React from 'react'
import { cn } from '../lib/cn'

export default function ResponsiveImage({ src, alt, caption, className = '', rounded = true, aspect = 'aspect-[16/10]' }) {
  return (
    <figure className={cn('w-full', className)}>
      <div className={cn('relative w-full overflow-hidden bg-slate-100', aspect, rounded ? 'rounded-2xl' : '')}>
        <img
          src={src}
          alt={alt || ''}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      {caption && <figcaption className="mt-2 text-xs text-slate-600">{caption}</figcaption>}
    </figure>
  )
}
