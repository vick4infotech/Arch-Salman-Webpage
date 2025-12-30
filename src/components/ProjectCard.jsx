import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Badge from './Badge'
import ResponsiveImage from './ResponsiveImage'

export default function ProjectCard({ project }) {
  const cover = project.images?.[0]
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="group rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
      <Link to={`/projects/${project.id}`} className="block">
        {cover && (
          <div className="p-3">
            <ResponsiveImage src={cover.src} alt={cover.alt} caption={cover.caption} aspect="aspect-[16/10]" />
          </div>
        )}
        <div className="px-4 pb-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-ink-900 group-hover:underline">{project.title}</h3>
            <Badge tone={project.status}>{project.status}</Badge>
          </div>
          <div className="mt-2 text-sm text-slate-600">{project.location}</div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 line-clamp-3">{project.description}</p>
          <div className="mt-4 text-xs text-slate-500">
            {new Date(project.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
