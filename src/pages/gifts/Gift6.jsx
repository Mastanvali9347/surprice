import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const DESTINATIONS = [
  { name:'Paris', emoji:'🗼', desc:'City of Lights & Love', color:'#FFD700' },
  { name:'Santorini', emoji:'🇬🇷', desc:'Blue Domes & Sunsets', color:'#3B82F6' },
  { name:'Maldives', emoji:'🏝️', desc:'Crystal Waters & Stars', color:'#64FFDA' },
  { name:'Kyoto', emoji:'⛩️', desc:'Cherry Blossoms & Peace', color:'#EC4899' },
  { name:'Venice', emoji:'🚤', desc:'Canals & Romance', color:'#7C3AED' },
  { name:'Iceland', emoji:'🌌', desc:'Northern Lights & Magic', color:'#64FFDA' },
  { name:'New Zealand', emoji:'🗻', desc:'Mountains & Adventure', color:'#059669' },
  { name:'Bali', emoji:'🌴', desc:'Beaches & Serenity', color:'#F59E0B' },
  { name:'Rome', emoji:'🏛️', desc:'History & Passion', color:'#DC2626' },
]

export default function Gift6() {
  return (
    <GiftPageBase id={6} title="Travel Dreams" emoji="✈️" theme={{ color:'#059669', glow:'rgba(5,150,105,0.12)' }}>
      <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'rgba(255,255,255,0.7)', textAlign:'center', fontSize:18, marginBottom:40 }}>
        Every place is more beautiful with you beside me ✈️
      </p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:16 }}>
        {DESTINATIONS.map((d,i)=>(
          <motion.div
            key={i}
            className="glass rounded-2xl p-6 text-center"
            style={{ border:`1px solid ${d.color}33`, cursor:'none' }}
            initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:i*0.1+0.4}}
            whileHover={{ scale:1.04, boxShadow:`0 0 30px ${d.color}33` }}
          >
            <motion.span style={{ fontSize:48, display:'block', filter:`drop-shadow(0 0 10px ${d.color})` }}
              animate={{ y:[0,-8,0] }} transition={{ duration:2, repeat:Infinity, delay:i*0.3, ease:'easeInOut' }}>
              {d.emoji}
            </motion.span>
            <p style={{ fontFamily:"'Cinzel',serif", fontSize:16, fontWeight:700, color:d.color, marginTop:12 }}>{d.name}</p>
            <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:14, color:'rgba(255,255,255,0.6)', marginTop:4 }}>{d.desc}</p>
            <div style={{ marginTop:12, padding:'4px 16px', background:`${d.color}22`, borderRadius:20, display:'inline-block', border:`1px solid ${d.color}44` }}>
              <span style={{ fontFamily:"'Cinzel',serif", fontSize:10, color:d.color, letterSpacing:'0.2em' }}>DREAM TOGETHER</span>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div className="glass-pink p-6 rounded-3xl max-w-lg mx-auto mt-12 text-center" style={{ border:'1px solid rgba(5,150,105,0.3)' }}
        initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>
        <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:22, color:'#64FFDA' }}>
          "The world is big, beautiful, and waiting for us. Let's explore it together, one adventure at a time." 🌍❤️
          "my love, every journey is brighter with you by my side. Let's make memories that will last a lifetime." ✈️💖
        </p>
      </motion.div>
    </GiftPageBase>
  )
}
