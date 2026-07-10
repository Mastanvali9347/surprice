import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

// Placeholder memory cards using emojis
const MEMORIES = [
  { id:1, emoji:'🌅', caption:'Our First Sunrise Together', color:'#FF4DA6' },
  { id:2, emoji:'☕', caption:'Morning Coffee Dates', color:'#FFD700' },
  { id:3, emoji:'🌊', caption:'Beach Walks at Sunset', color:'#64FFDA' },
  { id:4, emoji:'🎉', caption:'Celebrating Your Wins', color:'#7C3AED' },
  { id:5, emoji:'🌙', caption:'Midnight Stargazing', color:'#EC4899' },
  { id:6, emoji:'🌸', caption:'Spring Garden Walks', color:'#FF4DA6' },
  { id:7, emoji:'🎭', caption:'Movie Nights Together', color:'#FFD700' },
  { id:8, emoji:'🍕', caption:'Our Favorite Pizza Nights', color:'#FF6B35' },
  { id:9, emoji:'💃', caption:'Dancing in the Rain', color:'#7C3AED' },
]

function MemoryCard({ item, i }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity:0, scale:0.8, y:40 }}
      animate={{ opacity:1, scale:1, y:0 }}
      transition={{ delay:i*0.1, type:'spring', stiffness:120 }}
      style={{ perspective:1000, cursor:'none', height:200 }}
      onClick={() => setFlipped(f => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration:0.6, type:'spring', stiffness:100 }}
        style={{ width:'100%', height:'100%', position:'relative', transformStyle:'preserve-3d' }}
      >
        {/* Front */}
        <div style={{
          position:'absolute', inset:0,
          background:`linear-gradient(135deg, ${item.color}22, ${item.color}44)`,
          border:`1px solid ${item.color}44`,
          borderRadius:20, display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', gap:12,
          backfaceVisibility:'hidden',
          boxShadow:`0 0 20px ${item.color}22`,
        }}>
          <span style={{ fontSize:48, filter:`drop-shadow(0 0 10px ${item.color})` }}>{item.emoji}</span>
          <p style={{ fontFamily:"'Cinzel',serif", fontSize:12, letterSpacing:'0.15em', color:'rgba(255,255,255,0.6)' }}>TAP TO REVEAL</p>
        </div>

        {/* Back */}
        <div style={{
          position:'absolute', inset:0,
          background:`linear-gradient(135deg, ${item.color}33, ${item.color}55)`,
          border:`1px solid ${item.color}66`,
          borderRadius:20, display:'flex', flexDirection:'column',
          alignItems:'center', justifyContent:'center', gap:8,
          backfaceVisibility:'hidden', transform:'rotateY(180deg)',
          boxShadow:`0 0 30px ${item.color}44`,
          padding:16, textAlign:'center',
        }}>
          <span style={{ fontSize:36, filter:`drop-shadow(0 0 10px ${item.color})` }}>{item.emoji}</span>
          <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:16, color:'#fff', lineHeight:1.4 }}>{item.caption}</p>
          <div style={{ width:40, height:2, background:`linear-gradient(${item.color}, transparent)`, borderRadius:1 }} />
          <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:12, color:'rgba(255,255,255,0.6)' }}>A memory forever ❤️</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gift4() {
  return (
    <GiftPageBase id={4} title="Photo Gallery" emoji="📸" theme={{ color:'#2563EB', glow:'rgba(37,99,235,0.12)' }}>
      <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'rgba(255,255,255,0.7)', textAlign:'center', fontSize:18, marginBottom:40 }}>
        Tap each card to reveal a precious memory we share 📸
      </p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:16 }}>
        {MEMORIES.map((item, i) => (
          <MemoryCard key={item.id} item={item} i={i} />
        ))}
      </div>
    </GiftPageBase>
  )
}
