import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const BUTTERFLIES = [
  { emoji:'🦋', color:'#7C3AED' },{ emoji:'🦋', color:'#EC4899' },
  { emoji:'🦋', color:'#64FFDA' },{ emoji:'🦋', color:'#FF4DA6' },
  { emoji:'🦋', color:'#FFD700' },
]

export default function Gift17() {
  return (
    <GiftPageBase id={17} title="Butterfly Garden" emoji="🦋" theme={{ color:'#7C3AED', glow:'rgba(124,58,237,0.12)' }}>
      {/* Butterfly field */}
      <div className="relative" style={{ minHeight:300 }}>
        {Array.from({length:20}).map((_,i)=>{
          const b = BUTTERFLIES[i%BUTTERFLIES.length]
          return (
            <motion.span key={i} style={{
              position:'absolute',
              fontSize: Math.random()*24+20,
              left:`${Math.random()*88}%`,
              top:`${Math.random()*80}%`,
              filter:`drop-shadow(0 0 8px ${b.color})`,
              cursor:'none',
            }}
            animate={{
              x:[0,Math.random()*100-50,Math.random()*50-25,0],
              y:[0,Math.random()*60-30,Math.random()*40-20,0],
              rotate:[0,20,-20,10,0],
              scale:[1,1.3,0.9,1.1,1],
            }}
            transition={{
              duration:4+Math.random()*4,
              repeat:Infinity,
              delay:Math.random()*4,
              ease:'easeInOut',
            }}
            >
              {b.emoji}
            </motion.span>
          )
        })}
      </div>

      <motion.div className="glass-pink p-8 rounded-3xl max-w-lg mx-auto mt-8 text-center" style={{ border:'1px solid rgba(124,58,237,0.3)' }}
        initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.8}}>
        <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:22, color:'#7C3AED', marginBottom:12 }}>Free and Beautiful 🦋</p>
        <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'rgba(255,255,255,0.8)', fontSize:17, lineHeight:1.8 }}>
          "You are like a butterfly — breathtakingly beautiful, free-spirited, and able to transform everything around you. The world is better because you flutter through it."
        </p>
        <div style={{ marginTop:20, display:'flex', justifyContent:'center', gap:8 }}>
          {BUTTERFLIES.map((b,i)=>(
            <motion.span key={i} style={{ fontSize:24, filter:`drop-shadow(0 0 6px ${b.color})` }}
              animate={{ y:[0,-10,0], rotate:[0,15,-15,0] }}
              transition={{ duration:2, repeat:Infinity, delay:i*0.3, ease:'easeInOut' }}>
              {b.emoji}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </GiftPageBase>
  )
}
