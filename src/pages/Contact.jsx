import React from 'react'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import Button from '../components/Button'

export default function Contact() {
  return (
    <AnimatedPage>
      <Section
        title="Contact"
        subtitle="Use this page for official inquiries, corrections, and submission of verifiable documents to update the public record."
        className="bg-slate-50"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-lg font-semibold text-ink-900">Send a message</h2>
              <p className="mt-2 text-sm text-slate-700">
                No backend is included. This is a static site — connect your preferred form provider (Netlify Forms, Formspree, etc.) or replace the mailto link.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Field label="Full name" placeholder="Your name" />
                <Field label="Email" placeholder="you@example.com" type="email" />
                <div className="sm:col-span-2">
                  <Field label="Subject" placeholder="Inquiry / Correction / Document submission" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600">Message</label>
                  <textarea
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-soft outline-none focus:border-gold-400"
                    rows={6}
                    placeholder="Write your message. If submitting a correction, include dates, locations, and evidence."
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  as="a"
                  href="mailto:info@example.com?subject=Website%20Inquiry%20—%20Salman%20Idris"
                  variant="primary"
                >
                  Email (placeholder)
                </Button>
                <Button as="a" href="https://formspree.io/" target="_blank" rel="noreferrer" variant="secondary">
                  Add form provider
                </Button>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Replace <code className="rounded bg-slate-100 px-1">info@example.com</code> with the official address.
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-sm font-semibold text-ink-900">What to include for updates</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="rounded-xl bg-slate-50 p-3">Exact project name + location (community / ward / LGA)</li>
                <li className="rounded-xl bg-slate-50 p-3">Date range and current status</li>
                <li className="rounded-xl bg-slate-50 p-3">Photos, inspection notes, or official documents</li>
                <li className="rounded-xl bg-slate-50 p-3">A contact for verification</li>
              </ul>
              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                This site is structured to prioritize accuracy and public trust.
              </div>
            </div>
          </div>
        </div>
      </Section>
    </AnimatedPage>
  )
}

function Field({ label, placeholder, type = 'text' }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-soft outline-none focus:border-gold-400"
      />
    </div>
  )
}
