import React from 'react'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Skill from './skill'
import Projects from './Projects'
import Qualification from './Qualification'
import Contact from './Contact'
import Footer from './Footer'

export default function page() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skill />
        <Projects />
        <Qualification />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
