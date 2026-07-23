'use client'
import React from 'react'

const timeline = [
  {
    type: 'education',
    icon: '🎓',
    title: 'BSc Computer Science',
    org: 'Madras Christian College',
    period: '2024 – 2027',
    desc: 'Pursuing a full-time undergraduate degree with a focus on programming, web development, and AI fundamentals.',
    accent: 'var(--cyan)',
  },
  {
    type: 'work',
    icon: '💼',
    title: 'Web Design Intern',
    org: 'Studio51',
    period: 'May 2026 – June 2026',
    desc: 'Assisted in designing responsive websites using HTML, CSS, and JavaScript. Created modern UI layouts and improved website responsiveness across multiple devices.',
    accent: 'var(--purple)',
  },
  {
    type: 'education',
    icon: '📚',
    title: 'HSC',
    org: 'David Mat. Hr. Sec. School, Velachery',
    period: 'Completed',
    desc: 'Completed Higher Secondary Certificate from David Matriculation School, Chennai.',
    accent: 'var(--rose)',
  },
  {
    type: 'education',
    icon: '📝',
    title: 'SSLC',
    org: 'David Mat. Hr. Sec. School, Velachery',
    period: 'Completed',
    desc: 'Completed Secondary School Leaving Certificate from David Matriculation School, Chennai.',
    accent: 'var(--cyan)',
  },
]

export default function Qualification() {
  return (
    <section id="education" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Glow */}
      <div className="orb" style={{ width: '300px', height: '300px', background: 'var(--cyan)', top: '10%', left: '-80px', opacity: 0.05 }} />

      <div className="section-wrapper">
        <h2 className="section-title animate-fadeUp">Education &amp; Experience</h2>

        <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
          {/* Vertical line with gradient */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: '8px',
            bottom: '8px',
            width: '2px',
            background: 'linear-gradient(to bottom, var(--cyan), var(--purple), var(--rose), transparent)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {timeline.map((item, i) => (
              <div
                key={item.title}
                className="animate-fadeUp"
                style={{
                  display: 'flex',
                  gap: '1.5rem',
                  alignItems: 'flex-start',
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                <div style={{
                  flexShrink: 0,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: `2px solid ${item.accent}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.15rem',
                  zIndex: 1,
                  position: 'relative',
                  boxShadow: `0 0 15px rgba(255, 255, 255, 0.05)`,
                }}>
                  {item.icon}
                </div>

                <div
                  className="glass-card"
                  style={{ 
                    padding: '1.5rem 1.8rem', 
                    flex: 1,
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = item.accent
                    e.currentTarget.style.transform = 'translateY(-4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
                    <h3 style={{ fontWeight: 850, fontSize: '1.05rem', color: 'var(--white)' }}>{item.title}</h3>
                    <span style={{
                      fontSize: '0.75rem',
                      padding: '3px 12px',
                      borderRadius: '9999px',
                      color: item.accent,
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      fontWeight: 700,
                    }}>
                      {item.period}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.88rem', color: item.accent, fontWeight: 700, marginBottom: '0.6rem', letterSpacing: '0.01em' }}>
                    {item.org}
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
