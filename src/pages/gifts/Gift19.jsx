import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import { Mic } from 'lucide-react'

const VOICE_NOTES = [
  { title: 'The Day We Met', desc: 'A memory from our very first real conversation, the one that made my heart feel instantly at home.', duration: '1:23', color: '#FF4DA6' },
  { title: 'I Miss You', desc: 'The words I say every time you are not around, because your presence is a feeling I carry everywhere.', duration: '0:58', color: '#7C3AED' },
  { title: 'Goodnight Message', desc: 'Every night, this is what I feel — soft, deep, and full of love before I sleep.', duration: '2:10', color: '#64FFDA' },
  { title: 'Our Favorite Joke', desc: 'The one that always makes us both laugh and reminds me how light love can feel.', duration: '0:45', color: '#FFD700' },
  { title: 'Happy Birthday!', desc: 'My voice saying the most important thing today: you are deeply loved and celebrated.', duration: '1:45', color: '#EC4899' },
  { title: 'Promise of Forever', desc: 'A little reminder of the promise I made to you, and the one I will keep for all our days.', duration: '1:12', color: '#3B82F6' },
]

export default function Gift19() {
  return (
    <GiftPageBase id={19} title="Voice Memories" emoji="🎙️" theme={{ color: '#DC2626', glow: 'rgba(220,38,38,0.12)' }}>
      <div style={{ width: '100%', maxWidth: 960, margin: '0 auto', padding: '20px 8px 40px' }}>
        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: 'rgba(255,255,255,0.74)', textAlign: 'center', marginBottom: 34, lineHeight: 1.6 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          My voice, my heart, and every little memory I want to keep for you 🎙️
        </motion.p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 620, margin: '0 auto', padding: '0 6px' }}>
          {VOICE_NOTES.map((note, i) => (
            <motion.div
              key={i}
              className="glass-pink rounded-3xl p-5"
              style={{ border: `1px solid ${note.color}33`, cursor: 'none', boxShadow: `0 0 0 transparent` }}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 + 0.4 }}
              whileHover={{ scale: 1.02, y: -3, boxShadow: `0 10px 28px ${note.color}22` }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: '50%', background: `linear-gradient(135deg,${note.color},${note.color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 16px ${note.color}55`, flexShrink: 0 }}>
                  <Mic size={18} color="#fff" />
                </div>
                <div style={{ flex: 1, display: 'flex', gap: 2, alignItems: 'flex-end', height: 34 }}>
                  {Array.from({ length: 20 }).map((_, j) => (
                    <motion.div
                      key={j}
                      style={{ flex: 1, background: note.color, borderRadius: 2, opacity: 0.7 }}
                      animate={{ height: [4, 8 + Math.random() * 16, 4] }}
                      transition={{ duration: 0.5 + Math.random() * 0.5, repeat: Infinity, delay: j * 0.04 + i * 0.1 }}
                    />
                  ))}
                </div>
                <span style={{ fontFamily: "'Cinzel',serif", fontSize: 11, color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}>{note.duration}</span>
              </div>
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: 13, fontWeight: 700, color: note.color, marginTop: 10 }}>{note.title}</p>
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 15, color: 'rgba(255,255,255,0.68)', marginTop: 4, lineHeight: 1.6 }}>{note.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-pink p-8 rounded-[30px] max-w-lg mx-auto mt-10 text-center"
          style={{ border: '1px solid rgba(220,38,38,0.3)', boxShadow: '0 0 28px rgba(220,38,38,0.12)', padding: '28px 24px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#FF4DA6', marginBottom: 8 }}>Preserving Moments Forever 🎙️</p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 1.8 }}>
            Out of all the sounds in the world, yours is the one I want to hear forever — soft, warm, and full of love.
          </p>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
