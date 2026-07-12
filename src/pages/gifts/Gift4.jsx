import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

// Enhanced memory cards with rich details
const MEMORIES = [
  { id:1, emoji:'🌅', caption:'Our First Sunrise Together', color:'#FF4DA6', date:'June 15, 2023', location:'Beach Cliffs', description:'That golden hour when everything felt perfect' },
  { id:2, emoji:'☕', caption:'Morning Coffee Dates', color:'#FFD700', date:'Every Weekend', location:'Our Favorite Café', description:'Sweet moments over steaming cups of love' },
  { id:3, emoji:'🌊', caption:'Beach Walks at Sunset', color:'#64FFDA', date:'Summer 2023', location:'Sandy Shores', description:'Hand in hand, watching the sun kiss the horizon' },
  { id:4, emoji:'🎉', caption:'Celebrating Your Wins', color:'#7C3AED', date:'Your Birthday', location:'Special Place', description:'Every achievement of yours brings me joy' },
  { id:5, emoji:'🌙', caption:'Midnight Stargazing', color:'#EC4899', date:'Clear Nights', location:'Under the Stars', description:'Counting stars and endless dreams together' },
  { id:6, emoji:'🌸', caption:'Spring Garden Walks', color:'#FF4DA6', date:'April 2023', location:'Botanical Gardens', description:'Surrounded by blooms as beautiful as your smile' },
  { id:7, emoji:'🎭', caption:'Movie Nights Together', color:'#FFD700', date:'Cozy Evenings', location:'Home Sweet Home', description:'Popcorn, laughter, and your hand in mine' },
  { id:8, emoji:'🍕', caption:'Our Favorite Pizza Nights', color:'#FF6B35', date:'Friday Nights', location:'Downtown Pizzeria', description:'The best slice of life with you by my side' },
  { id:9, emoji:'💃', caption:'Dancing in the Rain', color:'#7C3AED', date:'Unexpected Moment', location:'Wherever You Are', description:'Making magic in the most unexpected moments' },
  { id:10, emoji:'📚', caption:'Reading Together', color:'#64FFDA', date:'Lazy Afternoons', location:'Cozy Corner', description:'Sharing stories and quiet moments of love' },
]

// Particle effect component
function Particle({ color, delay }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0 }}
      animate={{ opacity:1, scale:1, y:-100 }}
      exit={{ opacity:0, scale:0 }}
      transition={{ delay, duration:0.8 }}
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

function MemoryCard({ item, i }) {
  const [flipped, setFlipped] = useState(false)
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity:0, scale:0.8, y:40, rotateZ:-5 }}
      animate={{ opacity:1, scale:1, y:0, rotateZ:0 }}
      transition={{ delay:i*0.08, type:'spring', stiffness:100, damping:12 }}
      whileHover={{ scale:1.05, y:-8 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ perspective:1000, cursor:'pointer', height:240, position:'relative' }}
      onClick={() => setFlipped(f => !f)}
    >
      {/* Glow effect on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            style={{
              position:'absolute',
              inset:-8,
              background:`radial-gradient(circle, ${item.color}40, transparent)`,
              borderRadius:28,
              filter:'blur(12px)',
              zIndex:-1,
            }}
          />
        )}
      </AnimatePresence>

      {/* Particles on hover */}
      <AnimatePresence>
        {hovered && (
          <div style={{ position:'absolute', inset:0 }}>
            {[0,1,2,3].map((idx) => (
              <Particle key={idx} color={item.color} delay={idx*0.1} />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ 
          rotateY: flipped ? 180 : 0,
          rotateX: hovered && !flipped ? 5 : 0,
        }}
        transition={{ duration:0.6, type:'spring', stiffness:100 }}
        style={{ width:'100%', height:'100%', position:'relative', transformStyle:'preserve-3d' }}
      >
        {/* Front */}
        <motion.div 
          animate={{ scale: hovered && !flipped ? 1.1 : 1 }}
          style={{
            position:'absolute', inset:0,
            background:`linear-gradient(135deg, ${item.color}25, ${item.color}50)`,
            border:`2px solid ${item.color}66`,
            borderRadius:20, 
            display:'flex', 
            flexDirection:'column',
            alignItems:'center', 
            justifyContent:'center', 
            gap:12,
            backfaceVisibility:'hidden',
            boxShadow:`0 0 ${hovered ? 40 : 20}px ${item.color}${hovered ? '44' : '22'}`,
            transition:'all 0.3s ease',
            padding:20,
          }}>
          <motion.span 
            animate={{ scale: hovered && !flipped ? 1.2 : 1, rotate: hovered && !flipped ? 10 : 0 }}
            transition={{ type:'spring', stiffness:200 }}
            style={{ fontSize:56, filter:`drop-shadow(0 0 15px ${item.color})` }}
          >
            {item.emoji}
          </motion.span>
          <p style={{ fontFamily:"'Cinzel',serif", fontSize:13, letterSpacing:'0.2em', color:'rgba(255,255,255,0.7)', fontWeight:'bold' }}>TAP TO REVEAL</p>
          <motion.p
            initial={{ opacity:0, y:10 }}
            animate={{ opacity: hovered && !flipped ? 1 : 0, y: hovered && !flipped ? 0 : 10 }}
            transition={{ delay:0.2 }}
            style={{ fontSize:11, color:'rgba(255,255,255,0.6)', textAlign:'center', marginTop:8 }}
          >
            Click to discover this memory
          </motion.p>
        </motion.div>

        {/* Back - Enhanced with more content */}
        <div style={{
          position:'absolute', inset:0,
          background:`linear-gradient(135deg, ${item.color}35, ${item.color}60)`,
          border:`2px solid ${item.color}77`,
          borderRadius:20, 
          display:'flex', 
          flexDirection:'column',
          alignItems:'center', 
          justifyContent:'space-between',
          backfaceVisibility:'hidden', 
          transform:'rotateY(180deg)',
          boxShadow:`0 0 40px ${item.color}55`,
          padding:20, 
          textAlign:'center',
          overflow:'hidden',
        }}>
          {/* Background decoration */}
          <div style={{
            position:'absolute',
            inset:0,
            background:`radial-gradient(circle at 20% 80%, ${item.color}20, transparent), radial-gradient(circle at 80% 20%, ${item.color}15, transparent)`,
            pointerEvents:'none',
          }} />

          <div style={{ position:'relative', zIndex:1, width:'100%' }}>
            <motion.span 
              initial={{ scale:0 }}
              animate={{ scale:1 }}
              transition={{ delay:0.1, type:'spring', stiffness:150 }}
              style={{ fontSize:40, filter:`drop-shadow(0 0 12px ${item.color})`, display:'block' }}
            >
              {item.emoji}
            </motion.span>
            
            <motion.p 
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:0.15 }}
              style={{ fontFamily:"'Dancing Script',cursive", fontSize:18, color:'#fff', lineHeight:1.3, marginTop:8, fontWeight:'bold' }}
            >
              {item.caption}
            </motion.p>

            <div style={{ width:35, height:2, background:`linear-gradient(90deg, transparent, ${item.color}, transparent)`, borderRadius:1, margin:'12px auto' }} />

            <motion.p 
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:0.2 }}
              style={{ fontFamily:"'Playfair Display',serif", fontSize:11, color:'rgba(255,255,255,0.75)', marginTop:8 }}
            >
              📅 {item.date}
            </motion.p>

            <motion.p 
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:0.25 }}
              style={{ fontFamily:"'Playfair Display',serif", fontSize:11, color:'rgba(255,255,255,0.75)' }}
            >
              📍 {item.location}
            </motion.p>

            <motion.p 
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:0.3 }}
              style={{ fontFamily:"'Dancing Script',cursive", fontSize:13, color:'#fff', lineHeight:1.4, marginTop:10, fontStyle:'italic' }}
            >
              "{item.description}"
            </motion.p>
          </div>

          <motion.p 
            initial={{ opacity:0, y:10 }}
            animate={{ opacity:1, y:0 }}
            transition={{ delay:0.35 }}
            style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:12, color:'rgba(255,255,255,0.7)', marginTop:12 }}
          >
            A treasure forever ❤️
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gift4() {
  return (
    <GiftPageBase id={4} title="Memories Gallery" emoji="📸" theme={{ color:'#2563EB', glow:'rgba(37,99,235,0.12)' }}>
      <motion.p 
        initial={{ opacity:0, y:-20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:0.2 }}
        style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'rgba(255,255,255,0.8)', textAlign:'center', fontSize:19, marginBottom:50, fontWeight:500, letterSpacing:'0.5px' }}
      >
        ✨ Tap each card to reveal our precious moments together ✨
      </motion.p>
      <motion.div 
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ delay:0.3 }}
        style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:24, padding:'0 8px' }}
      >
        {MEMORIES.map((item, i) => (
          <MemoryCard key={item.id} item={item} i={i} />
        ))}
      </motion.div>
    </GiftPageBase>
  )
}
