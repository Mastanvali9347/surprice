import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const starNotes = [
  { title: 'First Spark', text: 'The night our worlds met, the sky lit up just for us.' },
  { title: 'Golden Promise', text: 'Every wish I make still ends with your name in the stars.' },
  { title: 'Forever Orbit', text: 'No matter how far life takes us, my heart keeps returning to you.' },
]

export default function Gift8() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrame = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      return { w: rect.width, h: rect.height }
    }

    const { w, h } = resize()
    const cx = w / 2
    const cy = h / 2

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      bright: Math.random() > 0.82,
      twinkle: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.008,
    }))

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.8)
      bg.addColorStop(0, '#22063d')
      bg.addColorStop(0.45, '#120823')
      bg.addColorStop(1, '#050816')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      ctx.save()
      ctx.globalAlpha = 0.16
      ctx.fillStyle = '#64FFDA'
      ctx.beginPath()
      ctx.arc(w * 0.2, h * 0.2, 110, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#FF4DA6'
      ctx.beginPath()
      ctx.arc(w * 0.8, h * 0.3, 90, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      const brightStars = stars.filter((star) => star.bright)
      ctx.strokeStyle = 'rgba(255, 77, 166, 0.16)'
      ctx.lineWidth = 0.8
      brightStars.forEach((star, index) => {
        brightStars.slice(index + 1).forEach((next) => {
          const dx = star.x - next.x
          const dy = star.y - next.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(star.x, star.y)
            ctx.lineTo(next.x, next.y)
            ctx.stroke()
          }
        })
      })

      stars.forEach((star) => {
        const pulse = 0.6 + Math.sin(time * star.speed + star.twinkle) * 0.4
        ctx.save()
        if (star.bright) {
          const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.r * 6)
          glow.addColorStop(0, '#FFD700')
          glow.addColorStop(0.45, '#FF4DA6')
          glow.addColorStop(1, 'transparent')
          ctx.globalAlpha = 0.45 * pulse
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.r * 6, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = star.bright ? 0.95 * pulse : 0.7 * pulse
        ctx.fillStyle = star.bright ? '#FF4DA6' : 'rgba(255,255,255,0.8)'
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      const orbitAngle = time * 0.0004
      for (let i = 0; i < 3; i += 1) {
        const angle = orbitAngle + (i * Math.PI * 2) / 3
        const ox = cx + Math.cos(angle) * 120
        const oy = cy + Math.sin(angle) * 120
        ctx.save()
        ctx.strokeStyle = 'rgba(100,255,218,0.5)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(cx, cy, 120, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = i === 0 ? '#FFD700' : '#64FFDA'
        ctx.beginPath()
        ctx.arc(ox, oy, 4 + i, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      ctx.save()
      ctx.fillStyle = 'rgba(255,255,255,0.14)'
      ctx.beginPath()
      ctx.arc(cx, cy, 62, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,77,166,0.5)'
      ctx.lineWidth = 1.2
      ctx.stroke()
      ctx.fillStyle = '#FF4DA6'
      ctx.font = "700 22px 'Cinzel', serif"
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('★ YOU ★', cx, cy)
      ctx.restore()

      animationFrame = window.requestAnimationFrame(draw)
    }

    animationFrame = window.requestAnimationFrame(draw)

    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <GiftPageBase id={8} title="Star Map" emoji="⭐" theme={{ color: '#7C3AED', glow: 'rgba(124,58,237,0.15)' }}>
      <div style={{ textAlign: 'center', width: '100%' }}>
        <motion.canvas
          ref={canvasRef}
          style={{ width: '100%', maxWidth: 760, height: 400, borderRadius: 24, border: '1px solid rgba(255,77,166,0.2)', boxShadow: '0 0 40px rgba(124,58,237,0.3)', margin: '0 auto' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        />

        <motion.div
          className="glass-pink p-6 rounded-3xl max-w-3xl mx-auto mt-8"
          style={{ border: '1px solid rgba(124,58,237,0.3)' }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#7C3AED' }}>Written in the Stars ⭐</p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.78)', marginTop: 10, fontSize: 16, lineHeight: 1.8 }}>
            Every star in this sky carries a memory of us. From the first spark to the promises we keep, this constellation is a little universe of our love — glowing, shifting, and always returning to you.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginTop: 18 }}>
          {starNotes.map((note, index) => (
            <motion.div
              key={note.title}
              className="glass-pink rounded-2xl p-4"
              style={{ border: '1px solid rgba(255,77,166,0.2)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.12 }}
            >
              <p style={{ fontFamily: "'Cinzel',serif", letterSpacing: '0.16em', fontSize: 12, color: '#FFD700', marginBottom: 8 }}>
                {note.title}
              </p>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                {note.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </GiftPageBase>
  )
}
