import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import confetti from 'canvas-confetti'

const SURPRISES = [
  { emoji: '💎', title: 'A Priceless Treasure', text: 'You are more valuable than all the diamonds in the world, and my heart knows it better than anything else.', color: '#64FFDA' },
  { emoji: '🌟', title: 'Your Glow', text: 'You shine brighter than any star in the sky, and every dark moment becomes lighter when you are near.', color: '#FFD700' },
  { emoji: '🦋', title: 'A Beautiful Touch', text: 'You transform everything around you into something softer, sweeter, and more beautiful.', color: '#7C3AED' },
  { emoji: '🎵', title: 'My Favorite Melody', text: 'My heart has known your name like a song from the very first moment I loved you.', color: '#EC4899' },
  { emoji: '🌊', title: 'Endless Love', text: 'Like the ocean, my love for you is deep, steady, and forever moving toward you.', color: '#3B82F6' },
  { emoji: '🔥', title: 'A Passionate Flame', text: 'You ignite a fire in my soul that warms every corner of my being.', color: '#FF4DA6' },
]

export default function Gift10() {
  const [opened, setOpened] = useState(false)
  const [currentSurprise, setCurrentSurprise] = useState(0)
  const [sparkle, setSparkle] = useState(false)

  useEffect(() => {
    if (!opened) return
    const timer = setInterval(() => setSparkle((value) => !value), 900)
    return () => clearInterval(timer)
  }, [opened])

  const openBox = () => {
    setOpened(true)
    setCurrentSurprise(0)
    confetti({ particleCount: 220, spread: 130, origin: { y: 0.5 }, colors: ['#FF4DA6', '#FFD700', '#7C3AED', '#64FFDA'] })
  }

  const nextSurprise = () => {
    if (currentSurprise < SURPRISES.length - 1) {
      setCurrentSurprise((c) => c + 1)
    }
  }

  const previousSurprise = () => {
    if (currentSurprise > 0) {
      setCurrentSurprise((c) => c - 1)
    }
  }

  const s = SURPRISES[currentSurprise]

  return (
    <GiftPageBase id={10} title="Surprise Box" emoji="🎁" theme={{ color: '#FFD700', glow: 'rgba(255,215,0,0.12)' }}>
      <div className="text-center" style={{ width: '100%' }}>
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="box"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.35 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                style={{ fontSize: 120, display: 'inline-block', cursor: 'none', filter: 'drop-shadow(0 0 30px #FFD700)' }}
                animate={{ y: [0, -20, 0], rotate: [-6, 6, -6] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                🎁
              </motion.div>
              <motion.p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: 'rgba(255,255,255,0.75)', marginTop: 16 }}>
                Something magical is waiting inside...
              </motion.p>
              <motion.button
                className="btn-primary mt-8"
                onClick={openBox}
                style={{ cursor: 'none', fontFamily: "'Cinzel',serif", letterSpacing: '0.2em' }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,215,0,0.35)' }}
                whileTap={{ scale: 0.95 }}
              >
                🎁 Open Surprise!
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="surprise" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 140 }}>
              <motion.div
                className="glass-pink p-8 rounded-[28px] max-w-2xl mx-auto"
                style={{ border: `1px solid ${s.color}55`, boxShadow: `0 0 42px ${s.color}28` }}
                animate={{ boxShadow: sparkle ? `0 0 50px ${s.color}38` : `0 0 24px ${s.color}20` }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSurprise}
                    initial={{ opacity: 0, y: 24, scale: 0.92, rotateY: 90 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, y: -20, scale: 0.92, rotateY: -90 }}
                    transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                  >
                    <motion.span
                      style={{ fontSize: 84, display: 'block', filter: `drop-shadow(0 0 24px ${s.color})` }}
                      animate={{ scale: [1, 1.16, 1], rotate: [0, 4, -4, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {s.emoji}
                    </motion.span>
                    <p style={{ fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.3em', color: s.color, marginTop: 18 }}>
                      {s.title}
                    </p>
                    <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: 20, color: 'rgba(255,255,255,0.92)', lineHeight: 1.8, marginTop: 12 }}>
                      “{s.text}”
                    </p>
                    <p style={{ fontFamily: "'Cinzel',serif", fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 18, letterSpacing: '0.2em' }}>
                      SURPRISE {currentSurprise + 1} / {SURPRISES.length}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
                {currentSurprise > 0 && (
                  <motion.button className="btn-primary" onClick={previousSurprise} style={{ cursor: 'none', fontFamily: "'Cinzel',serif", padding: '12px 24px' }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}>
                    ← Previous
                  </motion.button>
                )}
                {currentSurprise < SURPRISES.length - 1 && (
                  <motion.button className="btn-primary" onClick={nextSurprise} style={{ cursor: 'none', fontFamily: "'Cinzel',serif", padding: '12px 24px' }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}>
                    Next Surprise ✨
                  </motion.button>
                )}
              </div>

              {currentSurprise === SURPRISES.length - 1 && (
                <motion.p
                  style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#FFD700', marginTop: 24 }}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  That is the last one... but the biggest surprise is still my love for you. ❤️
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
