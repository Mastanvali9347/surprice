import { useEffect, useRef } from 'react'
import './StarField.css'

export default function StarField({ count = 180 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight
    let animId

    // Define stars
    const stars = Array.from({ length: count }, () => {
      const rx = Math.random() * w
      const ry = Math.random() * h
      return {
        x: rx,
        y: ry,
        r: Math.random() * 1.6 + 0.3,
        speed: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
        colorType: Math.random() > 0.75 ? 'pink' : Math.random() > 0.9 ? 'teal' : 'white'
      }
    })

    // Define shooting stars
    let shootingStars = []
    
    const spawnShootingStar = () => {
      if (shootingStars.length >= 3) return
      
      const side = Math.random() > 0.5
      shootingStars.push({
        x: side ? Math.random() * w * 0.5 : 0,
        y: side ? 0 : Math.random() * h * 0.5,
        dx: Math.random() * 4 + 6,
        dy: Math.random() * 3 + 4,
        length: Math.random() * 80 + 50,
        speed: Math.random() * 12 + 8,
        thickness: Math.random() * 1.5 + 1,
        opacity: 1
      })
    }

    let lastSpawn = 0

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      stars.forEach(s => {
        s.x = Math.random() * w
        s.y = Math.random() * h
      })
    }

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      t += 0.008
      
      // Spawn shooting stars periodically
      const now = Date.now()
      if (now - lastSpawn > Math.random() * 3000 + 2000) {
        spawnShootingStar()
        lastSpawn = now
      }

      // Draw constellation grid (only connect stars that are medium to bright)
      const connectables = stars.filter(s => s.r > 0.8)
      ctx.strokeStyle = 'rgba(255, 77, 166, 0.05)'
      ctx.lineWidth = 0.5
      
      for (let i = 0; i < connectables.length; i++) {
        for (let j = i + 1; j < connectables.length; j++) {
          const s1 = connectables[i]
          const s2 = connectables[j]
          const dx = s1.x - s2.x
          const dy = s1.y - s2.y
          const dist = Math.hypot(dx, dy)
          
          if (dist < 85) {
            const alpha = (1 - dist / 85) * 0.07
            ctx.strokeStyle = s1.colorType === 'pink' || s2.colorType === 'pink'
              ? `rgba(255, 77, 166, ${alpha})`
              : `rgba(100, 255, 218, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(s1.x, s1.y)
            ctx.lineTo(s2.x, s2.y)
            ctx.stroke()
          }
        }
      }

      // Draw normal stars
      stars.forEach((s) => {
        // Star flicker
        const flicker = Math.abs(Math.sin(t * s.speed + s.phase))
        const alpha = 0.2 + 0.8 * flicker
        
        ctx.save()
        ctx.globalAlpha = alpha

        // Star color
        let starColor = '#ffffff'
        if (s.colorType === 'pink') starColor = '#FF4DA6'
        else if (s.colorType === 'teal') starColor = '#64FFDA'
        
        ctx.fillStyle = starColor

        // Draw star core + glow radial gradient
        const glowRadius = s.r * (s.colorType !== 'white' ? 5 : 3.5)
        const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowRadius)
        grd.addColorStop(0, starColor)
        grd.addColorStop(0.3, starColor)
        grd.addColorStop(1, 'transparent')
        
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(s.x, s.y, glowRadius, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      // Draw shooting stars
      shootingStars.forEach((ss, idx) => {
        ss.x += ss.dx
        ss.y += ss.dy
        ss.opacity -= 0.015 // fade out
        
        // Remove offscreen or fully faded shooting stars
        if (ss.x > w || ss.y > h || ss.opacity <= 0) {
          shootingStars.splice(idx, 1)
          return
        }

        ctx.save()
        ctx.globalAlpha = ss.opacity
        
        const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.dx * (ss.length / 10), ss.y - ss.dy * (ss.length / 10))
        grad.addColorStop(0, '#ffffff')
        grad.addColorStop(0.1, '#FF4DA6')
        grad.addColorStop(0.5, 'rgba(124, 58, 237, 0.4)')
        grad.addColorStop(1, 'transparent')

        ctx.strokeStyle = grad
        ctx.lineWidth = ss.thickness
        ctx.lineCap = 'round'
        
        ctx.beginPath()
        ctx.moveTo(ss.x, ss.y)
        ctx.lineTo(ss.x - ss.dx * 3, ss.y - ss.dy * 3)
        ctx.stroke()
        ctx.restore()
      })

      animId = requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize)
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [count])

  return (
    <>
      <div className="nebula-glow" />
      <canvas
        ref={canvasRef}
        className="star-canvas"
      />
    </>
  )
}
