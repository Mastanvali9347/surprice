import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const starNotes = [
  { 
    title: 'First Spark', 
    constellation: 'Amor Stellaris',
    date: 'June 15, 2023',
    text: 'The night our worlds met, the sky lit up just for us.',
    significance: 'The moment everything changed forever',
    emoji: '💫'
  },
  { 
    title: 'Golden Promise', 
    constellation: 'Desiderium Aeternum',
    date: 'Every Wish',
    text: 'Every wish I make still ends with your name in the stars.',
    significance: 'Our hopes written across the cosmos',
    emoji: '⭐'
  },
  { 
    title: 'Forever Orbit', 
    constellation: 'Cor Perpetuum',
    date: 'All Eternity',
    text: 'No matter how far life takes us, my heart keeps returning to you.',
    significance: 'A love that defies distance and time',
    emoji: '✨'
  },
  { 
    title: 'Celestial Dance', 
    constellation: 'Choreus Caelestis',
    date: 'Every Night',
    text: 'Together we waltz through the cosmos, creating constellations of our own.',
    significance: 'Moving in perfect harmony through life',
    emoji: '🌟'
  },
  { 
    title: 'Cosmic Echo', 
    constellation: 'Umbra Amore',
    date: 'In Every Moment',
    text: 'Your light reflects in every star, illuminating my darkest nights.',
    significance: 'You are my guiding light',
    emoji: '💝'
  },
  { 
    title: 'Stellar Bond', 
    constellation: 'Vinculum Sidereum',
    date: 'Forevermore',
    text: 'Our souls are connected by an invisible thread spun from stardust.',
    significance: 'Intertwined across the universe',
    emoji: '🌠'
  },
]

// Particle component for star burst effect
function StarParticle({ color, delay }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0, x:0, y:0 }}
      animate={{ opacity:1, scale:1, x:Math.random()*70-35, y:-100 }}
      exit={{ opacity:0, scale:0 }}
      transition={{ delay, duration:1.2 }}
      style={{
        position:'absolute',
        width:5,
        height:5,
        borderRadius:'50%',
        background:color,
        boxShadow:`0 0 12px ${color}`,
      }}
    />
  )
}

function StarCard({ note, index }) {
  const [hovered, setHovered] = useState(false)
  const [revealed, setRevealed] = useState(false)

  return (
    <motion.div
      initial={{ opacity:0, scale:0.8, y:40, rotateZ:-5 }}
      animate={{ opacity:1, scale:1, y:0, rotateZ:0 }}
      transition={{ delay:index*0.08, type:'spring', stiffness:100, damping:12 }}
      whileHover={{ scale:1.08, y:-12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRevealed(false) }}
      onClick={() => setRevealed(!revealed)}
      style={{
        perspective:1000,
        cursor:'pointer',
        position:'relative',
        height:revealed ? '420px' : '280px',
        transition:'height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      {/* Glow Effect on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            style={{
              position:'absolute',
              inset:-12,
              background:'radial-gradient(circle, #7C3AED66, transparent)',
              borderRadius:32,
              filter:'blur(20px)',
              zIndex:-1,
            }}
          />
        )}
      </AnimatePresence>

      {/* Particle Burst */}
      <AnimatePresence>
        {hovered && (
          <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
            {[0,1,2,3,4,5].map((idx) => (
              <StarParticle key={idx} color='#FFD700' delay={idx*0.1} />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{
          rotateX: hovered ? 3 : 0,
          rotateY: hovered ? -4 : 0,
        }}
        transition={{ duration:0.4 }}
        style={{
          width:'100%',
          height:'100%',
          position:'relative',
          borderRadius:28,
          overflow:'hidden',
        }}
      >
        {/* Main Card */}
        <div
          style={{
            width:'100%',
            height:'100%',
            background:'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(124,58,237,0.45))',
            border:'2px solid rgba(124,58,237,0.55)',
            borderRadius:28,
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'space-between',
            padding:24,
            boxShadow:`0 0 ${hovered ? 50 : 25}px rgba(124,58,237,${hovered ? '0.44' : '0.22'})`,
            transition:'all 0.3s ease',
            backdropFilter:'blur(10px)',
          }}
        >
          {/* Decorative Background */}
          <div
            style={{
              position:'absolute',
              inset:0,
              background:'radial-gradient(circle at 25% 25%, rgba(124,58,237,0.2), transparent), radial-gradient(circle at 75% 75%, rgba(124,58,237,0.15), transparent)',
              pointerEvents:'none',
            }}
          />

          {/* Content */}
          <div style={{ position:'relative', zIndex:1, width:'100%', textAlign:'center' }}>
            {/* Emoji */}
            <motion.span
              animate={{
                scale: hovered ? 1.3 : 1,
                rotate: hovered ? 20 : 0,
                y: hovered ? -8 : 0,
              }}
              transition={{ type:'spring', stiffness:200 }}
              style={{
                fontSize:56,
                display:'block',
                filter:'drop-shadow(0 0 20px rgba(124,58,237,0.8))',
                marginBottom:12,
              }}
            >
              {note.emoji}
            </motion.span>

            {/* Title */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.08+0.1 }}
              style={{
                fontFamily:"'Cinzel',serif",
                fontSize:18,
                fontWeight:700,
                color:'#FFD700',
                marginBottom:4,
                letterSpacing:'0.1em',
              }}
            >
              {note.title}
            </motion.p>

            {/* Constellation Name */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.08+0.15 }}
              style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:12,
                color:'rgba(255,215,0,0.7)',
                fontStyle:'italic',
                marginBottom:8,
              }}
            >
              {note.constellation}
            </motion.p>

            {/* Date */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.08+0.2 }}
              style={{
                fontFamily:"'Cinzel',serif",
                fontSize:10,
                color:'rgba(255,255,255,0.6)',
                letterSpacing:'0.08em',
                marginBottom:12,
              }}
            >
              📅 {note.date}
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX:0 }}
              animate={{ scaleX:1 }}
              transition={{ delay:index*0.08+0.25 }}
              style={{
                width:50,
                height:2,
                background:'linear-gradient(90deg, transparent, #FFD700, transparent)',
                borderRadius:1,
                margin:'12px auto 14px',
              }}
            />

            {/* Main Text */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.08+0.3 }}
              style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:14,
                color:'rgba(255,255,255,0.8)',
                lineHeight:1.5,
                marginBottom:12,
              }}
            >
              {note.text}
            </motion.p>

            {/* Significance */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.08+0.35 }}
              style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:12,
                color:'rgba(255,215,0,0.75)',
                fontStyle:'italic',
              }}
            >
              ✨ {note.significance}
            </motion.p>

            {/* Expandable Details */}
            <AnimatePresence>
              {revealed && (
                <motion.div
                  initial={{ opacity:0, y:10 }}
                  animate={{ opacity:1, y:0 }}
                  exit={{ opacity:0, y:-10 }}
                  transition={{ duration:0.3 }}
                  style={{
                    padding:16,
                    background:'rgba(124,58,237,0.2)',
                    borderRadius:16,
                    border:'1.5px solid rgba(124,58,237,0.4)',
                    marginTop:12,
                  }}
                >
                  <p style={{
                    fontFamily:"'Playfair Display',serif",
                    fontSize:11,
                    color:'rgba(255,255,255,0.85)',
                    lineHeight:1.6,
                  }}>
                    🌠 <strong>This Memory:</strong><br/>
                    Forever etched in the cosmic tapestry of our love story
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale:1.1 }}
            whileTap={{ scale:0.95 }}
            style={{
              position:'relative',
              zIndex:2,
              marginTop:12,
              padding:'6px 18px',
              background:'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(124,58,237,0.2))',
              border:'1.5px solid rgba(124,58,237,0.66)',
              borderRadius:20,
              color:'#FFD700',
              fontFamily:"'Cinzel',serif",
              fontSize:10,
              fontWeight:600,
              cursor:'pointer',
              letterSpacing:'0.12em',
              transition:'all 0.3s ease',
              boxShadow:'0 0 15px rgba(124,58,237,0.22)',
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 0 25px rgba(124,58,237,0.44)'
              e.target.style.background = 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(124,58,237,0.3))'
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 0 15px rgba(124,58,237,0.22)'
              e.target.style.background = 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(124,58,237,0.2))'
            }}
          >
            {revealed ? 'CLOSE MEMORY' : 'READ MORE'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gift8() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrame = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      return { w: rect.width, h: rect.height }
    }

    const { w, h } = resize()
    const cx = w / 2
    const cy = h / 2

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      bright: Math.random() > 0.82,
      twinkle: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.008,
    }))

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)

      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.8)
      bg.addColorStop(0, '#22063d')
      bg.addColorStop(0.45, '#120823')
      bg.addColorStop(1, '#050816')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      ctx.save()
      ctx.globalAlpha = 0.16
      ctx.fillStyle = '#64FFDA'
      ctx.beginPath()
      ctx.arc(w * 0.2, h * 0.2, 110, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#FF4DA6'
      ctx.beginPath()
      ctx.arc(w * 0.8, h * 0.3, 90, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      const brightStars = stars.filter((star) => star.bright)
      ctx.strokeStyle = 'rgba(255, 77, 166, 0.16)'
      ctx.lineWidth = 0.8
      brightStars.forEach((star, index) => {
        brightStars.slice(index + 1).forEach((next) => {
          const dx = star.x - next.x
          const dy = star.y - next.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(star.x, star.y)
            ctx.lineTo(next.x, next.y)
            ctx.stroke()
          }
        })
      })

      stars.forEach((star) => {
        const pulse = 0.6 + Math.sin(time * star.speed + star.twinkle) * 0.4
        ctx.save()
        if (star.bright) {
          const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.r * 6)
          glow.addColorStop(0, '#FFD700')
          glow.addColorStop(0.45, '#FF4DA6')
          glow.addColorStop(1, 'transparent')
          ctx.globalAlpha = 0.45 * pulse
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.r * 6, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = star.bright ? 0.95 * pulse : 0.7 * pulse
        ctx.fillStyle = star.bright ? '#FF4DA6' : 'rgba(255,255,255,0.8)'
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      const orbitAngle = time * 0.0004
      for (let i = 0; i < 3; i += 1) {
        const angle = orbitAngle + (i * Math.PI * 2) / 3
        const ox = cx + Math.cos(angle) * 120
        const oy = cy + Math.sin(angle) * 120
        ctx.save()
        ctx.strokeStyle = 'rgba(100,255,218,0.5)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(cx, cy, 120, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = i === 0 ? '#FFD700' : '#64FFDA'
        ctx.beginPath()
        ctx.arc(ox, oy, 4 + i, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      ctx.save()
      ctx.fillStyle = 'rgba(255,255,255,0.14)'
      ctx.beginPath()
      ctx.arc(cx, cy, 62, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,77,166,0.5)'
      ctx.lineWidth = 1.2
      ctx.stroke()
      ctx.fillStyle = '#FF4DA6'
      ctx.font = "700 22px 'Cinzel', serif"
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('★ YOU ★', cx, cy)
      ctx.restore()

      animationFrame = window.requestAnimationFrame(draw)
    }

    animationFrame = window.requestAnimationFrame(draw)

    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <GiftPageBase id={8} title="Star Map" emoji="⭐" theme={{ color: '#7C3AED', glow: 'rgba(124,58,237,0.15)' }}>
      <div style={{ textAlign: 'center', width: '100%' }}>
        {/* Canvas Star Map */}
        <motion.canvas
          ref={canvasRef}
          style={{ width: '100%', maxWidth: 760, height: 400, borderRadius: 24, border: '1px solid rgba(255,77,166,0.2)', boxShadow: '0 0 40px rgba(124,58,237,0.3)', margin: '0 auto', display: 'block' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        />

        {/* Intro Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 40, marginBottom: 48 }}
        >
          <p style={{
            fontFamily: "'Playfair Display',serif",
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.8)',
            fontSize: 19,
            fontWeight: 500,
            letterSpacing: '0.5px',
          }}>
            ⭐ Written in the Stars - Our Eternal Constellation ⭐
          </p>
        </motion.div>

        {/* Main Message */}
        <motion.div
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.15))',
            padding: 36,
            borderRadius: 28,
            border: '1.5px solid rgba(124,58,237,0.4)',
            maxWidth: 680,
            margin: '0 auto 48px',
            boxShadow: '0 0 40px rgba(124,58,237,0.15)',
            backdropFilter: 'blur(10px)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p style={{
            fontFamily: "'Dancing Script',cursive",
            fontSize: 22,
            color: '#7C3AED',
            marginBottom: 16,
            fontWeight: 600,
          }}>
            ✨ Our Cosmic Love Story ✨
          </p>
          <p style={{
            fontFamily: "'Playfair Display',serif",
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.8)',
            fontSize: 16,
            lineHeight: 1.8,
          }}>
            Every star in this sky carries a memory of us. From the first spark to the promises we keep, this constellation is a little universe of our love — glowing, shifting, and always returning to you.
          </p>
        </motion.div>

        {/* Star Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 28,
            padding: '0 12px',
            marginBottom: 48,
          }}
        >
          {starNotes.map((note, index) => (
            <StarCard key={note.title} note={note} index={index} />
          ))}
        </motion.div>

        {/* Closing Message */}
        <motion.div
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.12), rgba(255,215,0,0.08))',
            padding: 32,
            borderRadius: 28,
            border: '1.5px solid rgba(255,215,0,0.3)',
            maxWidth: 600,
            margin: '0 auto',
            textAlign: 'center',
            boxShadow: '0 0 35px rgba(255,215,0,0.1)',
            backdropFilter: 'blur(10px)',
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <motion.p
            style={{
              fontFamily: "'Dancing Script',cursive",
              fontSize: 18,
              color: '#FFD700',
              lineHeight: 1.8,
            }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            "In the vastness of the universe, I found my infinity in you." 🌌💕
          </motion.p>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
