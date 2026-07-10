import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import StarField from '../components/StarField'
import FloatingHearts from '../components/FloatingHearts'
import RosePetals from '../components/RosePetals'
import RainEffect from '../components/RainEffect'
import ThreeDText from '../components/ThreeDText'

const TYPING_TEXT = "Happy 22nd Birthday, My Love! 🎂✨"

export default function LandingPage() {
  const navigate = useNavigate()
  const [typedText, setTypedText] = useState('')
  const [tyIdx, setTyIdx] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Typing animation
  useEffect(() => {
    if (tyIdx < TYPING_TEXT.length) {
      const timeout = setTimeout(() => {
        setTypedText(t => t + TYPING_TEXT[tyIdx])
        setTyIdx(i => i + 1)
      }, 80)
      return () => clearTimeout(timeout)
    }
  }, [tyIdx])

  // Mouse parallax
  useEffect(() => {
    const handler = (e) => setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#050816' }}>
      <StarField count={250} />
      <div className="aurora" />
      <FloatingHearts count={15} />
      <RosePetals count={18} />
      <RainEffect count={90} intensity="medium" />

      {/* Parallax Moon */}
      <motion.div
        className="absolute top-20 right-20 pointer-events-none"
        style={{ zIndex: 2 }}
        animate={{
          x: mousePos.x * -30,
          y: mousePos.y * -20,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <div style={{
          width: 100, height: 100,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #FFF8DC, #FFD700, #FFA500)',
          boxShadow: '0 0 40px rgba(255,215,0,0.5), 0 0 80px rgba(255,215,0,0.2)',
        }} />
      </motion.div>

      {/* Galaxy clouds */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
        animate={{ x: mousePos.x * 20, y: mousePos.y * 15 }}
        transition={{ type: 'spring', stiffness: 30, damping: 15 }}
      >
        {[
          { x: '10%', y: '20%', w: 400, h: 200, color: 'rgba(124,58,237,0.08)' },
          { x: '60%', y: '60%', w: 350, h: 150, color: 'rgba(255,77,166,0.06)' },
          { x: '30%', y: '70%', w: 300, h: 120, color: 'rgba(100,255,218,0.05)' },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: c.x, top: c.y,
            width: c.w, height: c.h,
            background: `radial-gradient(ellipse, ${c.color}, transparent)`,
            borderRadius: '50%',
            filter: 'blur(40px)',
          }} />
        ))}
      </motion.div>

      {/* Hero Content */}
      <div
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center"
        style={{ zIndex: 5 }}
      >
        {/* Badge */}
        <motion.div
          className="glass-pink px-6 py-2 rounded-full mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ border: '1px solid rgba(255,77,166,0.3)' }}
        >
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.3em', color: '#FF4DA6' }}>
            ✦ A SPECIAL SURPRISE ✦
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(32px,8vw,96px)', fontWeight: 900, lineHeight: 1.1, position: 'relative' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
        >
          <ThreeDText className="gradient-text-pink" color="#FF4DA6">Happy</ThreeDText>
          <br />
          <ThreeDText className="gradient-text-gold" color="#FFD700" style={{ fontSize: 'clamp(48px,12vw,140px)' }}>22nd</ThreeDText>
          <br />
          <ThreeDText className="gradient-text-pink" color="#64FFDA">Birthday</ThreeDText>
          <motion.span
            style={{ display: 'inline-block', marginLeft: 8 }}
            animate={{ rotate: [0, 15, -10, 15, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          >
            🎂
          </motion.span>
        </motion.h1>

        {/* Typing Message */}
        <motion.div
          className="mt-8 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(16px,2.5vw,22px)', color: 'rgba(255,255,255,0.85)', fontStyle: 'italic', lineHeight: 1.7 }}>
            {typedText}
            <span className="typing-cursor" />
          </p>
        </motion.div>

        {/* Decorative hearts row */}
        <motion.div
          className="flex gap-4 mt-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
        >
          {['💖', '🌹', '✨', '🌹', '💖'].map((e, i) => (
            <motion.span
              key={i}
              style={{ fontSize: 28 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ delay: i * 0.15, duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          onClick={() => navigate('/gifts')}
          className="btn-primary mt-12"
          style={{ fontFamily: "'Cinzel',serif", letterSpacing: '0.2em', cursor: 'none' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, type: 'spring', stiffness: 150 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ✨ Start Your Journey ✨
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          <motion.div
            style={{ width: 1, height: 60, background: 'linear-gradient(#FF4DA6, transparent)' }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)' }}>SCROLL</span>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 200,
        background: 'linear-gradient(transparent, #050816)',
        zIndex: 3, pointerEvents: 'none'
      }} />
    </div>
  )
}
