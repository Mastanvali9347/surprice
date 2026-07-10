import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import StarField from './StarField'
import FloatingHearts from './FloatingHearts'
import RainEffect from './RainEffect'
import ThreeDText from './ThreeDText'
import { ArrowLeft, Home } from 'lucide-react'
import './GiftPageBase.css'
import '../pages/gifts/GiftPages.css'

export default function GiftPageBase({ id, title, emoji, theme, children }) {
  const navigate = useNavigate()

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--spotlight-x', `${x}px`)
    e.currentTarget.style.setProperty('--spotlight-y', `${y}px`)
  }

  // Create an custom style configuration for ambient glow based on theme properties
  const customGlowStyle = {
    background: `radial-gradient(ellipse 70% 50% at 50% 30%, ${theme?.glow || 'rgba(255, 77, 166, 0.15)'}, transparent)`,
  }

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#050816' }}>
      {/* Dynamic StarField */}
      <StarField count={150} />
      
      {/* Advanced Aurora Ambient Layer */}
      <div className="aurora-vfx" style={customGlowStyle} />
      
      {/* Decorative film grain for high end cinematic filter */}
      <div className="film-grain" />
      <RainEffect count={70} intensity="medium" />

      {/* Cinematic Edge vignette */}
      <div className="cinematic-vignette" />
      
      {/* Ambient background hearts floating */}
      <FloatingHearts count={6} />

      {/* Navigation Header */}
      <div className="fixed top-6 left-6 right-6 flex justify-between items-center z-50">
        <motion.button
          onClick={() => navigate('/gifts')}
          className="glass-pink px-4 py-2 rounded-full flex items-center gap-2"
          style={{ cursor: 'none', border: '1px solid rgba(255,77,166,0.3)', color: '#FF4DA6', fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.1em' }}
          whileHover={{ scale: 1.05, background: 'rgba(255,77,166,0.15)', boxShadow: '0 0 15px rgba(255,77,166,0.2)' }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={16} />
          All Gifts
        </motion.button>

        <div className="glass-pink px-4 py-2 rounded-full" style={{ border: '1px solid rgba(255,77,166,0.3)' }}>
          <span style={{ fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: '0.3em', color: '#FF4DA6' }}>
            GIFT {String(id).padStart(2, '0')} / 22
          </span>
        </div>

        <motion.button
          onClick={() => navigate('/home')}
          className="glass-pink px-4 py-2 rounded-full flex items-center justify-center"
          style={{ cursor: 'none', border: '1px solid rgba(255,77,166,0.3)', color: '#FF4DA6' }}
          whileHover={{ scale: 1.05, background: 'rgba(255,77,166,0.15)', boxShadow: '0 0 15px rgba(255,77,166,0.2)' }}
          whileTap={{ scale: 0.95 }}
        >
          <Home size={16} />
        </motion.button>
      </div>

      {/* Page Header elements */}
      <div className="relative z-10 pt-28 pb-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 12 }}
        >
          <span 
            className="emoji-glare"
            style={{ 
              fontSize: 'clamp(48px,10vw,100px)', 
              '--glow-color': theme?.color || '#FF4DA6'
            }}
          >
            {emoji}
          </span>
        </motion.div>

        <motion.h1
          style={{ fontFamily: "'Cinzel',serif", fontSize: 'clamp(24px,5vw,56px)', fontWeight: 900 }}
          className="gradient-text-pink pt-4"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: 'easeOut' }}
        >
          <ThreeDText color={theme?.color || '#FF4DA6'}>{title}</ThreeDText>
        </motion.h1>
      </div>

      {/* Card Content containing Gift Items */}
      <motion.div
        className="relative z-10 flex min-h-[calc(100vh-12rem)] w-full items-center justify-center mx-auto px-2 sm:px-4 md:px-6 pb-28 pt-4"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.8, ease: 'easeOut' }}
      >
        <div 
          className="interactive-glass-card gift-page-card p-4 sm:p-6 md:p-8 lg:p-10"
          onMouseMove={handleCardMouseMove}
        >
          <div className="gift-page-shell w-full">
            <div className="gift-page-content w-full">
              {children}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation slider button overlay */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-50">
        {id > 1 && (
          <motion.button
            onClick={() => navigate(`/gift/${id - 1}`)}
            className="glass-pink px-6 py-3 rounded-full"
            style={{ cursor: 'none', border: '1px solid rgba(255,77,166,0.3)', fontFamily: "'Cinzel',serif", fontSize: 12, color: '#FF4DA6', letterSpacing: '0.15em' }}
            whileHover={{ scale: 1.05, background: 'rgba(255,77,166,0.12)' }}
            whileTap={{ scale: 0.95 }}
          >
            ← Previous
          </motion.button>
        )}
        {id < 22 && (
          <motion.button
            onClick={() => navigate(`/gift/${id + 1}`)}
            className="btn-primary"
            style={{ cursor: 'none', fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.15em', padding: '12px 30px' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Next Gift →
          </motion.button>
        )}
        {id === 22 && (
          <motion.button
            onClick={() => navigate('/finale')}
            className="btn-primary"
            style={{ cursor: 'none', fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.15em', padding: '12px 30px' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ✨ Grand Finale ✨
          </motion.button>
        )}
      </div>
    </div>
  )
}
