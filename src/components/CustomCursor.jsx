import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const containerRef = useRef(null)
  
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const ringPos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const lastSparklePos = useRef({ x: 0, y: 0 })
  const [hoverType, setHoverType] = useState('none') // 'none', 'active', 'card'

  useEffect(() => {
    // Hidden on touchscreen
    if (window.matchMedia('(pointer: coarse)').matches) {
      if (dotRef.current) dotRef.current.style.display = 'none'
      if (ringRef.current) ringRef.current.style.display = 'none'
      return
    }

    const container = containerRef.current

    // Generate trail sparkle
    const createSparkle = (x, y) => {
      if (!container) return
      const sparkle = document.createElement('span')
      sparkle.className = 'cursor-sparkle'
      
      const symbols = ['✦', '✧', '♥', '✨', '🌸', '❄️']
      sparkle.innerText = symbols[Math.floor(Math.random() * symbols.length)]
      
      // Random direction and rotation variables
      const dx = (Math.random() - 0.5) * 80
      const dy = (Math.random() - 0.5) * 80
      const rot = Math.random() * 360
      
      sparkle.style.setProperty('--dx', `${dx}px`)
      sparkle.style.setProperty('--dy', `${dy}px`)
      sparkle.style.setProperty('--rot', `${rot}deg`)
      
      // Randomize color based on theme
      const colors = ['#FF4DA6', '#64FFDA', '#7C3AED', '#FFD700']
      sparkle.style.color = colors[Math.floor(Math.random() * colors.length)]
      
      sparkle.style.left = `${x}px`
      sparkle.style.top = `${y}px`
      
      container.appendChild(sparkle)
      
      setTimeout(() => {
        sparkle.remove()
      }, 800)
    }

    // Generate click ripple
    const createRipple = (x, y) => {
      if (!container) return
      const ripple = document.createElement('div')
      ripple.className = 'click-ripple'
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`
      
      container.appendChild(ripple)
      setTimeout(() => {
        ripple.remove()
      }, 600)
    }

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      
      // Target dot position instantly
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top = `${e.clientY}px`
      }

      // Check distance from last sparkle to spawn a trail
      const dist = Math.hypot(e.clientX - lastSparklePos.current.x, e.clientY - lastSparklePos.current.y)
      if (dist > 18) {
        createSparkle(e.clientX, e.clientY)
        lastSparklePos.current = { x: e.clientX, y: e.clientY }
      }
    }

    // Smooth lerp for outer ring
    let rafId
    const updateRing = () => {
      if (ringRef.current) {
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.15
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.15
        ringRef.current.style.left = `${ringPos.current.x}px`
        ringRef.current.style.top = `${ringPos.current.y}px`
      }
      rafId = requestAnimationFrame(updateRing)
    }

    const onDown = (e) => {
      createRipple(e.clientX, e.clientY)
      // Burst sparkles on click
      for (let i = 0; i < 6; i++) {
        createSparkle(e.clientX, e.clientY)
      }
      if (dotRef.current) {
        dotRef.current.style.transform = 'translate(-50%, -50%) scale(1.6)'
      }
    }

    const onUp = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
      }
    }

    // Global delegation for hover types
    const onMouseOver = (e) => {
      const target = e.target
      if (!target) return
      
      // Interactive element checks
      const giftCard = target.closest('.gift-card')
      const btnLink = target.closest('button, a, [role="button"], input, textarea, select, .nav-btn')
      
      if (giftCard) {
        setHoverType('card')
      } else if (btnLink) {
        setHoverType('active')
      } else {
        setHoverType('none')
      }
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onMouseOver)
    rafId = requestAnimationFrame(updateRing)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onMouseOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Class names based on hover states
  const cursorRingClass = `custom-cursor-ring ${
    hoverType === 'active' ? 'hover-active' : hoverType === 'card' ? 'card-hover-active' : ''
  }`
  
  const cursorDotClass = `custom-cursor-dot ${
    hoverType === 'active' ? 'hover-active' : ''
  }`

  return (
    <>
      <div ref={containerRef} className="cursor-dot-container" />
      <div ref={dotRef} className={cursorDotClass} />
      <div ref={ringRef} className={cursorRingClass} />
    </>
  )
}
