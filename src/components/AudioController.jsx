import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { VolumeX, Volume2 } from 'lucide-react'
import './AudioController.css'

export default function AudioController({ audioSrc, autoPlay = true }) {
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.4)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!audioSrc) return
    const audio = new Audio(audioSrc)
    audio.loop = true
    audio.volume = volume
    audioRef.current = audio

    const handlePlayState = () => setIsPlaying(true)
    const handlePauseState = () => setIsPlaying(false)

    audio.addEventListener('play', handlePlayState)
    audio.addEventListener('pause', handlePauseState)

    if (autoPlay) {
      const tryPlay = () => {
        audio.play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      }
      document.addEventListener('click', tryPlay, { once: true })
      tryPlay()
    }

    return () => {
      audio.removeEventListener('play', handlePlayState)
      audio.removeEventListener('pause', handlePauseState)
      audio.pause()
      audio.src = ''
    }
  }, [audioSrc])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted
      audioRef.current.volume = volume
      
      // If unmuting & current volume > 0, check if we can play
      if (!muted && volume > 0) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      } else if (muted || volume === 0) {
        setIsPlaying(false)
      }
    }
  }, [muted, volume])

  const toggleMute = (e) => {
    e.stopPropagation()
    setMuted(m => !m)
  }

  const handleVolumeChange = (e) => {
    e.stopPropagation()
    const val = parseFloat(e.target.value)
    setVolume(val)
    if (val > 0) {
      setMuted(false)
    }
  }

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-999 glass-pink audio-controller-wrap"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2, type: 'spring', stiffness: 100 }}
      style={{ border: '1px solid rgba(255, 77, 166, 0.4)' }}
    >
      {/* Audio Visualizer Equalizer */}
      <div 
        className={`audio-visualizer ${(!isPlaying || muted || volume === 0) ? 'is-paused' : ''}`}
        title={isPlaying ? 'Music playing' : 'Music quiet'}
      >
        <div className="visualizer-bar" />
        <div className="visualizer-bar" />
        <div className="visualizer-bar" />
        <div className="visualizer-bar" />
      </div>

      {/* Slide-out Volume Slider */}
      <div className="volume-slider-container">
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={muted ? 0 : volume}
          onChange={handleVolumeChange}
          onMouseDown={(e) => e.stopPropagation()}
          className="volume-slider-bar"
        />
      </div>

      {/* Toggle Button */}
      <motion.button
        onClick={toggleMute}
        className="p-2.5 rounded-full flex items-center justify-center"
        style={{ cursor: 'none', background: 'transparent', border: 'none' }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {muted || volume === 0 ? (
            <motion.span 
              key="muted" 
              initial={{ rotate: -90, opacity: 0 }} 
              animate={{ rotate: 0, opacity: 1 }} 
              exit={{ rotate: 90, opacity: 0 }}
              className="flex items-center"
            >
              <VolumeX size={18} color="#FF4DA6" />
            </motion.span>
          ) : (
            <motion.span 
              key="unmuted" 
              initial={{ rotate: -90, opacity: 0 }} 
              animate={{ rotate: 0, opacity: 1 }} 
              exit={{ rotate: 90, opacity: 0 }}
              className="flex items-center"
            >
              <Volume2 size={18} color="#FF4DA6" style={{ filter: 'drop-shadow(0 0 6px #FF4DA6)' }} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}
