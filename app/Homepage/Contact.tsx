'use client'
import React, { useState } from 'react'

const contactLinks = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    ),
    label: 'Email',
    value: 'chrixto@gmail.com',
    href: 'mailto:chrixto@gmail.com',
    color: 'var(--cyan)',
    glow: 'rgba(34, 211, 238, 0.2)',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/sincerity',
    href: 'https://github.com/sincerity',
    color: 'var(--purple)',
    glow: 'rgba(167, 139, 250, 0.2)',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/sincerity',
    href: 'https://linkedin.com/in/sincerity',
    color: 'var(--rose)',
    glow: 'rgba(244, 63, 94, 0.2)',
  },
]

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) return
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      setName('')
      setEmail('')
      setMessage('')
    }, 1200)
  }

  return (
    <section id="contact" style={{ background: 'var(--bg-2)', position: 'relative', overflow: 'hidden' }}>
      {/* Background Glows */}
      <div className="orb" style={{ width: '400px', height: '400px', background: 'var(--rose)', bottom: '-100px', right: '-80px', opacity: 0.08 }} />
      <div className="orb" style={{ width: '300px', height: '300px', background: 'var(--cyan)', top: '-50px', left: '-50px', opacity: 0.06 }} />

      <div className="section-wrapper">
        <h2 className="section-title animate-fadeUp">Get in Touch</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'stretch',
        }}>
          {/* Left Column: Visual and Social Cards */}
          <div className="animate-fadeUp delay-100" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1.2rem', letterSpacing: '-0.02em' }}>
              Let&apos;s build something <span className="gradient-text">cinematic</span> together.
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              I&apos;m open to collaborations, internships, and full-time opportunities. 
              Feel free to reach out directly through my social channels or by sending a message!
            </p>

            {/* Social Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactLinks.map((c, idx) => {
                const isHovered = hoveredCard === idx
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                    onMouseEnter={() => setHoveredCard(idx)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div
                      className="glass-card"
                      style={{
                        padding: '1.2rem 1.6rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.2rem',
                        borderColor: isHovered ? c.color : 'var(--border)',
                        boxShadow: isHovered ? `0 10px 25px rgba(0,0,0,0.5), 0 0 15px ${c.glow}` : 'none',
                        transform: isHovered ? 'translateX(8px) scale(1.01)' : 'translateX(0)',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <span style={{
                        color: isHovered ? c.color : 'var(--white)',
                        transition: 'color 0.3s ease',
                      }}>
                        {c.icon}
                      </span>
                      <div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {c.label}
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: isHovered ? c.color : 'var(--white)', transition: 'color 0.3s ease', marginTop: '2px' }}>
                          {c.value}
                        </div>
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="animate-fadeUp delay-200" style={{ display: 'flex' }}>
            <div
              className="glass-card"
              style={{
                padding: '2.5rem',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.01)',
              }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0', animation: 'fadeIn 0.5s ease both' }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(52, 211, 153, 0.1)',
                    border: '2px solid var(--emerald)',
                    color: 'var(--emerald)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    fontSize: '1.8rem',
                    boxShadow: '0 0 20px rgba(52, 211, 153, 0.25)',
                  }}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>Message Received!</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                    Thank you for reaching out. I will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline"
                    style={{ fontSize: '0.85rem', padding: '0.6rem 1.5rem' }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--purple)' }} />
                    Send a Message
                  </h3>

                  {/* Name Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1.1rem',
                        background: 'rgba(255, 255, 255, 0.015)',
                        border: focusedField === 'name' ? '1.5px solid var(--cyan)' : '1.5px solid var(--border)',
                        borderRadius: '12px',
                        color: 'var(--white)',
                        fontSize: '0.9rem',
                        outline: 'none',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: focusedField === 'name' ? '0 0 15px rgba(34, 211, 238, 0.15)' : 'none',
                      }}
                    />
                  </div>

                  {/* Email Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Email</label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1.1rem',
                        background: 'rgba(255, 255, 255, 0.015)',
                        border: focusedField === 'email' ? '1.5px solid var(--purple)' : '1.5px solid var(--border)',
                        borderRadius: '12px',
                        color: 'var(--white)',
                        fontSize: '0.9rem',
                        outline: 'none',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: focusedField === 'email' ? '0 0 15px rgba(167, 139, 250, 0.15)' : 'none',
                      }}
                    />
                  </div>

                  {/* Message Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about your project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1.1rem',
                        background: 'rgba(255, 255, 255, 0.015)',
                        border: focusedField === 'message' ? '1.5px solid var(--rose)' : '1.5px solid var(--border)',
                        borderRadius: '12px',
                        color: 'var(--white)',
                        fontSize: '0.9rem',
                        outline: 'none',
                        resize: 'none',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: focusedField === 'message' ? '0 0 15px rgba(244, 63, 94, 0.15)' : 'none',
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary"
                    style={{
                      marginTop: '0.5rem',
                      justifyContent: 'center',
                      fontSize: '0.95rem',
                      padding: '0.85rem',
                      background: 'linear-gradient(135deg, var(--cyan), var(--purple))',
                      cursor: submitting ? 'not-allowed' : 'pointer',
                      opacity: submitting ? 0.8 : 1,
                    }}
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                    {!submitting && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
