import React, { useState } from 'react'
import ResponsiveImage from './ResponsiveImage'
import Lightbox from './Lightbox'

export default function GalleryGrid({ items = [], columns = 3 }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const cols =
    columns === 2 ? 'grid-cols-2'
    : columns === 4 ? 'grid-cols-2 md:grid-cols-4'
    : 'grid-cols-2 md:grid-cols-3'

  return (
    <>
      <div className={`grid ${cols} gap-4`}>
        {items.map((img, i) => (
          <button
            key={img.src + i}
            className="group text-left"
            onClick={() => { setIndex(i); setOpen(true) }}
            aria-label={`Open image ${i + 1}`}
          >
            <div className="transition-transform duration-200 group-hover:scale-[1.01]">
              <ResponsiveImage src={img.src} alt={img.alt} caption={img.caption} aspect="aspect-[4/3]" />
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        index={index}
        onIndexChange={(next) => setIndex(typeof next === 'function' ? next(index) : next)}
      />
    </>
  )
}
