import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import confetti from 'canvas-confetti'

function Firework({ x, y, color }) {
  return Array.from({ length: 14 }).map((_, i) => {
    const angle = (i / 14) * Math.PI * 2
    const dist = Math.random() * 90 + 42
    return (
      <motion.div
        key={i}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: color,
          boxShadow: `0 0 10px ${color}`,
          zIndex: 10,
          pointerEvents: 'none',
        }}
        animate={{
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          opacity: [1, 1, 0],
          scale: [1, 0.65, 0],
        }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
    )
  })
}

const glowCards = [
  { title: 'Bright as a Dream', text: 'You make ordinary nights feel cinematic, warm, and impossible to forget.' },
  { title: 'A Spark That Stays', text: 'The best part of every celebration is knowing you are the reason it feels magical.' },
  { title: 'Forever in the Sky', text: 'May every year ahead sparkle with joy, laughter, and beautiful little surprises.' },
]

export default function Gift14() {
  const [fireworks, setFireworks] = useState([])
  const [launched, setLaunched] = useState(false)
  const [burstKey, setBurstKey] = useState(0)
  const containerRef = useRef(null)
  const colors = ['#FF4DA6', '#FFD700', '#7C3AED', '#64FFDA', '#EC4899', '#FF6B35']

  useEffect(() => {
    if (!launched) return
    const timer = setTimeout(() => setBurstKey((value) => value + 1), 1800)
    return () => clearTimeout(timer)
  }, [launched, burstKey])

  const launch = () => {
    setLaunched(true)
    setBurstKey((value) => value + 1)

    const fire = (particleRatio, opts) => {
      confetti({ ...opts, particleCount: Math.floor(220 * particleRatio), colors })
    }

    fire(0.25, { spread: 32, startVelocity: 60 })
    fire(0.2, { spread: 70 })
    fire(0.35, { spread: 120, decay: 0.91, scalar: 0.8 })
    fire(0.1, { spread: 140, startVelocity: 28, decay: 0.92, scalar: 1.2 })
    fire(0.1, { spread: 160, startVelocity: 46 })

    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()

    for (let i = 0; i < 10; i += 1) {
      setTimeout(() => {
        const fw = {
          id: Date.now() + i,
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          color: colors[Math.floor(Math.random() * colors.length)],
        }
        setFireworks((current) => [...current, fw])
        setTimeout(() => setFireworks((current) => current.filter((item) => item.id !== fw.id)), 1000)
      }, i * 180)
    }
  }

  return (
    <GiftPageBase id={14} title="Fireworks" emoji="🎆" theme={{ color: '#DC2626', glow: 'rgba(220,38,38,0.12)' }}>
      <div className="text-center" ref={containerRef} style={{ position: 'relative', minHeight: 560, width: '100%', overflow: 'hidden' }}>
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 32,
            background: 'radial-gradient(circle at top, rgba(255,77,166,0.22), transparent 42%), linear-gradient(135deg, rgba(17,24,39,0.95), rgba(5,8,22,0.95))',
            zIndex: 0,
          }}
          animate={{ scale: [1, 1.01, 1], opacity: [0.95, 1, 0.95] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
          animate={{ opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          {[...Array(12)].map((_, index) => (
            <motion.span
              key={index}
              style={{
                position: 'absolute',
                left: `${8 + (index % 4) * 22}%`,
                top: `${15 + Math.floor(index / 4) * 20}%`,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: index % 2 === 0 ? '#FFD700' : '#64FFDA',
                filter: 'blur(0.5px)',
              }}
              animate={{ y: [0, -12, 0], scale: [0.9, 1.4, 0.9], opacity: [0.4, 0.95, 0.4] }}
              transition={{ duration: 2.4 + index * 0.1, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </motion.div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            className="glass-pink rounded-[30px] p-8 max-w-4xl mx-auto"
            style={{ border: '1px solid rgba(255,77,166,0.24)', boxShadow: '0 0 40px rgba(255,77,166,0.12)' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <motion.p
              style={{ fontFamily: "'Dancing Script',cursive", fontSize: 28, color: '#FFD700', marginBottom: 10 }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              A sky made just for your birthday
            </motion.p>

            <motion.p
              style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: 18, color: 'rgba(255,255,255,0.82)', lineHeight: 1.9, maxWidth: 720, margin: '0 auto' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              Fireworks are like love — they burst with brilliance, light up the dark, and leave behind a glow that lingers long after the sky goes quiet. You are that glow in my world, and today I want to celebrate you with a little bit of magic.
            </motion.p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
              <motion.button
                onClick={launch}
                className="btn-primary"
                style={{ cursor: 'none', fontFamily: "'Cinzel',serif", letterSpacing: '0.2em', fontSize: 15 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,215,0,0.28)' }}
                whileTap={{ scale: 0.95 }}
                animate={launched ? { scale: [1, 1.06, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                🎆 Launch Fireworks
              </motion.button>

              <motion.button
                onClick={() => {
                  setLaunched(false)
                  setFireworks([])
                }}
                style={{
                  cursor: 'none',
                  padding: '12px 24px',
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.8)',
                  fontFamily: "'Cinzel',serif",
                  fontSize: 12,
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                ✨ Reset Sky
              </motion.button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginTop: 24 }}>
              {glowCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  className="glass-pink rounded-2xl p-4"
                  style={{ border: '1px solid rgba(255,255,255,0.12)' }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.12 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <p style={{ fontFamily: "'Cinzel',serif", letterSpacing: '0.16em', fontSize: 11, color: '#FFD700', marginBottom: 8 }}>
                    {card.title}
                  </p>
                  <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.78)', lineHeight: 1.6 }}>
                    {card.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {launched && (
              <motion.div
                key={burstKey}
                initial={{ opacity: 0, y: 22, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.5 }}
                style={{ marginTop: 26 }}
              >
                <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 28, color: '#FFD700', textShadow: '0 0 16px rgba(255,215,0,0.35)' }}>
                  Happy Birthday, love — your moment is shining. 🎂✨
                </p>
                <motion.button
                  onClick={launch}
                  style={{ marginTop: 14, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 999, padding: '10px 24px', color: 'rgba(255,255,255,0.75)', fontFamily: "'Cinzel',serif", fontSize: 12, cursor: 'none' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Launch Again 🎆
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
          {fireworks.map((fw) => (
            <Firework key={fw.id} x={fw.x} y={fw.y} color={fw.color} />
          ))}
        </div>
      </div>
    </GiftPageBase>
  )
}
