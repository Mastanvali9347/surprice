import { useEffect, useRef } from 'react'
import './FloatingHearts.css'

export default function FloatingHearts({ count = 12 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const hearts = ['❤️', '💕', '💖', '💗', '💓', '🌹', '✨', '💘', '💝']
    const activePetals = []

    const renderHeart = (x, y, isClickSpawned = false) => {
      const el = document.createElement('span')
      el.className = 'floating-heart-item'
      el.innerText = hearts[Math.floor(Math.random() * hearts.length)]
      
      const size = isClickSpawned ? Math.random() * 15 + 15 : Math.random() * 24 + 10
      const left = x !== undefined ? x : Math.random() * 100
      
      // Animation parameters
      const duration = isClickSpawned ? Math.random() * 3 + 2 : Math.random() * 12 + 8
      const delay = isClickSpawned ? 0 : Math.random() * 8
      const swayDistance = `${(Math.random() - 0.5) * 120}px`
      const maxOpacity = Math.random() * 0.4 + 0.5
      
      // Color glows
      const glows = [
        'rgba(255, 77, 166, 0.8)',
        'rgba(124, 58, 237, 0.7)',
        'rgba(100, 255, 218, 0.6)',
        'rgba(255, 215, 0, 0.7)'
      ]
      const glowColor = glows[Math.floor(Math.random() * glows.length)]

      // Set CSS variables
      el.style.setProperty('--float-duration', `${duration}s`)
      el.style.setProperty('--float-delay', `${delay}s`)
      el.style.setProperty('--sway-distance', swayDistance)
      el.style.setProperty('--max-opacity', maxOpacity)
      el.style.setProperty('--heart-glow-color', glowColor)
      el.style.setProperty('--mid-scale', `${Math.random() * 0.4 + 1.1}`)
      el.style.setProperty('--end-scale', `${Math.random() * 0.3 + 0.7}`)
      
      // Font sizing and positioning
      el.style.fontSize = `${size}px`
      
      if (isClickSpawned) {
        el.style.left = `${left}px`
        el.style.top = `${y}px`
        // For click-spawned, overwrite animation keyframes inline 
        // to rise from the clicked location
        el.style.animationName = 'floatUpClick'
        el.style.animationDuration = `${duration}s`
        el.style.animationTimingFunction = 'cubic-bezier(0.1, 0.8, 0.2, 1)'
        el.style.animationIterationCount = '1'
        el.style.opacity = '1'
        
        // Add a blur depth for background aesthetic
        if (Math.random() > 0.6) {
          el.style.filter = `blur(2px) drop-shadow(0 0 8px ${glowColor})`
        }
      } else {
        el.style.left = `${left}vw`
        // Add depth of field blur randomly for background hearts
        const depth = Math.random()
        if (depth > 0.8) {
          el.style.filter = `blur(3px) drop-shadow(0 0 6px ${glowColor})`
          el.style.zIndex = '0'
        } else if (depth > 0.5) {
          el.style.filter = `blur(1.5px) drop-shadow(0 0 8px ${glowColor})`
          el.style.zIndex = '1'
        } else {
          el.style.zIndex = '2'
        }
      }

      container.appendChild(el)
      
      if (isClickSpawned) {
        setTimeout(() => {
          el.remove()
        }, duration * 1000)
      } else {
        activePetals.push(el)
      }
    }

    // Spawn initial set
    for (let i = 0; i < count; i++) {
      renderHeart()
    }

    // Interactive document click listener
    const onDocClick = (e) => {
      // Avoid spawning multiple hearts if clicking interactive buttons 
      // (though it adds a neat reward effect, let's keep it modest/subtle)
      const countToSpawn = Math.floor(Math.random() * 3) + 2 // 2 to 4 hearts
      for (let i = 0; i < countToSpawn; i++) {
        // Spawn slightly offset from pointer
        const offsetX = e.clientX + (Math.random() - 0.5) * 40
        const offsetY = e.clientY + (Math.random() - 0.5) * 40
        renderHeart(offsetX, offsetY, true)
      }
    }

    document.addEventListener('click', onDocClick)

    // Add extra inline keyframes dynamically for click-spawned hearts
    if (!document.getElementById('floating-hearts-keyframes')) {
      const styleSheet = document.createElement('style')
      styleSheet.id = 'floating-hearts-keyframes'
      styleSheet.innerText = `
        @keyframes floatUpClick {
          0% {
            transform: translate(-50%, -50%) scale(0.2) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(calc(-50% + var(--sway-distance)), calc(-50% - 250px)) scale(1.4) rotate(120deg);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(styleSheet)
    }

    return () => {
      document.removeEventListener('click', onDocClick)
      activePetals.forEach(el => el.remove())
    }
  }, [count])

  return <div ref={containerRef} className="hearts-container-wrap" />
}
