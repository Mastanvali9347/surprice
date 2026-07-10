import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import confetti from 'canvas-confetti'

const CANDLES = 22

export default function Gift20() {
  const [blown, setBlown] = useState(new Set())
  const [wishMade, setWishMade] = useState(false)
  const [allOut, setAllOut] = useState(false)
  const [autoBlowing, setAutoBlowing] = useState(false)

  const blowCandle = (i) => {
    const next = new Set(blown)
    next.add(i)
    setBlown(next)
    if (next.size === CANDLES) {
      setAllOut(true)
      setAutoBlowing(false)
      setTimeout(() => {
        confetti({ particleCount: 300, spread: 120, origin: { y: 0.6 }, colors: ['#FF4DA6', '#FFD700', '#7C3AED', '#64FFDA', '#EC4899'] })
      }, 500)
    }
  }

  const makeWish = () => {
    setWishMade(true)
    setAutoBlowing(true)
    setTimeout(() => {
      Array.from({ length: CANDLES }).forEach((_, i) => setTimeout(() => blowCandle(i), i * 75))
    }, 600)
  }

  useEffect(() => {
    if (!wishMade || !autoBlowing) return

    const timer = setTimeout(() => {
      setAutoBlowing(false)
      if (blown.size < CANDLES) {
        setBlown(new Set(Array.from({ length: CANDLES }).keys()))
        setAllOut(true)
        confetti({ particleCount: 280, spread: 120, origin: { y: 0.6 }, colors: ['#FF4DA6', '#FFD700', '#7C3AED', '#64FFDA', '#EC4899'] })
      }
    }, 2400)

    return () => clearTimeout(timer)
  }, [wishMade, autoBlowing, blown])

  return (
    <GiftPageBase id={20} title="Birthday Cake" emoji="🎂" theme={{ color: '#F59E0B', glow: 'rgba(245,158,11,0.15)' }}>
      <div className="text-center" style={{ width: '100%', maxWidth: 980, margin: '0 auto', padding: '20px 10px 40px' }}>
        <motion.div
          style={{ display: 'inline-block', position: 'relative', marginBottom: 34, padding: '8px 6px 0' }}
          animate={{ y: [0, -8, 0], rotate: [0, 0.4, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 5, padding: '0 8px' }}
            animate={autoBlowing ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            {Array.from({ length: CANDLES }).map((_, i) => (
              <motion.div
                key={i}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'none' }}
                onClick={() => blowCandle(i)}
                whileHover={{ scale: 1.24 }}
                whileTap={{ scale: 0.86 }}
              >
                <AnimatePresence>
                  {!blown.has(i) && (
                    <motion.div
                      exit={{ scale: 0, opacity: 0 }}
                      style={{ width: 6, height: 8, background: '#FFD700', borderRadius: '50% 50% 0 0', marginBottom: 1, boxShadow: '0 0 8px #FFD700,0 0 16px #FFD700', filter: 'blur(0.5px)' }}
                      animate={{ opacity: [0.7, 1, 0.7], scale: [0.9, 1.1, 0.9], y: [0, -2, 0] }}
                      transition={{ duration: 0.35 + Math.random() * 0.3, repeat: Infinity }}
                    />
                  )}
                </AnimatePresence>
                <motion.div
                  style={{ width: 6, height: 20, background: ['#FF4DA6', '#7C3AED', '#64FFDA', '#FFD700'][i % 4], borderRadius: '3px 3px 0 0' }}
                  animate={autoBlowing ? { opacity: [1, 0.7, 1], scaleY: [1, 1.04, 1] } : {}}
                  transition={{ duration: 0.6 + (i % 3) * 0.08, repeat: Infinity }}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            style={{ width: 300, position: 'relative' }}
            animate={autoBlowing ? { y: [0, -3, 0], scale: [1, 1.01, 1] } : {}} 
            transition={{ duration: 1.1, repeat: Infinity }}
          >
            <div style={{ height: 66, background: 'linear-gradient(135deg,#FF4DA6,#EC4899)', borderRadius: '14px 14px 0 0', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 32px rgba(255,77,166,0.4)' }}>
              <span style={{ fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.24em', color: '#fff' }}>Happy Birthday!</span>
            </div>
            <div style={{ height: 76, background: 'linear-gradient(135deg,#7C3AED,#5B21B6)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 22px rgba(124,58,237,0.4)' }}>
              <span style={{ fontSize: 24 }}>💖🌹💖</span>
            </div>
            <div style={{ height: 88, background: 'linear-gradient(135deg,#FF8C00,#FFD700)', borderRadius: '0 0 14px 14px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 34px rgba(255,215,0,0.4)' }}>
              <span style={{ fontFamily: "'Dancing Script',cursive", fontSize: 19, color: '#fff' }}>With All My Love ❤️</span>
            </div>
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!wishMade ? (
            <motion.div key="wish" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 22, color: 'rgba(255,255,255,0.78)', marginBottom: 24, lineHeight: 1.5 }}>
                Close your eyes 👁️ and make a wish before blowing the candles!
              </p>
              <motion.button
                onClick={makeWish}
                className="btn-primary"
                style={{ cursor: 'none', fontFamily: "'Cinzel',serif", letterSpacing: '0.2em', padding: '12px 24px' }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 28px rgba(255,215,0,0.24)' }}
                whileTap={{ scale: 0.95 }}
              >
                🎂 Make a Wish & Blow!
              </motion.button>
            </motion.div>
          ) : allOut ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 150, damping: 16 }} style={{ padding: '0 10px' }}>
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 30, color: '#FFD700', textShadow: '0 0 14px rgba(255,215,0,0.35)' }}>
                🎉 Happy 22nd Birthday! 🎉
              </p>
              <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 12, lineHeight: 1.8 }}>
                May every wish your heart holds come true, and may this year be filled with joy, laughter, and gentle magic. 🌟
                My love for you is endless, and I hope this little surprise brings a smile to your face and warmth to your heart. 💖
                Thank you for being the most wonderful part of my life. Here's to many more birthdays together! 🥂
              </p>
            </motion.div>
          ) : (
            <motion.div key="blowing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: 14, color: 'rgba(255,255,255,0.58)', letterSpacing: '0.2em', marginTop: 8 }}>
                The candles are glowing... ({blown.size}/{CANDLES})
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
