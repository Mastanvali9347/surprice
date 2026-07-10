import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const cosmicNotes = [
  { title: 'Cosmic Pull', text: 'You are the gravity that keeps my heart steady, even in the busiest storms of life.' },
  { title: 'Infinite Wonder', text: 'Every day with you feels like a new constellation being drawn across the sky.' },
  { title: 'Forever Orbit', text: 'No matter how the universe changes, my love keeps circling back to you.' },
]

export default function Gift15() {
  const canvasRef = useRef(null)
  const [revealed, setRevealed] = useState(false)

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
    const stars = Array.from({ length: 240 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 2.4 + 0.3,
      r: Math.random() * 1.3 + 0.3,
      color: Math.random() > 0.88 ? '#FF4DA6' : Math.random() > 0.8 ? '#64FFDA' : '#ffffff',
      drift: Math.random() * 0.01 + 0.005,
    }))

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)

      const bg = ctx.createLinearGradient(0, 0, w, h)
      bg.addColorStop(0, '#050816')
      bg.addColorStop(0.5, '#120823')
      bg.addColorStop(1, '#1b0a33')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      ctx.save()
      const nebulaA = ctx.createRadialGradient(w * 0.24, h * 0.22, 0, w * 0.24, h * 0.22, 180)
      nebulaA.addColorStop(0, 'rgba(124,58,237,0.22)')
      nebulaA.addColorStop(1, 'transparent')
      ctx.fillStyle = nebulaA
      ctx.fillRect(0, 0, w, h)

      const nebulaB = ctx.createRadialGradient(w * 0.74, h * 0.72, 0, w * 0.74, h * 0.72, 220)
      nebulaB.addColorStop(0, 'rgba(255,77,166,0.24)')
      nebulaB.addColorStop(1, 'transparent')
      ctx.fillStyle = nebulaB
      ctx.fillRect(0, 0, w, h)
      ctx.restore()

      stars.forEach((star) => {
        const flicker = 0.65 + 0.35 * Math.sin(time * 0.002 + star.x * 0.01 + star.y * 0.005)
        const driftX = Math.sin(time * 0.0005 * star.z + star.drift * 100) * 0.7
        const driftY = Math.cos(time * 0.0004 * star.z + star.drift * 100) * 0.7
        const screenX = star.x + driftX * star.z * 14
        const screenY = star.y + driftY * star.z * 10

        ctx.save()
        ctx.globalAlpha = flicker * 0.75
        ctx.fillStyle = star.color
        ctx.shadowColor = star.color
        ctx.shadowBlur = 4
        ctx.beginPath()
        ctx.arc(screenX, screenY, star.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      const orbitRadius = 92 + 16 * Math.sin(time * 0.0014)
      for (let i = 0; i < 5; i += 1) {
        const angle = time * 0.0006 + (i * Math.PI * 2) / 5
        const ox = w / 2 + Math.cos(angle) * orbitRadius
        const oy = h / 2 + Math.sin(angle) * orbitRadius * 0.7
        ctx.save()
        ctx.fillStyle = i % 2 === 0 ? '#FFD700' : '#64FFDA'
        ctx.beginPath()
        ctx.arc(ox, oy, 2.4 + (i % 2), 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      const heartR = 56 + 10 * Math.sin(time * 0.0022)
      ctx.save()
      ctx.globalAlpha = 0.12 + 0.05 * Math.sin(time * 0.0018)
      ctx.fillStyle = '#FF4DA6'
      ctx.shadowColor = '#FF4DA6'
      ctx.shadowBlur = 24
      ctx.beginPath()
      ctx.moveTo(w / 2, h / 2 + heartR * 0.35)
      ctx.bezierCurveTo(w / 2 - heartR * 0.55, h / 2 - 6, w / 2 - heartR, h / 2 + heartR * 0.32, w / 2, h / 2 + heartR)
      ctx.bezierCurveTo(w / 2 + heartR, h / 2 + heartR * 0.32, w / 2 + heartR * 0.55, h / 2 - 6, w / 2, h / 2 + heartR * 0.35)
      ctx.fill()
      ctx.restore()

      ctx.save()
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, heartR + 24, 0, Math.PI * 2)
      ctx.stroke()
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
    <GiftPageBase id={15} title="Galaxy Journey" emoji="🌌" theme={{ color: '#4C1D95', glow: 'rgba(76,29,149,0.2)' }}>
      <div style={{ width: '100%', textAlign: 'center' }}>
        <motion.canvas
          ref={canvasRef}
          style={{ width: '100%', maxWidth: 680, height: 380, borderRadius: 24, border: '1px solid rgba(124,58,237,0.3)', boxShadow: '0 0 60px rgba(124,58,237,0.3)', display: 'block', margin: '0 auto' }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        />

        <motion.div
          className="glass-pink p-8 rounded-[30px] max-w-3xl mx-auto mt-8"
          style={{ border: '1px solid rgba(76,29,149,0.36)', boxShadow: '0 0 36px rgba(124,58,237,0.12)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 26, color: '#7C3AED' }}>Across the Galaxy 🌌</p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.82)', fontSize: 17, lineHeight: 1.9, marginTop: 10 }}>
            I would travel a thousand galaxies, cross a million light-years, and sail through infinite space just to find you. Because you, my love, are worth every journey and every star I ever choose to follow.
          </p>

          <motion.button
            onClick={() => setRevealed((value) => !value)}
            style={{ marginTop: 16, cursor: 'none', padding: '12px 24px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.82)', fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.14em' }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
          >
            {revealed ? 'Hide the Promise' : 'Reveal the Cosmic Promise'}
          </motion.button>
        </motion.div>

        <AnimatePresence mode="wait">
          {revealed ? (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35 }}
              style={{ marginTop: 18 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, maxWidth: 900, margin: '0 auto' }}>
                {cosmicNotes.map((note, index) => (
                  <motion.div
                    key={note.title}
                    className="glass-pink rounded-2xl p-4"
                    style={{ border: '1px solid rgba(255,255,255,0.12)' }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.12 }}
                    whileHover={{ y: -4, scale: 1.01 }}
                  >
                    <p style={{ fontFamily: "'Cinzel',serif", letterSpacing: '0.16em', fontSize: 11, color: '#FFD700', marginBottom: 8 }}>
                      {note.title}
                    </p>
                    <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                      {note.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hint"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35 }}
              style={{ marginTop: 18 }}
            >
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 22, color: '#FFD700' }}>
                The universe is still whispering your name. ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
