import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import { Mail } from 'lucide-react'

const LETTER = `My Dearest Love,

On this magical 22nd birthday, I want you to know just how much you mean to me. Every single day with you feels like a gift — your laughter lights up my world, your smile is my favorite sight, and your love is the greatest treasure I've ever known.

You are extraordinary in every way. The way you see the world, the kindness in your heart, the strength in your spirit — these things make me fall deeper in love with you every single day.

22 years of you existing in this world has made it infinitely more beautiful. I am so grateful that our paths crossed, that fate brought us together, and that I get to call you mine.

Here's to celebrating you today, tomorrow, and every day after. You deserve all the love in the universe and so much more.

Forever yours,
With all my love ❤️`

export default function Gift2() {
  const [open, setOpen] = useState(false)

  return (
    <GiftPageBase id={2} title="Love Letter" emoji="💌" theme={{ color: '#7C3AED', glow: 'rgba(124,58,237,0.15)' }}>
      <div className="gift-page-stack">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.div
              key="envelope"
              className="gift-page-box"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{ filter: 'drop-shadow(0 0 30px #7C3AED)' }}
              >
                <Mail size={120} color="#7C3AED" strokeWidth={1} />
              </motion.div>
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 22, color: 'rgba(255,255,255,0.7)' }}>
                A letter sealed with love awaits you...
              </p>
              <motion.button
                onClick={() => setOpen(true)}
                className="btn-primary gift-page-pill"
                style={{ cursor: 'none', fontFamily: "'Cinzel',serif", letterSpacing: '0.2em' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                💌 Open Letter
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, rotateX: 90, y: 50 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 100 }}
              className="gift-page-box"
              style={{ maxWidth: 760, textAlign: 'left' }}
              style={{ border: '1px solid rgba(124,58,237,0.4)', boxShadow: '0 0 40px rgba(124,58,237,0.2)' }}
            >
              <p style={{ whiteSpace: 'pre-line', fontFamily: "'Playfair Display',serif", fontSize: 'clamp(14px,2vw,17px)', lineHeight: 2, color: 'rgba(255,255,255,0.9)', fontStyle: 'italic' }}>
                {LETTER}
              </p>
              <div style={{ marginTop: 24, textAlign: 'center' }}>
                <span style={{ fontSize: 32 }}>💌❤️🌹</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
