import { useEffect, useRef } from 'react'
import './RosePetals.css'

export default function RosePetals({ count = 24 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    
    const petals = ['🌸', '🌺', '🥀', '🌷', '🪷', '🍃', '🍂']
    const items = []

    // Spawn petals
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span')
      el.className = 'rose-petal-item'
      el.innerText = petals[Math.floor(Math.random() * petals.length)]
      
      const size = Math.random() * 16 + 10
      const left = Math.random() * 105 - 2.5 // slight margin over edges
      const duration = Math.random() * 8 + 6
      const delay = Math.random() * -15 // negative delay so petals are already falling when mounted
      const swayAmplitude = `${(Math.random() - 0.5) * 150}px`
      const maxOpacity = Math.random() * 0.35 + 0.55

      // CSS variables for movement parameters
      el.style.setProperty('--petal-duration', `${duration}s`)
      el.style.setProperty('--petal-delay', `${delay}s`)
      el.style.setProperty('--sway-amplitude', swayAmplitude)
      el.style.setProperty('--max-opacity', maxOpacity)
      
      // Transform styling
      el.style.fontSize = `${size}px`
      el.style.left = `${left}vw`
      
      // Randomize initial tilt
      el.style.transform = `rotate(${Math.random() * 360}deg)`

      // Blur layers for depth of field
      const depth = Math.random()
      if (depth > 0.85) {
        el.style.filter = 'blur(4px) drop-shadow(0 0 4px rgba(255, 77, 166, 0.4))'
        el.style.zIndex = '1'
      } else if (depth > 0.6) {
        el.style.filter = 'blur(2px) drop-shadow(0 0 6px rgba(255, 77, 166, 0.5))'
        el.style.zIndex = '3'
      } else {
        el.style.zIndex = '15' // foreground over text/components
      }

      container.appendChild(el)
      items.push(el)
    }

    return () => {
      items.forEach(el => el.remove())
    }
  }, [count])

  return <div ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 12 }} />
}
