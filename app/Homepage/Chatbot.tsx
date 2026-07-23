'use client'
import React from 'react'

export default function Chatbot() {
  return (
    <div
      id="chatbot"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 50,
      }}
    >
      {/* Floating chat button */}
      <button
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--purple), #06b6d4)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(124,58,237,0.5)',
          animation: 'glowPulse 2.5s ease-in-out infinite',
          transition: 'transform 0.2s',
          color: '#fff',
          fontSize: '1.4rem',
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.1)')}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
        aria-label="Open chat"
        title="Chat with Simon's AI assistant"
      >
        💬
      </button>
    </div>
  )
}
