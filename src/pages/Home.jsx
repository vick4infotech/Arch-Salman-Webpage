import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import AnimatedPage from '../components/AnimatedPage'
import Container from '../components/Container'
import Section from '../components/Section'
import Button from '../components/Button'
import StatCard from '../components/StatCard'
import ProjectCard from '../components/ProjectCard'
import Accordion from '../components/Accordion'
import ResponsiveImage from '../components/ResponsiveImage'

import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { faqs } from '../data/faqs'

export default function Home() {
  const featured = useMemo(() => projects.filter(p => p.featured).slice(0, 4), [])

  return (
    <AnimatedPage>
      {/* Hero */}
      <div className="relative overflow-hidden bg-ink-900">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://d1jcea4y7xhp7l.cloudfront.net/wp-content/uploads/2024/02/Screenshot_20240211-152351.jpg"
            alt="Hon. Architect Salman Idris hero portrait"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 via-ink-900/70 to-ink-900" />
        <Container className="relative py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="text-3xl sm:text-5xl font-semibold tracking-tight text-white"
              >
                {profile.fullName}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut', delay: 0.05 }}
                className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200"
              >
                {profile.title}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
                className="mt-4 max-w-2xl text-sm sm:text-base text-slate-200/90"
              >
                {profile.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Button as="link" to="/profile" variant="primary">View Profile</Button>
                <Button as="link" to="/projects" variant="secondary">View Projects</Button>
              </motion.div>

              <div className="mt-10 grid grid-cols-2 gap-3 text-xs text-slate-300 sm:grid-cols-4">
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="font-semibold text-white">Trust-first</div>
                  <div className="mt-1 text-slate-200/90">Dates, status tags</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="font-semibold text-white">Image-rich</div>
                  <div className="mt-1 text-slate-200/90">Galleries & captions</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="font-semibold text-white">Mobile-first</div>
                  <div className="mt-1 text-slate-200/90">Clean navigation</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="font-semibold text-white">Easy updates</div>
                  <div className="mt-1 text-slate-200/90">Single data files</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                <ResponsiveImage
                  src="https://kogireports.com/wp-content/uploads/2024/07/salman-Idris-3-646x400.jpg"
                  alt="Hon. Architect Salman Idris portrait"
                  caption="Public-facing portrait (captioned)"
                  aspect="aspect-[4/5]"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Impact Highlights */}
      <Section
        title="Impact Highlights"
        subtitle="A concise dashboard for quick context. Replace values with verified counts as your records are finalized."
        className="bg-slate-50"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Constituency Projects" value="—" note="Insert verified count" />
          <StatCard label="Motions Raised" value="—" note="Insert verified count" />
          <StatCard label="Empowerment Programs" value="—" note="Insert verified count" />
          <StatCard label="Communities Impacted" value="—" note="Insert verified count" />
        </div>
      </Section>

      {/* Project Highlights */}
      <Section title="Project Highlights" subtitle="Featured projects pulled dynamically from the Projects data file.">
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        <div className="mt-8 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-ink-900">Explore all projects</div>
            <div className="mt-1 text-sm text-slate-600">Filter by category, search by location, and open full project details.</div>
          </div>
          <Button as="link" to="/projects" variant="accent">Browse Projects</Button>
        </div>
      </Section>

      {/* Profile Preview */}
      <Section
        title="Profile Preview"
        subtitle="A readable biography, photo gallery, recognitions, FAQs, and downloads — designed to humanize and establish authority."
        className="bg-slate-50"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <ResponsiveImage
              src="https://kogireports.com/wp-content/uploads/2025/05/Idris-Salman-2.jpg"
              alt="Hon. Architect Salman Idris"
              caption="Portrait (for profile preview)"
              aspect="aspect-[4/5]"
            />
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-ink-900">Biography</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                {profile.bio[0].body}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button as="link" to="/profile" variant="primary">Read Full Profile</Button>
                <Button as="link" to="/contact" variant="secondary">Contact</Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Highlights */}
      <Section title="FAQ Highlights" subtitle="Quick answers. Full FAQ lives on the Profile page.">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Accordion items={faqs.slice(0, 4)} />
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-ink-900">Need more detail?</h3>
              <p className="mt-2 text-sm text-slate-700">
                See the full Profile page for gallery, recognitions, downloads, and the complete FAQ.
              </p>
              <div className="mt-5">
                <Button as="link" to="/profile" variant="accent">Go to Profile</Button>
              </div>
              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Tip: Keep answers factual and link to sources where possible.
              </div>
            </div>
          </div>
        </div>
      </Section>
    </AnimatedPage>
  )
}
