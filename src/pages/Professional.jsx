import React from 'react'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import ResponsiveImage from '../components/ResponsiveImage'

import { professional } from '../data/professional'
import { profile } from '../data/profile'

export default function Professional() {
  return (
    <AnimatedPage>
      <Section title="Professional Achievements" subtitle={professional.intro} className="bg-slate-50">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-lg font-semibold text-ink-900">Professional depth</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                The page structure is designed for credibility: concise entries, documented roles, and image-supported work samples.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm font-semibold text-ink-900">Architectural portfolio</div>
                  <div className="mt-1 text-sm text-slate-700">Cards, images, scope, role</div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm font-semibold text-ink-900">Credentials</div>
                  <div className="mt-1 text-sm text-slate-700">Issuing bodies, years</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <ResponsiveImage src={profile.gallery?.[2]?.src} alt={profile.gallery?.[2]?.alt} caption="Professional profile image" aspect="aspect-[4/5]" />
          </div>
        </div>
      </Section>

      {professional.sections.map((s) => (
        <Section key={s.heading} title={s.heading} subtitle="Update these entries with verified details and images.">
          <div className="grid gap-4 md:grid-cols-2">
            {s.items.map((it) => (
              <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="text-sm font-semibold text-ink-900">{it.title}</div>
                <div className="mt-2 text-xs text-slate-500">{it.meta}</div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{it.description}</p>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </AnimatedPage>
  )
}
