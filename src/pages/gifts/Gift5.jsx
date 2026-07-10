import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

export default function Gift5() {
  return (
    <GiftPageBase id={5} title="Birthday Video" emoji="🎬" theme={{ color:'#DC2626', glow:'rgba(220,38,38,0.12)' }}>
      <div className="gift-page-stack">
        <motion.div
          className="gift-page-box"
          style={{ maxWidth: 760 }}
          style={{ border:'1px solid rgba(220,38,38,0.3)', background:'rgba(220,38,38,0.06)' }}
          initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:0.4}}
        >
          <div style={{ aspectRatio:'16/9', background:'radial-gradient(ellipse at center, #1a0020, #050816)', borderRadius:16, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', border:'1px solid rgba(220,38,38,0.3)', marginBottom:24, position:'relative', overflow:'hidden' }}>
            {/* Film grain effect */}
            <motion.div style={{ position:'absolute',inset:0, background:'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.1\'/%3E%3C/svg%3E")', opacity:0.3, zIndex:0 }} animate={{opacity:[0.2,0.4,0.2]}} transition={{duration:0.1,repeat:Infinity}} />
            <motion.div style={{ fontSize:80, zIndex:1 }} animate={{scale:[1,1.1,1]}} transition={{duration:2,repeat:Infinity,ease:'easeInOut'}}>🎬</motion.div>
            <p style={{ fontFamily:"'Cinzel',serif", fontSize:14, color:'rgba(255,255,255,0.6)', letterSpacing:'0.2em', marginTop:12, zIndex:1 }}>YOUR BIRTHDAY VIDEO</p>
            <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:16, color:'#DC2626', marginTop:8, zIndex:1 }}>Coming soon with so much love...</p>
          </div>
          <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:18, color:'rgba(255,255,255,0.85)', lineHeight:1.8 }}>
            "A video made just for you — a cinematic tribute to the most beautiful person in my world. Every frame is a love letter, every second is a memory we'll cherish forever."
            "I can't wait to share this special moment with you! "
          </p>
          <div style={{ marginTop:24, display:'flex', justifyContent:'center', gap:16 }}>
            {['🎬','🎞️','🎥','💖','✨'].map((e,i)=>(
              <motion.span key={i} style={{fontSize:28}} animate={{y:[0,-10,0]}} transition={{delay:i*0.1,duration:1.5,repeat:Infinity,ease:'easeInOut'}}>{e}</motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
