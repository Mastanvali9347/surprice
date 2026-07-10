import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const flowers = ['🌸','🌺','🌼','🌻','🌷','🥀','💐','🪷','🌹']

export default function Gift7() {
  return (
    <GiftPageBase id={7} title="Flower Garden" emoji="🌸" theme={{ color:'#EC4899', glow:'rgba(236,72,153,0.12)' }}>
      {/* Flower field */}
      <div className="gift-page-box" style={{ position:'relative', minHeight:400, width:'100%', maxWidth:760, marginBottom:24 }}>
        {Array.from({length:50}).map((_,i)=>{
          const row = Math.floor(i/10)
          const col = i%10
          const size = 24+Math.random()*24
          return (
            <motion.span key={i} style={{
              position:'absolute',
              left: `${col*10+Math.random()*4}%`,
              bottom: `${row*18+Math.random()*12}%`,
              fontSize: size,
              filter:'drop-shadow(0 0 6px rgba(236,72,153,0.7))',
            }}
            initial={{ scale:0, opacity:0, y:20 }}
            animate={{ scale:1, opacity:1, y:[0,-Math.random()*15,0], rotate:[0,Math.random()*10-5,0] }}
            transition={{ delay:i*0.04, duration:2+Math.random(), repeat:Infinity, ease:'easeInOut' }}
            >
              {flowers[i%flowers.length]}
            </motion.span>
          )
        })}
      </div>

      <motion.div className="gift-page-box" style={{ border:'1px solid rgba(236,72,153,0.3)', maxWidth:620 }}
        initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.8}}>
        <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:18, color:'rgba(255,255,255,0.85)', lineHeight:1.8 }}>
          "Like a garden that blooms most beautifully in spring, our love grows more wonderful with every passing season. You are the rarest flower — unique, breathtaking, and utterly unforgettable."
        </p>
        <motion.p style={{ fontFamily:"'Dancing Script',cursive", fontSize:22, color:'#EC4899', marginTop:16 }}
          animate={{ opacity:[0.7,1,0.7] }} transition={{ duration:2, repeat:Infinity }}>
          My blooming love for you 🌸❤️
        </motion.p>
      </motion.div>
    </GiftPageBase>
  )
}
