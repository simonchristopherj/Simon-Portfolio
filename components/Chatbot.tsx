'use client'
import React, { useState, useEffect, useRef } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Simon's AI assistant. Ask me anything about his skills, projects, or background!",
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isLoading, isOpen])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = { role: 'user', content: inputValue.trim() }
    const updatedMessages = [...messages, userMessage]

    setMessages(updatedMessages)
    setInputValue('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ messages: updatedMessages }),
      })

      if (response.ok) {
        const data = await response.json()
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }])
      } else {
        const errorData = await response.json()
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: `Error: ${errorData.error || 'Failed to get response.'}` },
        ])
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Network error. Please make sure GROQ_API_KEY is configured in your env file.' },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000, fontFamily: 'Inter, sans-serif' }}>

      {/* Chat Window Panel */}
      {isOpen && (
        <div
          className="glass-card"
          style={{
            position: 'absolute',
            bottom: '4.8rem',
            right: 0,
            width: '360px',
            height: '480px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            background: 'rgba(8, 8, 12, 0.95)',
            borderColor: 'rgba(167, 139, 250, 0.25)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(167, 139, 250, 0.15)',
            borderRadius: '24px',
            animation: 'fadeIn 0.3s ease both',
          }}
        >
          {/* Header */}
          <div style={{
            padding: '1.2rem 1.5rem',
            borderBottom: '1px solid var(--border)',
            background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.08), rgba(167, 139, 250, 0.08))',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--cyan)',
              boxShadow: '0 0 8px var(--cyan)',
            }} />
            <span style={{ fontWeight: 800, fontSize: '0.92rem', letterSpacing: '0.02em', color: 'var(--white)' }}>
              Simon&apos;s Assistant
            </span>
          </div>

          {/* Messages Logs Area */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            {messages.map((m, idx) => {
              const isAssistant = m.role === 'assistant'
              return (
                <div
                  key={idx}
                  style={{
                    alignSelf: isAssistant ? 'flex-start' : 'flex-end',
                    maxWidth: '82%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{
                    padding: '9px 14px',
                    borderRadius: isAssistant ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                    background: isAssistant ? 'rgba(255, 255, 255, 0.03)' : 'linear-gradient(135deg, var(--cyan), var(--purple))',
                    border: isAssistant ? '1px solid var(--border)' : 'none',
                    color: isAssistant ? 'var(--white)' : '#030303',
                    fontSize: '0.86rem',
                    lineHeight: 1.5,
                    fontWeight: isAssistant ? 400 : 650,
                    boxShadow: isAssistant ? 'none' : '0 4px 12px rgba(34, 211, 238, 0.2)',
                  }}>
                    {m.content}
                  </div>
                </div>
              )
            })}

            {/* Thinking Indicator */}
            {isLoading && (
              <div style={{ alignSelf: 'flex-start', maxWidth: '82%', display: 'flex', gap: '8px', padding: '6px 10px' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--muted)', fontWeight: 500, letterSpacing: '0.02em' }}>
                  Thinking…
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form Input Area */}
          <form onSubmit={handleSend} style={{
            padding: '1rem',
            borderTop: '1px solid var(--border)',
            background: 'rgba(0,0,0,0.2)',
            display: 'flex',
            gap: '8px',
          }}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me something..."
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '0.65rem 1rem',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.015)',
                border: '1.5px solid var(--border)',
                color: 'var(--white)',
                fontSize: '0.86rem',
                outline: 'none',
                transition: 'all 0.3s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--purple)'
                e.target.style.boxShadow = '0 0 10px rgba(167, 139, 250, 0.1)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border)'
                e.target.style.boxShadow = 'none'
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="btn-primary"
              style={{
                width: '38px',
                height: '38px',
                padding: 0,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: inputValue.trim() ? '0 0 12px rgba(34, 211, 238, 0.3)' : 'none',
                opacity: inputValue.trim() ? 1 : 0.5,
                cursor: inputValue.trim() ? 'pointer' : 'default',
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-primary animate-glow"
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, var(--cyan), var(--purple))',
          boxShadow: '0 4px 20px rgba(167, 139, 250, 0.4)',
          cursor: 'pointer',
          color: '#fff',
        }}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        title="Chat with Simon's AI assistant"
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </button>

    </div>
  )
}
