import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const messages = [
  { title: 'Warmth', text: 'A soft embrace for the days when you need comfort the most.' },
  { title: 'Safety', text: 'A reminder that you are always held, cherished, and never alone.' },
  { title: 'Love', text: 'A little piece of my heart wrapped in the gentlest, kindest hug.' },
]

export default function Gift16() {
  const [hugged, setHugged] = useState(false)
  const [pulse, setPulse] = useState(0)

  const handleHug = () => {
    setHugged(true)
    setPulse((value) => value + 1)
    window.setTimeout(() => setHugged(false), 2200)
  }

  const displayedMessages = useMemo(() => messages, [])

  return (
    <GiftPageBase id={16} title="Teddy Bear" emoji="🧸" theme={{ color: '#B45309', glow: 'rgba(180,83,9,0.12)' }}>
      <div className="text-center" style={{ width: '100%' }}>
        <motion.p
          style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: 18, color: 'rgba(255,255,255,0.76)', maxWidth: 560, margin: '0 auto 30px', lineHeight: 1.8 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          This teddy carries all the warmth, comfort, and love I wish I could give you in person. Every time you hold it, I hope it feels like a soft, loving embrace from me.
        </motion.p>

        <motion.div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <motion.button
            onClick={handleHug}
            style={{ background: 'none', border: 'none', cursor: 'none' }}
            whileTap={{ scale: 0.86, rotate: -5 }}
          >
            <motion.div
              key={pulse}
              style={{ fontSize: 'clamp(86px, 20vw, 162px)', display: 'block', filter: 'drop-shadow(0 0 24px rgba(180,83,9,0.6))' }}
              animate={{
                y: [0, -14, 0],
                rotate: hugged ? [-6, 6, -3, 3, 0] : [0, 3, -3, 0],
                scale: hugged ? [1, 1.16, 0.95, 1.08, 1] : [1, 1.02, 1],
              }}
              transition={{ duration: hugged ? 0.7 : 3, repeat: hugged ? 0 : Infinity, ease: 'easeInOut' }}
            >
              🧸
            </motion.div>
          </motion.button>

          <AnimatePresence mode="wait">
            {hugged ? (
              <motion.div
                key="hugged"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 26, color: '#FFD700', textShadow: '0 0 12px rgba(255,215,0,0.35)' }}>
                  Sending you a warm hug! 🤗❤️
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="prompt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 16, color: 'rgba(255,255,255,0.6)' }}>
                  Tap the teddy for a virtual cuddle.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%', maxWidth: 760 }}>
            {displayedMessages.map((item, index) => (
              <motion.div
                key={item.title}
                className="glass-pink rounded-2xl p-4"
                style={{ border: '1px solid rgba(180,83,9,0.24)' }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75 + index * 0.12 }}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                <p style={{ fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: '0.16em', color: '#FFD700', marginBottom: 8 }}>
                  {item.title}
                </p>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="glass-pink p-6 rounded-[28px] max-w-xl"
            style={{ border: '1px solid rgba(180,83,9,0.3)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
          >
            <p style={{ fontFamily: "'Cinzel',serif", fontSize: 13, color: '#B45309', letterSpacing: '0.1em', marginBottom: 8 }}>
              A Message With This Hug
            </p>
            <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.84)', fontSize: 15, lineHeight: 1.75 }}>
              On your 22nd birthday, may this teddy be a reminder that no matter where I am, my love holds you close. You are always safe, always cherished, and always deeply loved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
