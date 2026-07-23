'use client'
import React from 'react'

const projects = [
  {
    title: "Simon's Cafe Website",
    description:
      'Designed and developed a premium café website with responsive navigation, menu sections, offers, and a contact page. Focused on UI/UX principles and clean, modern design.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: '#', 
    emoji: '☕',
    accent: 'var(--cyan)',
    glow: 'rgba(34, 211, 238, 0.15)',
  },
  {
    title: 'Church Website',
    description:
      'Built a fully responsive church website featuring event information, ministry pages, announcements, gallery, and contact forms — with an accessible, user-friendly interface.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: '#',
    emoji: '⛪',
    accent: 'var(--purple)',
    glow: 'rgba(167, 139, 250, 0.15)',
  },
  {
    title: 'Portfolio Chatbot',
    description:
      'Developed an AI-driven chatbot for a personal portfolio. It handles queries about skills, projects, and experience using a custom system prompt and a friendly, conversational interface.',
    tech: ['Next.js', 'React', 'TypeScript', 'AI API'],
    link: '#',
    emoji: '💬',
    accent: 'var(--rose)',
    glow: 'rgba(244, 63, 94, 0.15)',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ background: 'var(--bg-2)', position: 'relative', overflow: 'hidden' }}>
      {/* Dynamic Ambient Auroras */}
      <div className="orb" style={{
        width: '300px', height: '300px',
        background: 'var(--rose)',
        bottom: '-80px', left: '-60px',
        opacity: 0.06,
      }} />
      <div className="orb" style={{
        width: '300px', height: '300px',
        background: 'var(--cyan)',
        top: '-40px', right: '-40px',
        opacity: 0.05,
      }} />

      <div className="section-wrapper">
        <h2 className="section-title animate-fadeUp">Projects</h2>
        <p className="animate-fadeUp delay-100" style={{
          textAlign: 'center',
          color: 'var(--muted)',
          marginTop: '-2.5rem',
          marginBottom: '3.5rem',
          fontSize: '0.96rem',
        }}>
          Real-world projects built with a focus on clean design and user experience.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.8rem',
        }}>
          {projects.map((project, i) => (
            <a
              key={project.title}
              href={project.link}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div
                className="glass-card animate-fadeUp"
                style={{
                  padding: '2rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  animationDelay: `${i * 0.15}s`,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = project.accent
                  e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.6), 0 0 25px ${project.glow}`
                  e.currentTarget.style.transform = 'translateY(-8px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* Accent line */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '3px',
                  background: `linear-gradient(90deg, ${project.accent}, transparent)`,
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{
                    fontSize: '1.6rem',
                    width: '46px', height: '46px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255, 255, 255, 0.02)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}>
                    {project.emoji}
                  </span>
                  <h3 style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--white)' }}>
                    {project.title}
                  </h3>
                </div>

                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.7, flex: 1 }}>
                  {project.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: project.accent,
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: project.accent,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginTop: '0.5rem',
                }}>
                  View Project 
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '2px' }}>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
