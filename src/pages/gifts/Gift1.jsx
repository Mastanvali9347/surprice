import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const roses = ['🌹','🌺','🌸','🥀','🌷','🪷','💐']

export default function Gift1() {
  return (
    <GiftPageBase id={1} title="Rose Garden" emoji="🌹" theme={{ color: '#FF4DA6', glow: 'rgba(255,77,166,0.15)' }}>
      <div className="gift-page-stack">
        <motion.div className="gift-page-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <motion.p
            style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(16px,2.5vw,22px)', fontStyle: 'italic', color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, maxWidth: 680, margin: '0 auto' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          >
            "Every rose in this garden blooms for you. Each petal holds a memory, each thorn tells the story of how much I care. This garden of love was planted the moment I met you."
          </motion.p>
        </motion.div>

        {/* Animated Rose Garden */}
        <div style={{ position: 'relative', height: 300, width: '100%', margin: '1rem 0 0' }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.span
              key={i}
              style={{
                position: 'absolute',
                fontSize: Math.random() * 24 + 16,
                left: `${(i % 10) * 10 + Math.random() * 5}%`,
                bottom: `${Math.floor(i / 10) * 33 + Math.random() * 20}%`,
                filter: 'drop-shadow(0 0 8px #FF4DA6)',
              }}
              animate={{ y: [0, -12, 0], rotate: [0, Math.random() * 10 - 5, 0] }}
              transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2, ease: 'easeInOut' }}
            >
              {roses[i % roses.length]}
            </motion.span>
          ))}
        </div>

        {/* Love message */}
        <motion.div
          className="gift-page-box"
          style={{ border: '1px solid rgba(255,77,166,0.3)', maxWidth: 620 }}
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#FF4DA6', marginBottom: 8 }}>
            For you, my love 🌹
          </p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.7 }}>
            "A single rose can be my garden; a single friend, my world."
            <br />— Leo Buscaglia
          </p>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
