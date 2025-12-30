import React from 'react'
import Container from './Container'
import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <div className="text-sm font-semibold text-ink-900">Hon. Architect Salman Idris</div>
            <p className="mt-2 text-sm text-slate-600">
              A clean, update-friendly public record designed for clarity, trust, and longevity.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <Link className="text-slate-600 hover:text-ink-900" to="/profile">Profile</Link>
            <Link className="text-slate-600 hover:text-ink-900" to="/projects">Projects</Link>
            <Link className="text-slate-600 hover:text-ink-900" to="/legislative-achievements">Legislative</Link>
            <Link className="text-slate-600 hover:text-ink-900" to="/professional-achievements">Professional</Link>
            <Link className="text-slate-600 hover:text-ink-900" to="/contact">Contact</Link>
            <a className="text-slate-600 hover:text-ink-900" href="#top">Back to top</a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {year} Salman Idris — All rights reserved.</div>
          <div>Built with React • Tailwind • Framer Motion</div>
        </div>
      </Container>
    </footer>
  )
}
