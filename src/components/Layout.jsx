import React from 'react'
import NavBar from './NavBar'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div id="top" className="min-h-screen bg-white">
      <NavBar />
      {children}
      <Footer />
    </div>
  )
}
