import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const TIMELINE = [
  { date: 'Day 1', title: 'The Beginning', desc: 'The day our story started — when I first saw you and felt the universe pause for a second.', emoji: '🌟', color: '#FF4DA6' },
  { date: 'Month 1', title: 'First Real Conversation', desc: 'We talked for hours and I realized your heart is one of the rarest, most beautiful things I have ever known.', emoji: '💬', color: '#7C3AED' },
  { date: 'Month 2', title: 'First Smile', desc: 'The first time you smiled at me, everything in me softened and I knew I was already falling.', emoji: '😊', color: '#64FFDA' },
  { date: 'Month 3', title: 'First Adventure', desc: 'Our first little adventure together — every moment felt brighter because you were beside me.', emoji: '✈️', color: '#64FFDA' },
  { date: 'Month 6', title: 'I Knew It Was You', desc: 'I looked at you and knew this was not just a feeling — this was the beginning of forever.', emoji: '💖', color: '#EC4899' },
  { date: 'Month 9', title: 'First Promise', desc: 'We made a promise to stay, to grow, and to be each other’s safe place through every season.', emoji: '🤝', color: '#FFD700' },
  { date: 'Year 1', title: 'Our Anniversary', desc: 'One year of laughter, tenderness, and countless tiny moments that became our home.', emoji: '🎊', color: '#FFD700' },
  { date: 'Year 2', title: 'Deeper Love', desc: 'Two years of trust, softness, and love that keeps becoming richer with every passing day.', emoji: '❤️', color: '#FF4DA6' },
  { date: 'Today', title: 'Your 22nd Birthday', desc: 'And here we are — still choosing each other, still glowing together, and still writing forever.', emoji: '🎂', color: '#FF4DA6' },
]

export default function Gift9() {
  return (
    <GiftPageBase id={9} title="Our Timeline" emoji="⏰" theme={{ color: '#FF4DA6', glow: 'rgba(255,77,166,0.12)' }}>
      <div style={{ width: '100%', maxWidth: 860, margin: '0 auto' }}>
        <motion.div
          className="glass-pink rounded-3xl p-6 mb-8"
          style={{ border: '1px solid rgba(255,77,166,0.25)' }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#FFD700' }}>A love story written in little moments</p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.78)', marginTop: 8, lineHeight: 1.8 }}>
            Every chapter of us has been beautiful, and every memory has brought us closer. This timeline is a little map of how deeply you have become part of my heart.
          </p>
        </motion.div>

        <div style={{ position: 'relative', maxWidth: 720, margin: '0 auto' }}>
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: 'linear-gradient(#FF4DA6, #7C3AED, #64FFDA)', transform: 'translateX(-50%)', zIndex: 0 }} />

          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              style={{
                display: 'flex',
                flexDirection: i % 2 === 0 ? 'row' : 'row-reverse',
                gap: 24,
                alignItems: 'center',
                marginBottom: 48,
                position: 'relative',
                zIndex: 1,
              }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -70 : 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 + 0.35, type: 'spring', stiffness: 110 }}
            >
              <motion.div
                className="glass-pink p-5 rounded-2xl flex-1"
                style={{ border: `1px solid ${item.color}33`, maxWidth: '45%', boxShadow: `0 0 20px ${item.color}22`, backdropFilter: 'blur(8px)' }}
                whileHover={{ scale: 1.02, y: -3, boxShadow: `0 10px 30px ${item.color}30` }}
              >
                <p style={{ fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: '0.3em', color: item.color, marginBottom: 4 }}>{item.date}</p>
                <p style={{ fontFamily: "'Cinzel',serif", fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{item.title}</p>
                <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: 13, color: 'rgba(255,255,255,0.72)', lineHeight: 1.6 }}>{item.desc}</p>
              </motion.div>

              <motion.div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${item.color}, ${item.color}88)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 20px ${item.color}55`,
                  flexShrink: 0,
                  border: `2px solid ${item.color}`,
                }}
                animate={{ scale: [1, 1.2, 1], rotate: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
              >
                <span style={{ fontSize: 18 }}>{item.emoji}</span>
              </motion.div>

              <div style={{ flex: 1, maxWidth: '45%' }} />
            </motion.div>
          ))}
        </div>
      </div>
    </GiftPageBase>
  )
}
