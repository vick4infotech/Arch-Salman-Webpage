import React from 'react'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import Badge from '../components/Badge'
import StatCard from '../components/StatCard'
import GalleryGrid from '../components/GalleryGrid'

import { legislative } from '../data/legislative'
import { profile } from '../data/profile'

export default function Legislative() {
  return (
    <AnimatedPage>
      <Section
        title="Legislative Achievements"
        subtitle="A proof-of-work layout: structured records, status tags, and year grouping. Replace placeholders with confirmed entries and references."
        className="bg-slate-50"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {legislative.summary.map((s) => <StatCard key={s.label} label={s.label} value={s.value} note={s.note} />)}
        </div>
      </Section>

      <Section title="Bills & Motions" subtitle="Grouped by year for clarity.">
        <div className="space-y-5">
          {legislative.timeline.map((t) => (
            <div key={t.year} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-lg font-semibold text-ink-900">{t.year}</div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {t.items.map((it, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-sm font-semibold text-ink-900">{it.title}</div>
                      <Badge tone={it.status}>{it.status}</Badge>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{it.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Constituency Projects Overview" subtitle="High-level overview. Full project detail lives in the Projects page." className="bg-slate-50">
        <div className="grid gap-4 md:grid-cols-3">
          {legislative.projectsOverview.map((p) => (
            <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-ink-900">{p.title}</div>
                <Badge tone={p.status}>{p.status}</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{p.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Inspection & Oversight Images" subtitle="A visual record supporting oversight and transparency.">
        <GalleryGrid items={profile.gallery.slice(4)} columns={3} />
      </Section>
    </AnimatedPage>
  )
}
