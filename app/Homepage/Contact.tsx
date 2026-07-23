'use client'
import React, { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) return

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_URL
    if (!endpoint) {
      console.error('NEXT_PUBLIC_FORMSPREE_URL is not defined in the environment.')
      setErrorMessage('Form submission failed: Formspree endpoint is not configured.')
      setStatus('error')
      return
    }

    setStatus('sending')
    setErrorMessage(null)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      })

      if (response.ok) {
        setStatus('success')
        setName('')
        setEmail('')
        setMessage('')
      } else {
        const data = await response.json()
        setErrorMessage(data.errors?.[0]?.message || data.error || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch (err: any) {
      setErrorMessage('Network error: Could not reach the form submission endpoint.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{ background: 'var(--bg-2)', position: 'relative', overflow: 'hidden' }}>
      {/* Background Glows */}
      <div className="orb" style={{ width: '400px', height: '400px', background: 'var(--rose)', bottom: '-100px', right: '-80px', opacity: 0.08 }} />
      <div className="orb" style={{ width: '300px', height: '300px', background: 'var(--cyan)', top: '-50px', left: '-50px', opacity: 0.06 }} />

      <div className="section-wrapper" style={{ maxWidth: '650px', margin: '0 auto' }}>
        <h2 className="section-title animate-fadeUp">Get in Touch</h2>

        <p className="animate-fadeUp delay-100" style={{
          textAlign: 'center',
          color: 'var(--muted)',
          marginTop: '-2.5rem',
          marginBottom: '3rem',
          fontSize: '0.96rem',
          lineHeight: 1.8
        }}>
          I&apos;m open to collaborations, internships, and opportunities.
          Fill out the form below to drop me a message, or use the quick links.
        </p>

        {/* Form Container */}
        <div className="glass-card animate-fadeUp delay-200" style={{
          padding: '2.5rem',
          background: 'rgba(255, 255, 255, 0.01)',
        }}>
          {status === 'success' ? (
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
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>Message Sent!</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                Thanks! I&apos;ll get back to you soon.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="btn-outline"
                style={{ fontSize: '0.85rem', padding: '0.6rem 1.5rem' }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

              {status === 'error' && (
                <div style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  background: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.3)',
                  color: 'var(--rose)',
                  fontSize: '0.88rem',
                  lineHeight: 1.5,
                  animation: 'fadeIn 0.3s ease both'
                }}>
                  <strong>Submission Failed:</strong> {errorMessage || 'An unexpected error occurred.'}
                </div>
              )}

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
                disabled={status === 'sending'}
                className="btn-primary"
                style={{
                  marginTop: '0.5rem',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                  padding: '0.85rem',
                  background: 'linear-gradient(135deg, var(--cyan), var(--purple))',
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                  opacity: status === 'sending' ? 0.8 : 1,
                }}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                {status !== 'sending' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Fallback Section */}
        <div className="animate-fadeUp delay-300" style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginBottom: '1.2rem', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 600 }}>
            Or contact directly via
          </p>
          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:chrixto@gmail.com" className="btn-outline" style={{ padding: '0.75rem 1.75rem', fontSize: '0.88rem' }}>
              Email Me
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </a>
            <a href="https://github.com/sincerity" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '0.75rem 1.75rem', fontSize: '0.88rem' }}>
              GitHub
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
