import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const flowers = ['🌸','🌺','🌼','🌻','🌷','🥀','💐','🪷','🌹']

const FLOWER_DETAILS = [
  { emoji:'🌹', name:'Red Rose', meaning:'Deep Love & Passion', color:'#DC2626', symbolism:'Romance, desire, beauty', care:'Change water every 2 days, trim stems, keep cool', message:'You are my greatest love' },
  { emoji:'🌸', name:'Cherry Blossom', meaning:'Renewal & Hope', color:'#EC4899', symbolism:'Beauty, transience, spring', care:'Needs sunlight, mist leaves gently', message:'With you, every season feels like spring' },
  { emoji:'🌺', name:'Hibiscus', meaning:'Delicate Beauty', color:'#F97316', symbolism:'Grace, elegance, charm', care:'Water regularly, loves sunlight and warmth', message:'Your beauty takes my breath away' },
  { emoji:'🌼', name:'Sunflower', meaning:'Loyalty & Joy', color:'#FFD700', symbolism:'Happiness, longevity, devotion', care:'Need lots of light, water when soil is dry', message:'You brighten every day of my life' },
  { emoji:'🌷', name:'Tulip', meaning:'Perfect Love', color:'#7C3AED', symbolism:'Elegance, grace, passion', care:'Keep cool, avoid warm rooms, change water often', message:'You are my perfect match' },
  { emoji:'🥀', name:'Wilted Rose', meaning:'Gratitude & Admiration', color:'#991B1B', symbolism:'Appreciation, memory, timelessness', care:'Still beautiful in all its forms', message:'I admire your strength and grace' },
  { emoji:'💐', name:'Bouquet', meaning:'Gratitude & Joy', color:'#EC4899', symbolism:'Celebration, appreciation, love', care:'Combine care for all flowers together', message:'Together we make the perfect arrangement' },
  { emoji:'🌻', name:'Sunflower', meaning:'Adoration & Longevity', color:'#FCD34D', symbolism:'Worship, loyalty, sweetness', care:'Tall flowers need support, stake if needed', message:'My devotion to you is endless' },
  { emoji:'🪷', name:'Lotus', meaning:'Purity & Enlightenment', color:'#06B6D4', symbolism:'Spirituality, rebirth, grace', care:'Needs still water, blooms in special conditions', message:'Our love is transcendent and pure' },
]

// Particle effect component
function FlowerParticle({ color, delay }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0, y:0 }}
      animate={{ opacity:1, scale:1, y:-80 }}
      exit={{ opacity:0, scale:0 }}
      transition={{ delay, duration:1 }}
      style={{
        position:'absolute',
        width:6,
        height:6,
        borderRadius:'50%',
        background:color,
        boxShadow:`0 0 10px ${color}`,
      }}
    />
  )
}

function FlowerCard({ flower, index }) {
  const [hovered, setHovered] = useState(false)
  const [revealed, setRevealed] = useState(false)

  return (
    <motion.div
      initial={{ opacity:0, scale:0.8, y:40, rotateZ:-4 }}
      animate={{ opacity:1, scale:1, y:0, rotateZ:0 }}
      transition={{ delay:index*0.06, type:'spring', stiffness:100, damping:12 }}
      whileHover={{ scale:1.07, y:-10 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setRevealed(false) }}
      onClick={() => setRevealed(!revealed)}
      style={{
        perspective:1000,
        cursor:'pointer',
        position:'relative',
        height:revealed ? '440px' : '300px',
        transition:'height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      {/* Glow background on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            style={{
              position:'absolute',
              inset:-12,
              background:`radial-gradient(circle, ${flower.color}55, transparent)`,
              borderRadius:32,
              filter:'blur(18px)',
              zIndex:-1,
            }}
          />
        )}
      </AnimatePresence>

      {/* Particles on hover */}
      <AnimatePresence>
        {hovered && (
          <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
            {[0,1,2,3,4].map((idx) => (
              <FlowerParticle key={idx} color={flower.color} delay={idx*0.1} />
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
            background:`linear-gradient(135deg, ${flower.color}22, ${flower.color}45)`,
            border:`2px solid ${flower.color}55`,
            borderRadius:28,
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'space-between',
            padding:24,
            boxShadow:`0 0 ${hovered ? 50 : 25}px ${flower.color}${hovered ? '44' : '22'}`,
            transition:'all 0.3s ease',
            backdropFilter:'blur(10px)',
          }}
        >
          {/* Decorative Background */}
          <div
            style={{
              position:'absolute',
              inset:0,
              background:`radial-gradient(circle at 25% 25%, ${flower.color}20, transparent), radial-gradient(circle at 75% 75%, ${flower.color}15, transparent)`,
              pointerEvents:'none',
            }}
          />

          {/* Content Container */}
          <div style={{ position:'relative', zIndex:1, width:'100%', textAlign:'center' }}>
            {/* Emoji */}
            <motion.span
              animate={{
                scale: hovered ? 1.3 : 1,
                rotate: hovered ? 15 : 0,
                y: hovered ? -8 : 0,
              }}
              transition={{ type:'spring', stiffness:200 }}
              style={{
                fontSize:60,
                display:'block',
                filter:`drop-shadow(0 0 20px ${flower.color})`,
                marginBottom:12,
              }}
            >
              {flower.emoji}
            </motion.span>

            {/* Flower Name */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.06+0.1 }}
              style={{
                fontFamily:"'Cinzel',serif",
                fontSize:18,
                fontWeight:700,
                color:flower.color,
                marginBottom:6,
                letterSpacing:'0.08em',
              }}
            >
              {flower.name}
            </motion.p>

            {/* Meaning */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.06+0.15 }}
              style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:14,
                color:'rgba(255,255,255,0.8)',
                marginBottom:12,
                fontWeight:600,
              }}
            >
              {flower.meaning}
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX:0 }}
              animate={{ scaleX:1 }}
              transition={{ delay:index*0.06+0.2 }}
              style={{
                width:45,
                height:2,
                background:`linear-gradient(90deg, transparent, ${flower.color}, transparent)`,
                borderRadius:1,
                margin:'12px auto 14px',
              }}
            />

            {/* Symbolism */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.06+0.25 }}
              style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:12,
                color:'rgba(255,255,255,0.75)',
                fontStyle:'italic',
                marginBottom:12,
                lineHeight:1.5,
              }}
            >
              ✨ {flower.symbolism}
            </motion.p>

            {/* Personal Message */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.06+0.3 }}
              style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:13,
                color:flower.color,
                fontStyle:'italic',
                marginBottom:12,
              }}
            >
              "{flower.message}"
            </motion.p>

            {/* Expanded Content */}
            <AnimatePresence>
              {revealed && (
                <motion.div
                  initial={{ opacity:0, y:10 }}
                  animate={{ opacity:1, y:0 }}
                  exit={{ opacity:0, y:-10 }}
                  transition={{ duration:0.3 }}
                  style={{
                    padding:16,
                    background:`${flower.color}18`,
                    borderRadius:16,
                    border:`1.5px solid ${flower.color}33`,
                    marginTop:12,
                  }}
                >
                  <p style={{
                    fontFamily:"'Playfair Display',serif",
                    fontSize:11,
                    color:'rgba(255,255,255,0.85)',
                    lineHeight:1.6,
                  }}>
                    🌿 <strong>Care Tips:</strong><br/>
                    {flower.care}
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
              background:`linear-gradient(135deg, ${flower.color}40, ${flower.color}20)`,
              border:`1.5px solid ${flower.color}66`,
              borderRadius:20,
              color:flower.color,
              fontFamily:"'Cinzel',serif",
              fontSize:10,
              fontWeight:600,
              cursor:'pointer',
              letterSpacing:'0.12em',
              transition:'all 0.3s ease',
              boxShadow:`0 0 15px ${flower.color}22`,
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = `0 0 25px ${flower.color}44`
              e.target.style.background = `linear-gradient(135deg, ${flower.color}50, ${flower.color}30)`
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = `0 0 15px ${flower.color}22`
              e.target.style.background = `linear-gradient(135deg, ${flower.color}40, ${flower.color}20)`
            }}
          >
            {revealed ? 'HIDE CARE' : 'CARE GUIDE'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gift7() {
  return (
    <GiftPageBase id={7} title="Flower Garden" emoji="🌸" theme={{ color:'#EC4899', glow:'rgba(236,72,153,0.12)' }}>
      {/* Animated Flower Field Background */}
      <div style={{ position:'relative', minHeight:200, width:'100%', marginBottom:40, overflow:'hidden' }}>
        {Array.from({length:50}).map((_,i)=>{
          const row = Math.floor(i/10)
          const col = i%10
          const size = 20+Math.random()*20
          return (
            <motion.span key={i} style={{
              position:'absolute',
              left: `${col*10+Math.random()*4}%`,
              bottom: `${row*18+Math.random()*12}%`,
              fontSize: size,
              filter:'drop-shadow(0 0 8px rgba(236,72,153,0.6))',
              opacity:0.4,
            }}
            initial={{ scale:0, opacity:0, y:20 }}
            animate={{ scale:1, opacity:0.4, y:[0,-Math.random()*12,0], rotate:[0,Math.random()*15-7,0] }}
            transition={{ delay:i*0.03, duration:3+Math.random(), repeat:Infinity, ease:'easeInOut' }}
            >
              {flowers[i%flowers.length]}
            </motion.span>
          )
        })}
      </div>

      {/* Title Section */}
      <motion.div
        initial={{ opacity:0, y:-20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:0.2 }}
        style={{ textAlign:'center', marginBottom:48 }}
      >
        <p style={{
          fontFamily:"'Playfair Display',serif",
          fontStyle:'italic',
          color:'rgba(255,255,255,0.8)',
          fontSize:19,
          fontWeight:500,
          letterSpacing:'0.5px',
        }}>
          🌹 Each flower speaks a language only your heart understands 🌹
        </p>
      </motion.div>

      {/* Flower Cards Grid */}
      <motion.div
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay:0.3 }}
        style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))',
          gap:28,
          padding:'0 12px',
          marginBottom:48,
        }}
      >
        {FLOWER_DETAILS.map((flower, index) => (
          <FlowerCard key={flower.name} flower={flower} index={index} />
        ))}
      </motion.div>

      {/* Message Box */}
      <motion.div
        initial={{ opacity:0, y:40 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:1 }}
        style={{
          background:'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(236,72,153,0.15))',
          padding:36,
          borderRadius:28,
          border:'1.5px solid rgba(236,72,153,0.4)',
          maxWidth:700,
          margin:'0 auto',
          textAlign:'center',
          boxShadow:'0 0 40px rgba(236,72,153,0.15)',
          backdropFilter:'blur(10px)',
        }}
      >
        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:1.2 }}
          style={{
            fontFamily:"'Playfair Display',serif",
            fontStyle:'italic',
            fontSize:18,
            color:'rgba(255,255,255,0.85)',
            lineHeight:1.8,
            marginBottom:20,
          }}
        >
          "Like a garden that blooms most beautifully in spring, our love grows more wonderful with every passing season. You are the rarest flower in my garden — unique, breathtaking, and utterly unforgettable."
        </motion.p>

        <motion.div
          initial={{ scaleX:0 }}
          animate={{ scaleX:1 }}
          transition={{ delay:1.3 }}
          style={{
            width:60,
            height:2,
            background:'linear-gradient(90deg, transparent, #EC4899, transparent)',
            borderRadius:1,
            margin:'16px auto',
          }}
        />

        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:1.4 }}
          style={{
            fontFamily:"'Dancing Script',cursive",
            fontSize:20,
            color:'#EC4899',
            fontWeight:600,
          }}
          animate={{ opacity:[0.7,1,0.7] }}
          transition={{ duration:2.5, repeat:Infinity }}
        >
          My blooming love for you 🌸❤️
        </motion.p>
      </motion.div>
    </GiftPageBase>
  )
}
