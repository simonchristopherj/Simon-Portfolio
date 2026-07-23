'use client'
import React from 'react'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--bg-2)', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Aurora Glow */}
      <div className="orb" style={{ width: '400px', height: '400px', background: 'var(--purple)', top: '-80px', right: '-60px', opacity: 0.12 }} />
      <div className="orb" style={{ width: '300px', height: '300px', background: 'var(--cyan)', bottom: '-80px', left: '-50px', opacity: 0.08 }} />

      <div className="section-wrapper">
        <h2 className="section-title animate-fadeUp">About Me</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Bio text */}
          <div className="animate-fadeUp delay-100">
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.2rem' }}>
              I&apos;m a motivated Computer Science undergraduate at{' '}
              <span style={{ color: 'var(--cyan)', fontWeight: 600 }}>Madras Christian College (2024–2027)</span>
              , with a strong foundation in Full Stack Web Development and AI fundamentals.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.2rem' }}>
              During my internship as a{' '}
              <span style={{ color: 'var(--purple)', fontWeight: 600 }}>Web Design Intern at Studio51</span>
              , I built responsive, modern UI layouts and honed professional web development practices.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem' }}>
              I love solving real-world problems through code and exploring my interests in{' '}
              <span style={{ color: 'var(--white)', fontWeight: 500 }}>art, travel, and continuous learning</span>.
            </p>

            <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn-primary">
                Let&apos;s Connect
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </a>
              <a href="#" className="btn-outline" style={{ fontSize: '0.88rem' }}>
                Download CV
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="animate-fadeUp delay-200" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              position: 'relative',
              width: '280px',
              height: '320px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {/* Dynamic Ambient Blur Aura under profile card */}
              <div style={{
                position: 'absolute',
                inset: '-20px',
                background: 'linear-gradient(135deg, var(--cyan), var(--purple), var(--rose))',
                filter: 'blur(35px)',
                opacity: 0.3,
                borderRadius: '30px',
                animation: 'glowPulse 4s ease-in-out infinite',
              }} />

              {/* Rotating Neon Border Ring Container */}
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: '24px',
                overflow: 'hidden',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(10px)',
              }}>
                {/* The rotating gradient layer */}
                <div style={{
                  position: 'absolute',
                  top: '-50%', left: '-50%',
                  width: '200%', height: '200%',
                  background: 'conic-gradient(from 0deg, transparent, var(--cyan), var(--purple), var(--rose), transparent 60%)',
                  animation: 'spin-gradient 6s linear infinite',
                }} />

                {/* Inner Content Mask */}
                <div style={{
                  position: 'absolute',
                  inset: '3px',
                  borderRadius: '21px',
                  background: 'var(--bg-2)',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {/* Replace /profile.jpg with your actual photo file placed in the /public folder */}
                  <Image
                    src="/profile.jpg"
                    alt="Simon Christopher J"
                    fill
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      // Fallback if photo not found
                      const el = e.currentTarget as HTMLImageElement
                      el.style.display = 'none'
                    }}
                  />
                  {/* Fallback placeholder shown until photo is added */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    color: 'var(--muted)',
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    padding: '1rem',
                    background: 'rgba(8, 8, 12, 0.95)',
                  }}>
                    <span style={{ fontSize: '3.5rem', filter: 'drop-shadow(0 0 10px rgba(167, 139, 250, 0.4))' }}>🧑‍💻</span>
                    <span style={{ fontWeight: 600, color: 'var(--white)', fontSize: '1.05rem' }}>Simon Christopher J</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--cyan)', fontWeight: 500 }}>Full Stack Web Developer</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '0.5rem', lineHeight: 1.5 }}>
                      Place profile image at<br />
                      <code style={{ color: 'var(--rose)', fontSize: '0.7rem', background: 'rgba(0,0,0,0.4)', padding: '2px 6px', borderRadius: '4px' }}>/public/profile.jpg</code>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
