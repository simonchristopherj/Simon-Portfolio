'use client'
import React, { useState } from 'react'

const skillGroups = [
  {
    category: 'Languages',
    icon: '⌨️',
    items: ['Python', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    items: ['React', 'Responsive Design', 'UI/UX Principles'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    items: ['Node.js', 'MongoDB'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    items: ['Git', 'GitHub'],
  },
]

const categoryConfig: Record<string, {
  color: string;
  glow: string;
  bg: string;
  hoverBg: string;
  border: string;
}> = {
  'Languages': {
    color: 'var(--cyan)',
    glow: 'rgba(34, 211, 238, 0.25)',
    bg: 'rgba(34, 211, 238, 0.05)',
    hoverBg: 'rgba(34, 211, 238, 0.15)',
    border: 'rgba(34, 211, 238, 0.18)',
  },
  'Frontend': {
    color: 'var(--purple)',
    glow: 'rgba(167, 139, 250, 0.25)',
    bg: 'rgba(167, 139, 250, 0.05)',
    hoverBg: 'rgba(167, 139, 250, 0.15)',
    border: 'rgba(167, 139, 250, 0.18)',
  },
  'Backend': {
    color: 'var(--rose)',
    glow: 'rgba(244, 63, 94, 0.25)',
    bg: 'rgba(244, 63, 94, 0.05)',
    hoverBg: 'rgba(244, 63, 94, 0.15)',
    border: 'rgba(244, 63, 94, 0.18)',
  },
  'Tools & Platforms': {
    color: 'var(--emerald)',
    glow: 'rgba(52, 211, 153, 0.25)',
    bg: 'rgba(52, 211, 153, 0.05)',
    hoverBg: 'rgba(52, 211, 153, 0.15)',
    border: 'rgba(52, 211, 153, 0.18)',
  },
}

export default function Skill() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [hoveredChip, setHoveredChip] = useState<string | null>(null)

  return (
    <section id="skills" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Ambient Aura */}
      <div className="orb" style={{ width: '350px', height: '350px', background: 'var(--purple)', top: '15%', right: '-80px', opacity: 0.06 }} />
      <div className="orb" style={{ width: '300px', height: '300px', background: 'var(--rose)', bottom: '5%', left: '-50px', opacity: 0.05 }} />

      <div className="section-wrapper">
        <h2 className="section-title animate-fadeUp">Skills</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
          alignItems: 'start',
        }}>
          {skillGroups.map((group, gi) => {
            const config = categoryConfig[group.category] || categoryConfig['Languages']
            const isCardHovered = hoveredCard === gi

            return (
              <div
                key={group.category}
                className="glass-card animate-fadeUp"
                style={{
                  padding: '2rem',
                  animationDelay: `${gi * 0.1}s`,
                  borderColor: isCardHovered ? config.color : 'var(--border)',
                  boxShadow: isCardHovered 
                    ? `0 20px 40px rgba(0, 0, 0, 0.65), 0 0 30px ${config.glow}` 
                    : 'none',
                  transform: isCardHovered ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={() => setHoveredCard(gi)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '1.5rem' }}>
                  <span style={{
                    fontSize: '1.25rem',
                    width: '42px', height: '42px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: config.bg,
                    borderRadius: '12px',
                    border: `1.5px solid ${config.border}`,
                    boxShadow: isCardHovered ? `0 0 12px ${config.glow}` : 'none',
                    transition: 'all 0.3s ease',
                  }}>
                    {group.icon}
                  </span>
                  <h3 style={{
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    color: isCardHovered ? config.color : 'var(--white)',
                    transition: 'color 0.3s ease',
                  }}>
                    {group.category}
                  </h3>
                </div>

                {/* Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {group.items.map((skill) => {
                    const chipId = `${group.category}-${skill}`
                    const isChipHovered = hoveredChip === chipId

                    return (
                      <span
                        key={skill}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '9999px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: isChipHovered ? '#030303' : config.color,
                          background: isChipHovered ? config.color : config.bg,
                          border: `1px solid ${isChipHovered ? config.color : config.border}`,
                          boxShadow: isChipHovered ? `0 0 14px ${config.glow}` : 'none',
                          transform: isChipHovered ? 'scale(1.08)' : 'scale(1)',
                          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                          cursor: 'default',
                        }}
                        onMouseEnter={() => setHoveredChip(chipId)}
                        onMouseLeave={() => setHoveredChip(null)}
                      >
                        {skill}
                      </span>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
