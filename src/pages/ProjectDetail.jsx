import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import Button from '../components/Button'
import Badge from '../components/Badge'
import GalleryGrid from '../components/GalleryGrid'
import ResponsiveImage from '../components/ResponsiveImage'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = useMemo(() => projects.find((p) => p.id === id), [id])
  const [tab, setTab] = useState('overview')

  if (!project) {
    return (
      <AnimatedPage>
        <Section title="Project not found" subtitle="Return to Projects and select an item.">
          <Button as="link" to="/projects" variant="primary">Back to Projects</Button>
        </Section>
      </AnimatedPage>
    )
  }

  const cover = project.images?.[0]

  return (
    <AnimatedPage>
      <div className="bg-slate-50">
        <Section dense>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Link className="hover:text-ink-900 underline" to="/projects">Projects</Link>
                <span>•</span>
                <span className="truncate">{project.title}</span>
              </div>

              <h1 className="mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-ink-900">{project.title}</h1>
              <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-700">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                <Badge tone={project.status}>{project.status}</Badge>
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs text-slate-700 ring-1 ring-inset ring-slate-200">{project.location}</span>
                <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs text-slate-700 ring-1 ring-inset ring-slate-200">
                  {new Date(project.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button as="link" to="/contact" variant="primary">Request Update / Submit Evidence</Button>
                <Button as="link" to="/projects" variant="secondary">Back</Button>
              </div>
            </div>

            <div className="w-full lg:w-[420px]">
              {cover && <ResponsiveImage src={cover.src} alt={cover.alt} caption={cover.caption} aspect="aspect-[16/12]" />}
            </div>
          </div>
        </Section>
      </div>

      <Section title="Project Details" subtitle="Designed for transparency: status, dates, locations, and photographic evidence.">
        <div className="flex flex-wrap gap-2">
          <TabButton active={tab === 'overview'} onClick={() => setTab('overview')}>Overview</TabButton>
          <TabButton active={tab === 'gallery'} onClick={() => setTab('gallery')}>Gallery</TabButton>
        </div>

        {tab === 'overview' && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Detail label="Category" value={project.category} />
            <Detail label="Status" value={project.status} />
            <Detail label="Date" value={new Date(project.date).toLocaleDateString()} />
          </div>
        )}

        {tab === 'gallery' && (
          <div className="mt-6">
            <GalleryGrid items={project.images} columns={3} />
          </div>
        )}
      </Section>
    </AnimatedPage>
  )
}

function Detail({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-2 text-sm font-semibold text-ink-900">{value}</div>
    </div>
  )
}

function TabButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        'rounded-full px-4 py-2 text-sm ring-1 ring-inset transition',
        active ? 'bg-ink-900 text-white ring-ink-900' : 'bg-white text-slate-700 ring-slate-200 hover:bg-slate-50',
      ].join(' ')}
    >
      {children}
    </button>
  )
}
