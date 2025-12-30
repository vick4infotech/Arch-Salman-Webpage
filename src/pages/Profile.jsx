import React from 'react'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import Button from '../components/Button'
import GalleryGrid from '../components/GalleryGrid'
import Accordion from '../components/Accordion'
import ResponsiveImage from '../components/ResponsiveImage'
import Container from '../components/Container'

import { profile } from '../data/profile'
import { faqs } from '../data/faqs'

export default function Profile() {
  return (
    <AnimatedPage>
      <div className="bg-slate-50">
        <Container className="py-10 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-900">Profile</h1>
              <p className="mt-3 text-base sm:text-lg text-slate-700">{profile.title}</p>
              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-700">{profile.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button as="link" to="/projects" variant="primary">View Projects</Button>
                <Button as="link" to="/contact" variant="secondary">Contact</Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ResponsiveImage
                src={profile.gallery?.[0]?.src}
                alt={profile.gallery?.[0]?.alt}
                caption={profile.gallery?.[0]?.caption}
                aspect="aspect-[4/5]"
              />
            </div>
          </div>
        </Container>
      </div>

      <Section title="Biography" subtitle="Structured blocks for readability and easy updates.">
        <div className="grid gap-4 lg:grid-cols-3">
          {profile.bio.map((b) => (
            <div key={b.heading} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-sm font-semibold text-ink-900">{b.heading}</div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Image Gallery" subtitle="High-quality images with captions. Tap any image to view full size." className="bg-slate-50">
        <GalleryGrid items={profile.gallery} columns={4} />
      </Section>

      <Section title="Achievements & Recognitions" subtitle="Maintain credibility by listing only verified entries.">
        <div className="grid gap-4 md:grid-cols-2">
          {profile.recognitions.map((r) => (
            <div key={r.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-sm font-semibold text-ink-900">{r.title}</div>
              <p className="mt-2 text-sm text-slate-700">{r.note}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {r.items.map((it, idx) => (
                  <li key={idx} className="flex items-start justify-between gap-4 rounded-xl bg-slate-50 p-3">
                    <span className="font-medium text-ink-900">{it.label}</span>
                    <span className="text-slate-600">{it.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Downloads" subtitle="Provide official PDFs for public reference (CV, project briefs, documents)." className="bg-slate-50">
        <div className="grid gap-4 md:grid-cols-2">
          {profile.downloads.map((d) => (
            <div key={d.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-sm font-semibold text-ink-900">{d.label}</div>
              <p className="mt-2 text-sm text-slate-700">{d.note}</p>
              <div className="mt-4">
                {d.href === "#" ? (
                  <Button variant="secondary" disabled title="Add a file then update the link in src/data/profile.js">
                    Link not set
                  </Button>
                ) : (
                  <Button as="a" href={d.href} variant="primary" target="_blank" rel="noreferrer">
                    Download
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="FAQ" subtitle="Accordion layout for quick scanning.">
        <Accordion items={faqs} />
      </Section>
    </AnimatedPage>
  )
}
