import React from 'react'
import NavBar from './NavBar'
import Footer from './Footer'
import BirthdayBanner from './BirthdayBanner'

export default function Layout({ children }) {
  return (
    <div id="top" className="min-h-screen bg-white">
      <NavBar />
      <BirthdayBanner />
      {children}
      <Footer />
    </div>
  )
}
