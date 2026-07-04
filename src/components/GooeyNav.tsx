import { type CSSProperties, useEffect, useRef, useState } from 'react'

import './GooeyNav.css'

export type GooeyNavItem = {
  label: string
  href: string
}

type Particle = {
  x: number
  y: number
  size: number
  delay: number
}

type ParticleStyle = CSSProperties & Record<`--${string}`, string>

type GooeyNavProps = {
  items: GooeyNavItem[]
  initialActiveIndex?: number
}

function createParticles(count = 10): Particle[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.35
    const distance = 18 + Math.random() * 28
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: 5 + Math.random() * 7,
      delay: Math.random() * 120,
    }
  })
}

function getParticleStyle(particle: Particle): ParticleStyle {
  return {
    '--particle-x': `${particle.x}px`,
    '--particle-y': `${particle.y}px`,
    '--particle-size': `${particle.size}px`,
    '--particle-delay': `${particle.delay}ms`,
  }
}

export default function GooeyNav({ items, initialActiveIndex = 0 }: GooeyNavProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex)
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const active = itemRefs.current[activeIndex]
    const container = containerRef.current
    if (!active || !container) return

    const activeRect = active.getBoundingClientRect()
    const containerRect = container.getBoundingClientRect()
    container.style.setProperty('--gooey-x', `${activeRect.left - containerRect.left}px`)
    container.style.setProperty('--gooey-y', `${activeRect.top - containerRect.top}px`)
    container.style.setProperty('--gooey-w', `${activeRect.width}px`)
    container.style.setProperty('--gooey-h', `${activeRect.height}px`)
  }, [activeIndex])

  const activate = (index: number) => {
    setActiveIndex(index)
    setParticles(createParticles())
    window.setTimeout(() => setParticles([]), 760)
  }

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <span className="gooey-active-pill" aria-hidden="true" />
      <span className="gooey-particle-layer" aria-hidden="true">
        {particles.map((particle, index) => (
          <span
            className="gooey-particle"
            key={`${activeIndex}-${index}-${particle.delay}`}
            style={getParticleStyle(particle)}
          />
        ))}
      </span>
      <nav aria-label="primary navigation">
        {items.map((item, index) => (
          <a
            className={activeIndex === index ? 'active' : ''}
            href={item.href}
            key={item.href}
            onClick={() => activate(index)}
            onFocus={() => activate(index)}
            ref={(node) => {
              itemRefs.current[index] = node
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
