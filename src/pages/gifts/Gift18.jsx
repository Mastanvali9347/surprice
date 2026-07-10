import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const PLANS = [
  { emoji: '🏠', title: 'Our Home', desc: 'A cozy place that feels like forever — where we build our life together and fill every corner with warmth.', year: 'Year 1-2', color: '#64FFDA' },
  { emoji: '✈️', title: 'World Tour', desc: 'At least 10 countries together, with sunsets, laughter, and memories in every new place.', year: 'Year 2-3', color: '#3B82F6' },
  { emoji: '🎓', title: 'Our Dreams', desc: 'Supporting each other through every achievement, every milestone, and every brave new step.', year: 'Ongoing', color: '#FFD700' },
  { emoji: '🌻', title: 'Our Garden', desc: 'Growing flowers, memories, and a future that blooms brighter with every season.', year: 'Year 3', color: '#059669' },
  { emoji: '🐾', title: 'Our Pets', desc: 'A puppy, a little chaos, and a home full of joy, playfulness, and love.', year: 'Year 2', color: '#B45309' },
  { emoji: '💑', title: 'Forever', desc: 'Growing old together, laughing louder, loving deeper, and choosing each other every day.', year: 'Always', color: '#FF4DA6' },
  { emoji: '🗺️', title: 'Our Adventures', desc: 'Exploring new places, trying new things, and making every day an adventure worth remembering.', year: 'Ongoing', color: '#7C3AED' },
  { emoji: '🎨', title: 'Our Art', desc: 'Creating, painting, and making our own little world of colors, imagination, and beauty.', year: 'Year 4', color: '#EC4899' },
]

export default function Gift18() {
  return (
    <GiftPageBase id={18} title="Future Plans" emoji="🗺️" theme={{ color: '#0891B2', glow: 'rgba(8,145,178,0.12)' }}>
      <div style={{ width: '100%', maxWidth: 1080, margin: '0 auto', padding: '20px 6px 40px' }}>
        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: 'rgba(255,255,255,0.74)', textAlign: 'center', marginBottom: 34, lineHeight: 1.6 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Dreams we’ll make real together 🗺️✨
        </motion.p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 18, padding: '0 6px' }}>
          {PLANS.map((plan, i) => (
            <motion.div
              key={i}
              className="glass rounded-3xl p-6"
              style={{ border: `1px solid ${plan.color}33`, cursor: 'none', boxShadow: `0 0 0 transparent`, minHeight: 220 }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.35 }}
              whileHover={{ scale: 1.03, y: -4, boxShadow: `0 12px 30px ${plan.color}22` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <motion.span
                  style={{ fontSize: 38, filter: `drop-shadow(0 0 8px ${plan.color})` }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.1, repeat: Infinity, delay: i * 0.28, ease: 'easeInOut' }}
                >
                  {plan.emoji}
                </motion.span>
                <span style={{ fontFamily: "'Cinzel',serif", fontSize: 9, color: plan.color, letterSpacing: '0.2em', background: `${plan.color}22`, padding: '4px 9px', borderRadius: 999, border: `1px solid ${plan.color}44` }}>
                  {plan.year}
                </span>
              </div>
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: 14, fontWeight: 700, color: plan.color, marginBottom: 8 }}>{plan.title}</p>
              <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.76)', lineHeight: 1.65 }}>{plan.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-pink p-8 rounded-[30px] max-w-xl mx-auto mt-12 text-center"
          style={{ border: '1px solid rgba(8,145,178,0.3)', boxShadow: '0 0 30px rgba(8,145,178,0.12)', padding: '28px 24px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#64FFDA', marginBottom: 10 }}>A Promise 💙</p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.84)', fontSize: 16, lineHeight: 1.8 }}>
            Every one of these futures, I want to live with you. Not because I have to, but because with you, every moment feels like magic and every dream becomes brighter.
          </p>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
