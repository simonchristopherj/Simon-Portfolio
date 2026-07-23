'use client'
import React from 'react'

export default function Home() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 1.5rem',
      paddingTop: 'var(--nav-height)',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--bg)',
    }}>
      {/* Cinematic Ambient Auroras (Orbs) */}
      <div className="orb" style={{ width: '500px', height: '500px', background: 'var(--cyan)', top: '-150px', left: '-180px', opacity: 0.14, animationDelay: '0s' }} />
      <div className="orb" style={{ width: '400px', height: '400px', background: 'var(--purple)', bottom: '-100px', right: '-120px', opacity: 0.12, animationDelay: '4s' }} />
      <div className="orb" style={{ width: '300px', height: '300px', background: 'var(--rose)', top: '35%', left: '60%', opacity: 0.08, animationDelay: '8s' }} />

      {/* Modern Radial Dot Grid Pattern */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
        maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 80%)',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '820px' }}>
        {/* Cinematic Badge */}
        <div className="animate-fadeUp" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 18px',
          borderRadius: '9999px',
          border: '1px solid rgba(167, 139, 250, 0.25)',
          background: 'rgba(167, 139, 250, 0.05)',
          fontSize: '0.82rem',
          color: 'var(--cyan)',
          marginBottom: '2rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          backdropFilter: 'blur(10px)',
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--cyan)',
            display: 'inline-block',
            boxShadow: '0 0 10px var(--cyan)',
            animation: 'glowPulse 2s ease-in-out infinite'
          }} />
          Available for opportunities
        </div>

        {/* Greeting */}
        <p className="animate-fadeUp delay-100" style={{
          fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
          color: 'var(--muted)',
          fontWeight: 500,
          marginBottom: '0.5rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}>
          Hi, I&apos;m
        </p>

        {/* Name — large & dynamic text gradient */}
        <h1 className="animate-fadeUp delay-200" style={{
          fontSize: 'clamp(3rem, 8.5vw, 6rem)',
          fontWeight: 900,
          lineHeight: 1.02,
          letterSpacing: '-0.04em',
          marginBottom: '1.2rem',
        }}>
          <span className="gradient-text">Simon Christopher J</span>
        </h1>

        {/* Role */}
        <p className="animate-fadeUp delay-300" style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
          color: 'var(--muted)',
          marginBottom: '3rem',
          fontWeight: 400,
          letterSpacing: '0.01em',
        }}>
          Full Stack Web Developer &amp; AI Enthusiast
        </p>

        {/* Action Buttons */}
        <div className="animate-fadeUp delay-400" style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn-primary">
            Get in Touch
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </a>
          <a href="#projects" className="btn-outline">
            View My Work
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>

        {/* Social Links */}
        <div className="animate-fadeUp delay-500" style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', marginTop: '3.5rem' }}>
          {[
            { label: 'GitHub', href: 'https://github.com/sincerity' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/sincerity' },
            { label: 'Email', href: 'mailto:chrixto@gmail.com' },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
               style={{ color: 'var(--muted)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600, letterSpacing: '0.06em', transition: 'color 0.3s ease' }}
               onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--cyan)')}
               onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}>
              {s.label}
            </a>
          ))}
        </div>

        {/* Scroll Cue Indicator */}
        <div className="animate-float" style={{ marginTop: '4.5rem', color: 'var(--cyan)', opacity: 0.6 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="7 13 12 18 17 13"></polyline>
            <polyline points="7 6 12 11 17 6"></polyline>
          </svg>
        </div>
      </div>
    </section>
  )
}
