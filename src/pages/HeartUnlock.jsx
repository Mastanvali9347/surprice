import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import StarField from '../components/StarField'
import RainEffect from '../components/RainEffect'
import ThreeDText from '../components/ThreeDText'
import confetti from 'canvas-confetti'

export default function HeartUnlock() {
  const navigate = useNavigate()
  const [clicked, setClicked] = useState(false)
  const [particles, setParticles] = useState([])
  const [showWelcome, setShowWelcome] = useState(false)

  const handleHeartClick = () => {
    if (clicked) return
    setClicked(true)

    // Generate explosion particles
    const pts = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      emoji: ['❤️', '💖', '💕', '✨', '💫', '🌹', '🥀'][Math.floor(Math.random() * 7)],
      scale: Math.random() * 1.5 + 0.5,
      rotation: Math.random() * 720 - 360,
    }))
    setParticles(pts)

    // Confetti
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 }, colors: ['#FF4DA6', '#7C3AED', '#FFD700', '#64FFDA'] })

    setTimeout(() => {
      setShowWelcome(true)
    }, 800)

    setTimeout(() => {
      navigate('/home')
    }, 4000)
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{ background: '#050816' }}
    >
      <StarField count={250} />
      <div className="aurora" />
      <RainEffect count={80} intensity="heavy" />

      {/* Welcome message */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.h1
              style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(28px,6vw,72px)', fontWeight: 900, textAlign: 'center' }}
              className="gradient-text-pink neon-pink"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            >
              <ThreeDText color="#FF4DA6">Welcome My Love ❤️</ThreeDText>
            </motion.h1>
            <motion.p
              style={{ fontFamily: "'Dancing Script',cursive", fontSize: 'clamp(18px,3vw,32px)', color: '#FFD700', marginTop: 16 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              A magical journey awaits you...
            </motion.p>
            <motion.div
              style={{ marginTop: 32, display: 'flex', gap: 8 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {['❤️', '💖', '💗', '💓', '💕'].map((h, i) => (
                <motion.span
                  key={i}
                  style={{ fontSize: 32 }}
                  animate={{ y: [0, -15, 0], scale: [1, 1.3, 1] }}
                  transition={{ delay: i * 0.1, duration: 0.8, repeat: Infinity, repeatDelay: 1 }}
                >
                  {h}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heart + Particles */}
      <div className="relative flex items-center justify-center z-10">
        {/* Particle explosion */}
        <AnimatePresence>
          {clicked && particles.map(p => (
            <motion.span
              key={p.id}
              style={{ position: 'absolute', fontSize: 24, pointerEvents: 'none' }}
              initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
              animate={{ x: p.x * 4, y: p.y * 4, scale: p.scale, rotate: p.rotation, opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            >
              {p.emoji}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Main Heart */}
        <AnimatePresence mode="wait">
          {!clicked && (
            <motion.button
              onClick={handleHeartClick}
              style={{ background: 'none', border: 'none', cursor: 'none', position: 'relative' }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 150, delay: 0.3 }}
            >
              {/* Glow rings */}
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{ border: `2px solid rgba(255,77,166,${0.4 / i})` }}
                  animate={{ scale: [1, 1.5 + i * 0.3, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
                />
              ))}

              <motion.div
                className="heartbeat"
                style={{
                  fontSize: 'clamp(80px,18vw,200px)',
                  filter: 'drop-shadow(0 0 30px #FF4DA6) drop-shadow(0 0 60px #7C3AED)',
                  display: 'block',
                  lineHeight: 1,
                }}
                whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 50px #FF4DA6) drop-shadow(0 0 100px #7C3AED)' }}
              >
                ❤️
              </motion.div>

              <motion.p
                style={{ fontFamily: "'Cinzel',serif", fontSize: 14, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.6)', marginTop: 16, textAlign: 'center' }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                CLICK TO OPEN
              </motion.p>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
