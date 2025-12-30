import React, { useMemo, useState } from 'react'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import { projects, projectCategories } from '../data/projects'
import { cn } from '../lib/cn'

export default function Projects() {
  const [category, setCategory] = useState('all')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return projects
      .filter((p) => (category === 'all' ? true : p.category === category))
      .filter((p) => {
        if (!term) return true
        const hay = `${p.title} ${p.location} ${p.description}`.toLowerCase()
        return hay.includes(term)
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [category, q])

  return (
    <AnimatedPage>
      <Section
        title="Projects"
        subtitle="Image-rich delivery record. Filter by category, search by location, and open full project details."
        className="bg-slate-50"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterChip active={category === 'all'} onClick={() => setCategory('all')} label="All" />
            {projectCategories.map((c) => (
              <FilterChip key={c.key} active={category === c.key} onClick={() => setCategory(c.key)} label={c.label} />
            ))}
          </div>

          <div className="w-full md:w-[320px]">
            <label className="sr-only" htmlFor="search">Search projects</label>
            <input
              id="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by title, location, keywords…"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-soft outline-none focus:border-gold-400"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-soft">
            No projects match your filters. Try clearing search or choosing “All”.
          </div>
        )}
      </Section>
    </AnimatedPage>
  )
}

function FilterChip({ active, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full px-4 py-2 text-sm transition ring-1 ring-inset',
        active ? 'bg-ink-900 text-white ring-ink-900' : 'bg-white text-slate-700 ring-slate-200 hover:bg-slate-50'
      )}
    >
      {label}
    </button>
  )
}
