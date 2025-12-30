import React from 'react'
import AnimatedPage from '../components/AnimatedPage'
import Section from '../components/Section'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <AnimatedPage>
      <Section title="Page not found" subtitle="The page you requested doesn’t exist.">
        <Button as="link" to="/" variant="primary">Go Home</Button>
      </Section>
    </AnimatedPage>
  )
}
