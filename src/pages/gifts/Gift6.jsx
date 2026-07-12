import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const DESTINATIONS = [
  { name:'Paris', emoji:'🗼', desc:'City of Lights & Love', color:'#FFD700', season:'Spring (Apr-May)', highlights:'Eiffel Tower, Louvre, Seine Walks', vibe:'Romance & Art', duration:'5-7 days' },
  { name:'Santorini', emoji:'🇬🇷', desc:'Blue Domes & Sunsets', color:'#3B82F6', season:'Summer (Jun-Sep)', highlights:'Caldera Views, White Beaches, Wine Tasting', vibe:'Paradise & Peace', duration:'4-5 days' },
  { name:'Maldives', emoji:'🏝️', desc:'Crystal Waters & Stars', color:'#64FFDA', season:'Nov-Apr', highlights:'Coral Reefs, Water Villas, Snorkeling', vibe:'Luxury & Tranquility', duration:'5-7 days' },
  { name:'Kyoto', emoji:'⛩️', desc:'Cherry Blossoms & Peace', color:'#EC4899', season:'Spring (Mar-Apr)', highlights:'Golden Temple, Bamboo Grove, Tea Houses', vibe:'Serenity & Culture', duration:'4-5 days' },
  { name:'Venice', emoji:'🚤', desc:'Canals & Romance', color:'#7C3AED', season:'April-Oct', highlights:'Grand Canal, St. Mark\'s, Gondola Rides', vibe:'Enchantment & History', duration:'3-4 days' },
  { name:'Iceland', emoji:'🌌', desc:'Northern Lights & Magic', color:'#64FFDA', season:'Sept-March', highlights:'Glaciers, Hot Springs, Waterfalls', vibe:'Wonder & Adventure', duration:'7-10 days' },
  { name:'New Zealand', emoji:'🗻', desc:'Mountains & Adventure', color:'#059669', season:'Dec-Feb', highlights:'Fjords, Hiking, Adventure Sports', vibe:'Thrill & Beauty', duration:'10-14 days' },
  { name:'Bali', emoji:'🌴', desc:'Beaches & Serenity', color:'#F59E0B', season:'Apr-Oct', highlights:'Rice Terraces, Temples, Beaches', vibe:'Spiritual & Relaxing', duration:'5-7 days' },
  { name:'Rome', emoji:'🏛️', desc:'History & Passion', color:'#DC2626', season:'April-June', highlights:'Colosseum, Vatican, Historic Streets', vibe:'Timeless & Romantic', duration:'4-5 days' },
]

// Particle effect component
function TravelParticle({ color, delay }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0, x:0, y:0 }}
      animate={{ opacity:1, scale:1, x:Math.random()*60-30, y:-60 }}
      exit={{ opacity:0, scale:0 }}
      transition={{ delay, duration:1 }}
      style={{
        position:'absolute',
        width:5,
        height:5,
        borderRadius:'50%',
        background:color,
        boxShadow:`0 0 8px ${color}`,
      }}
    />
  )
}


function DestinationCard({ destination, index }) {
  const [hovered, setHovered] = useState(false)
  const [revealed, setRevealed] = useState(false)

  return (
    <motion.div
      initial={{ opacity:0, scale:0.8, y:40, rotateZ:-3 }}
      animate={{ opacity:1, scale:1, y:0, rotateZ:0 }}
      transition={{ delay:index*0.07, type:'spring', stiffness:100, damping:12 }}
      whileHover={{ scale:1.06, y:-12 }}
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
      {/* Glow background on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            style={{
              position:'absolute',
              inset:-10,
              background:`radial-gradient(circle, ${destination.color}50, transparent)`,
              borderRadius:28,
              filter:'blur(16px)',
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
              <TravelParticle key={idx} color={destination.color} delay={idx*0.08} />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ 
          rotateX: hovered ? 2 : 0,
          rotateY: hovered ? -3 : 0,
        }}
        transition={{ duration:0.4 }}
        style={{
          width:'100%',
          height:'100%',
          position:'relative',
          borderRadius:24,
          overflow:'hidden',
        }}
      >
        {/* Main Card */}
        <div
          style={{
            width:'100%',
            height:'100%',
            background:`linear-gradient(135deg, ${destination.color}20, ${destination.color}40)`,
            border:`2px solid ${destination.color}55`,
            borderRadius:24,
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'space-between',
            padding:24,
            boxShadow:`0 0 ${hovered ? 50 : 25}px ${destination.color}${hovered ? '44' : '22'}`,
            transition:'all 0.3s ease',
            backdropFilter:'blur(10px)',
          }}
        >
          {/* Decorative Background */}
          <div
            style={{
              position:'absolute',
              inset:0,
              background:`radial-gradient(circle at 30% 20%, ${destination.color}15, transparent), radial-gradient(circle at 70% 80%, ${destination.color}10, transparent)`,
              pointerEvents:'none',
            }}
          />

          {/* Content Container */}
          <div style={{ position:'relative', zIndex:1, width:'100%', textAlign:'center' }}>
            {/* Emoji */}
            <motion.span
              animate={{
                scale: hovered ? 1.25 : 1,
                rotate: hovered ? 12 : 0,
                y: hovered ? -5 : 0,
              }}
              transition={{ type:'spring', stiffness:200 }}
              style={{
                fontSize:52,
                display:'block',
                filter:`drop-shadow(0 0 18px ${destination.color})`,
                marginBottom:12,
              }}
            >
              {destination.emoji}
            </motion.span>

            {/* Name */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.07+0.1 }}
              style={{
                fontFamily:"'Cinzel',serif",
                fontSize:18,
                fontWeight:700,
                color:destination.color,
                marginBottom:6,
                letterSpacing:'0.05em',
              }}
            >
              {destination.name}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.07+0.15 }}
              style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:14,
                color:'rgba(255,255,255,0.75)',
                marginBottom:12,
                lineHeight:1.4,
              }}
            >
              {destination.desc}
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX:0 }}
              animate={{ scaleX:1 }}
              transition={{ delay:index*0.07+0.2 }}
              style={{
                width:40,
                height:2,
                background:`linear-gradient(90deg, transparent, ${destination.color}, transparent)`,
                borderRadius:1,
                margin:'12px auto 16px',
              }}
            />

            {/* Quick Info */}
            <motion.div
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.07+0.25 }}
              style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', marginBottom:8 }}
            >
              <span style={{ padding:'4px 12px', background:`${destination.color}22`, borderRadius:12, fontSize:11, color:destination.color, fontFamily:"'Cinzel',serif", fontWeight:500 }}>
                🌍 {destination.season}
              </span>
              <span style={{ padding:'4px 12px', background:`${destination.color}22`, borderRadius:12, fontSize:11, color:destination.color, fontFamily:"'Cinzel',serif", fontWeight:500 }}>
                ⏱️ {destination.duration}
              </span>
            </motion.div>

            {/* Vibe */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.07+0.3 }}
              style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:12,
                color:'rgba(255,255,255,0.6)',
                fontStyle:'italic',
                marginBottom:12,
              }}
            >
              ✨ {destination.vibe}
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
                    background:`${destination.color}15`,
                    borderRadius:16,
                    border:`1px solid ${destination.color}33`,
                    marginTop:12,
                  }}
                >
                  <p style={{ fontFamily:"'Playfair Display',serif", fontSize:12, color:'rgba(255,255,255,0.8)', marginBottom:8 }}>
                    🎯 <strong>Top Attractions:</strong><br/>
                    {destination.highlights}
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
              padding:'6px 20px',
              background:`linear-gradient(135deg, ${destination.color}40, ${destination.color}20)`,
              border:`1.5px solid ${destination.color}66`,
              borderRadius:20,
              color:destination.color,
              fontFamily:"'Cinzel',serif",
              fontSize:11,
              fontWeight:600,
              cursor:'pointer',
              letterSpacing:'0.1em',
              transition:'all 0.3s ease',
              boxShadow:`0 0 15px ${destination.color}22`,
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = `0 0 25px ${destination.color}44`
              e.target.style.background = `linear-gradient(135deg, ${destination.color}50, ${destination.color}30)`
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = `0 0 15px ${destination.color}22`
              e.target.style.background = `linear-gradient(135deg, ${destination.color}40, ${destination.color}20)`
            }}
          >
            {revealed ? 'HIDE DETAILS' : 'DISCOVER MORE'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gift6() {
  return (
    <GiftPageBase id={6} title="Dream Destinations" emoji="✈️" theme={{ color:'#059669', glow:'rgba(5,150,105,0.12)' }}>
      <motion.p
        initial={{ opacity:0, y:-20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:0.2 }}
        style={{
          fontFamily:"'Playfair Display',serif",
          fontStyle:'italic',
          color:'rgba(255,255,255,0.8)',
          textAlign:'center',
          fontSize:19,
          marginBottom:50,
          fontWeight:500,
          letterSpacing:'0.5px',
        }}
      >
        🌍 Every place becomes a paradise when I'm with you ✨
      </motion.p>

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
        {DESTINATIONS.map((destination, index) => (
          <DestinationCard key={destination.name} destination={destination} index={index} />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity:0, y:40 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:1 }}
        style={{
          background:'linear-gradient(135deg, rgba(5,150,105,0.2), rgba(100,255,218,0.15))',
          padding:32,
          borderRadius:28,
          border:'1.5px solid rgba(5,150,105,0.4)',
          maxWidth:600,
          margin:'0 auto',
          textAlign:'center',
          boxShadow:'0 0 40px rgba(5,150,105,0.15)',
          backdropFilter:'blur(10px)',
        }}
      >
        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:1.2 }}
          style={{
            fontFamily:"'Dancing Script',cursive",
            fontSize:18,
            color:'#64FFDA',
            lineHeight:1.8,
            marginBottom:16,
          }}
        >
          "The world is big, beautiful, and endless - but it feels like home when you're by my side. Let's collect moments, not things. Let's write our story across continents and oceans." 🌍✈️
        </motion.p>
        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:1.4 }}
          style={{
            fontFamily:"'Playfair Display',serif",
            fontSize:16,
            color:'#059669',
            fontStyle:'italic',
            fontWeight:500,
          }}
        >
          Every journey is an adventure. Every destination, a love story. 💕
        </motion.p>
      </motion.div>
    </GiftPageBase>
  )
}

