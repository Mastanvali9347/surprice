import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import StarField from '../components/StarField'
import FloatingHearts from '../components/FloatingHearts'
import RainEffect from '../components/RainEffect'
import ThreeDText from '../components/ThreeDText'
import './GiftDashboard.css'

const GIFTS = [
  { id: 1, emoji: '🌹', title: 'Rose Garden', desc: 'A garden just for you', color: ['#FF4DA6', '#FF0066'] },
  { id: 2, emoji: '💌', title: 'Love Letter', desc: 'Words from my heart', color: ['#7C3AED', '#5B21B6'] },
  { id: 3, emoji: '🎵', title: 'Favorite Song', desc: 'Our melody', color: ['#EC4899', '#DB2777'] },
  { id: 4, emoji: '📸', title: 'Photo Gallery', desc: 'Our memories', color: ['#2563EB', '#1D4ED8'] },
  { id: 5, emoji: '🎬', title: 'Birthday Video', desc: 'Watch & feel', color: ['#DC2626', '#B91C1C'] },
  { id: 6, emoji: '✈️', title: 'Travel Dreams', desc: 'Adventures ahead', color: ['#059669', '#047857'] },
  { id: 7, emoji: '🌸', title: 'Flower Garden', desc: 'Blooming for you', color: ['#EC4899', '#F472B6'] },
  { id: 8, emoji: '⭐', title: 'Star Map', desc: 'Written in stars', color: ['#7C3AED', '#8B5CF6'] },
  { id: 9, emoji: '⏰', title: 'Our Timeline', desc: 'Our beautiful story', color: ['#FF4DA6', '#7C3AED'] },
  { id: 10, emoji: '🎁', title: 'Surprise Box', desc: 'Open with love', color: ['#FFD700', '#FFA500'] },
  { id: 11, emoji: '💝', title: '100 Reasons', desc: 'Why I love you', color: ['#FF4DA6', '#EC4899'] },
  { id: 12, emoji: '🧩', title: 'Memory Puzzle', desc: 'Piece by piece', color: ['#2563EB', '#7C3AED'] },
  { id: 13, emoji: '🌳', title: 'Wish Tree', desc: 'Make a wish', color: ['#059669', '#10B981'] },
  { id: 14, emoji: '🎆', title: 'Fireworks', desc: 'Celebrate you!', color: ['#DC2626', '#FFD700'] },
  { id: 15, emoji: '🌌', title: 'Galaxy Journey', desc: 'Across the stars', color: ['#4C1D95', '#7C3AED'] },
  { id: 16, emoji: '🧸', title: 'Teddy Bear', desc: 'Warm hugs', color: ['#92400E', '#B45309'] },
  { id: 17, emoji: '🦋', title: 'Butterfly Garden', desc: 'Free and beautiful', color: ['#7C3AED', '#A855F7'] },
  { id: 18, emoji: '🗺️', title: 'Future Plans', desc: 'Our tomorrow', color: ['#0891B2', '#0E7490'] },
  { id: 19, emoji: '🎙️', title: 'Voice Memories', desc: 'Hear my heart', color: ['#7F1D1D', '#DC2626'] },
  { id: 20, emoji: '🎂', title: 'Birthday Cake', desc: 'Blow a wish', color: ['#F59E0B', '#D97706'] },
  { id: 21, emoji: '💍', title: 'Promise Ring', desc: 'Forever yours', color: ['#FFD700', '#FF4DA6'] },
  { id: 22, emoji: '🏆', title: 'Grand Finale', desc: 'The ultimate gift', color: ['#FF4DA6', '#FFD700'] },
]

function GiftCard({ gift, index, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="gift-card-shell"
      initial={{ opacity: 0, y: 60, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 120 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(gift.id)}
      whileTap={{ scale: 0.95 }}
    >
      <div
        className="gift-card-surface"
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${gift.color[0]}22, ${gift.color[1]}33)`
            : 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(16px)',
          border: hovered
            ? `1px solid ${gift.color[0]}66`
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: hovered ? `0 0 30px ${gift.color[0]}33, 0 20px 40px rgba(0,0,0,0.4)` : '0 4px 20px rgba(0,0,0,0.3)',
          cursor: 'none',
        }}
      >
        {/* Shimmer overlay */}
        {hovered && (
          <motion.div
            className="shimmer"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', borderRadius: 20 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}

        {/* Number badge */}
        <div className="gift-card-badge" style={{ color: gift.color[0] }}>
          #{String(gift.id).padStart(2, '0')}
        </div>

        {/* Emoji */}
        <motion.span
          className="gift-card-emoji"
          style={{ fontSize: 'clamp(24px,4vw,40px)', filter: `drop-shadow(0 0 10px ${gift.color[0]})` }}
          animate={hovered ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
          transition={{ duration: 0.6 }}
        >
          {gift.emoji}
        </motion.span>

        {/* Title */}
        <p style={{
          fontFamily: "'Cinzel',serif",
          fontSize: 'clamp(10px,1.5vw,13px)',
          fontWeight: 600,
          letterSpacing: '0.1em',
          color: hovered ? gift.color[0] : '#fff',
          transition: 'color 0.3s',
        }}>
          {gift.title}
        </p>

        {/* Desc */}
        <AnimatePresence>
          {hovered && (
            <motion.p
              style={{ fontFamily: "'Dancing Script',cursive", fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.3 }}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
            >
              {gift.desc}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Hover border gradient */}
        {hovered && (
          <div style={{
            position: 'absolute', inset: -1, borderRadius: 21,
            background: `linear-gradient(135deg, ${gift.color[0]}, ${gift.color[1]}, ${gift.color[0]})`,
            zIndex: -1,
          }} />
        )}
      </div>
    </motion.div>
  )
}

export default function GiftDashboard() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  const handleGiftClick = (id) => {
    setSelected(id)
    setTimeout(() => navigate(`/gift/${id}`), 400)
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#050816' }}>
      <StarField count={200} />
      <div className="aurora" />
      <FloatingHearts count={10} />
      <RainEffect count={100} intensity="medium" />

      <div className="gift-dashboard-shell relative z-10 px-4 py-16 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            style={{ fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.5em', color: '#FF4DA6', marginBottom: 12 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✦ YOUR SPECIAL GIFTS ✦
          </motion.p>
          <h1 style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(28px,6vw,72px)', fontWeight: 900 }}>
            <ThreeDText className="gradient-text-pink" color="#FF4DA6">22 Gifts</ThreeDText>{' '}
            <span style={{ color: '#fff' }}>of</span>{' '}
            <ThreeDText className="gradient-text-gold" color="#FFD700">Love</ThreeDText>
          </h1>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.6)', marginTop: 12, fontSize: 18 }}>
            Each one made with every heartbeat for you ❤️
          </p>
        </motion.div>

        {/* Gift Grid */}
        <div className="gift-grid">
          {GIFTS.map((gift, i) => (
            <GiftCard key={gift.id} gift={gift} index={i} onClick={handleGiftClick} />
          ))}
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 20, color: 'rgba(255,255,255,0.4)' }}>
            Made with ❤️ for your most special day
          </p>
        </motion.div>
      </div>
    </div>
  )
}
