import React, { Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Layout from './components/Layout'

const Home = React.lazy(() => import('./pages/Home'))
const Profile = React.lazy(() => import('./pages/Profile'))
const Legislative = React.lazy(() => import('./pages/Legislative'))
const Professional = React.lazy(() => import('./pages/Professional'))
const Projects = React.lazy(() => import('./pages/Projects'))
const ProjectDetail = React.lazy(() => import('./pages/ProjectDetail'))
const Contact = React.lazy(() => import('./pages/Contact'))
const NotFound = React.lazy(() => import('./pages/NotFound'))

function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="text-sm font-medium text-ink-900">Loading…</div>
        <div className="mt-2 text-sm text-slate-600">Fetching page components.</div>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/legislative-achievements" element={<Legislative />} />
            <Route path="/professional-achievements" element={<Professional />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <SpeedInsights />
    </Layout>
  )
}
