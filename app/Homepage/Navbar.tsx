'use client'
import React, { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About',     href: '#about' },
  { label: 'Skills',    href: '#skills' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact',   href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 2rem',
      backdropFilter: scrolled ? 'blur(18px)' : 'none',
      background: scrolled ? 'rgba(8,8,8,0.88)' : 'transparent',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      {/* Brand */}
      <a href="#hero" style={{ textDecoration: 'none', flex: 1 }}>
        <span style={{
          fontWeight: 800,
          fontSize: '1.15rem',
          background: 'linear-gradient(135deg, var(--gold-light), var(--gold))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.02em',
        }}>
          My Journey
        </span>
      </a>

      {/* Desktop links */}
      <nav style={{ display: 'flex', gap: '2.2rem', alignItems: 'center' }}
           className="hide-mobile">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} style={{
            color: 'var(--muted)',
            textDecoration: 'none',
            fontSize: '0.88rem',
            fontWeight: 500,
            transition: 'color 0.2s',
            letterSpacing: '0.02em',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold-light)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn-primary" style={{ padding: '0.45rem 1.1rem', fontSize: '0.82rem' }}>
          Hire Me
        </a>
      </nav>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="show-mobile"
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}
        aria-label="Toggle menu"
      >
        {[0,1,2].map((i) => (
          <span key={i} style={{ display: 'block', width: '22px', height: '2px', background: 'var(--gold)', borderRadius: '2px' }} />
        ))}
      </button>

      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: 'var(--nav-height)',
          left: 0, right: 0,
          background: 'rgba(8,8,8,0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          padding: '1.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          animation: 'fadeIn 0.2s ease',
        }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
               style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '1rem', fontWeight: 500 }}>
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
