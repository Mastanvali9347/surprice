import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import StarField from '../components/StarField'

export default function SplashScreen() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading') // loading | ready | exit
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  // Particle logo animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width = canvas.offsetWidth
    let h = canvas.height = canvas.offsetHeight
    let particles = []
    let animId

    // Create text particles
    const offscreen = document.createElement('canvas')
    offscreen.width = w
    offscreen.height = h
    const octx = offscreen.getContext('2d')
    octx.fillStyle = '#FF4DA6'
    octx.font = `bold ${Math.min(w * 0.06, 56)}px 'Cinzel', serif`
    octx.textAlign = 'center'
    octx.textBaseline = 'middle'
    octx.fillText('✦ Surprice Gift ✦', w / 2, h / 2 - 20)
    octx.font = `${Math.min(w * 0.025, 22)}px 'Dancing Script', cursive`
    octx.fillStyle = '#FFD700'
    octx.fillText('A Special Gift For You My Love ❤️', w / 2, h / 2 + 40)

    const imgData = octx.getImageData(0, 0, w, h)
    const data = imgData.data
    const gap = 4

    for (let y = 0; y < h; y += gap) {
      for (let x = 0; x < w; x += gap) {
        const idx = (y * w + x) * 4
        if (data[idx + 3] > 128) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            tx: x + (Math.random() - 0.5) * 2,
            ty: y + (Math.random() - 0.5) * 2,
            r: Math.random() * 1.5 + 0.5,
            color: data[idx + 3] > 200 ? '#FF4DA6' : '#FFD700',
            vx: 0, vy: 0,
            alpha: 0,
          })
        }
      }
    }

    let formed = false
    let t = 0

    const animate = () => {
      ctx.clearRect(0, 0, w, h)
      t += 0.02
      particles.forEach(p => {
        if (!formed) {
          const dx = p.tx - p.x
          const dy = p.ty - p.y
          p.x += dx * 0.06
          p.y += dy * 0.06
          p.alpha = Math.min(p.alpha + 0.015, 1)
        }
        ctx.save()
        ctx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(t + p.tx * 0.01))
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 6
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
      animId = requestAnimationFrame(animate)
    }

    setTimeout(() => { formed = true }, 2500)
    animate()

    return () => cancelAnimationFrame(animId)
  }, [])

  // Progress bar
  useEffect(() => {
    let val = 0
    const interval = setInterval(() => {
      val += Math.random() * 3 + 1
      if (val >= 100) {
        val = 100
        setProgress(100)
        clearInterval(interval)
        setTimeout(() => setPhase('ready'), 600)
      } else {
        setProgress(Math.floor(val))
      }
    }, 60)
    return () => clearInterval(interval)
  }, [])

  const handleEnter = () => {
    setPhase('exit')
    setTimeout(() => navigate('/heart'), 800)
  }

  return (
    <AnimatePresence>
      {phase !== 'exited' && (
        <motion.div
          key="splash"
          className="fixed inset-0 flex flex-col items-center justify-center"
          style={{ background: '#050816', zIndex: 100 }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
        >
          <StarField count={300} />
          <div className="aurora" />

          {/* Fireflies */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 4 + 2,
                height: Math.random() * 4 + 2,
                background: ['#FF4DA6', '#64FFDA', '#FFD700'][i % 3],
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                boxShadow: `0 0 8px currentColor`,
                filter: 'blur(0.5px)',
              }}
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                opacity: [0, 1, 0.5, 1, 0],
                scale: [0, 1, 1.5, 1, 0],
              }}
              transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, delay: Math.random() * 3, ease: 'easeInOut' }}
            />
          ))}

          {/* Moon */}
          <motion.div
            className="absolute top-16 right-24"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 2 }}
          >
            <div style={{
              width: 80, height: 80,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #FFF8DC, #FFD700, #FFA500)',
              boxShadow: '0 0 30px rgba(255,215,0,0.4), 0 0 60px rgba(255,215,0,0.2)',
            }} />
          </motion.div>

          {/* Particle Logo Canvas */}
          <motion.canvas
            ref={canvasRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{ width: '100%', maxWidth: 700, height: 180, position: 'relative', zIndex: 5 }}
          />

          {/* Subtitle */}
          <motion.p
            className="mt-4 text-center"
            style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#FFD700', letterSpacing: '0.1em', filter: 'drop-shadow(0 0 8px #FFD700)', position: 'relative', zIndex: 5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            ✨ Something magical awaits you ✨
          </motion.p>

          {/* Progress Bar */}
          <motion.div
            className="mt-10 flex flex-col items-center gap-3"
            style={{ position: 'relative', zIndex: 5 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="progress-container" style={{ width: 280 }}>
              <motion.div
                className="loading-bar"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
                style={{ height: '100%' }}
              />
            </div>
            <motion.p
              style={{ fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.5)' }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {progress < 100 ? `LOADING LOVE... ${progress}%` : 'READY ✦'}
            </motion.p>
          </motion.div>

          {/* Enter Button */}
          <AnimatePresence>
            {phase === 'ready' && (
              <motion.button
                onClick={handleEnter}
                className="btn-primary mt-8"
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
                style={{ cursor: 'none', position: 'relative', zIndex: 5, fontFamily: "'Cinzel',serif" }}
              >
                ❤️ Open Your Gift
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
