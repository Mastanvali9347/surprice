import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import confetti from 'canvas-confetti'

const PROMISES = [
  "I promise to always make you smile, especially on your hardest days.",
  "I promise to be your safe space, always.",
  "I promise to grow with you, not apart from you.",
  "I promise to love every version of you — past, present, and future.",
  "I promise to choose you, every single day.",
  "I promise that my love for you will only grow deeper with time.",
]

export default function Gift21() {
  const [revealed, setRevealed] = useState(false)

  const reveal = () => {
    setRevealed(true)
    setTimeout(()=>{
      confetti({ particleCount:150, spread:80, origin:{y:0.5}, colors:['#FFD700','#FF4DA6','#fff'] })
    }, 800)
  }

  return (
    <GiftPageBase id={21} title="Promise Ring" emoji="💍" theme={{ color:'#FFD700', glow:'rgba(255,215,0,0.15)' }}>
      <div className="text-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div key="ring" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.8}}>
              <motion.div style={{ fontSize:100, display:'inline-block', filter:'drop-shadow(0 0 40px #FFD700) drop-shadow(0 0 80px rgba(255,215,0,0.5))' }}
                animate={{ rotateY:[0,360], y:[0,-15,0] }}
                transition={{ rotateY:{duration:4,repeat:Infinity,ease:'linear'}, y:{duration:3,repeat:Infinity,ease:'easeInOut'} }}>
                💍
              </motion.div>
              <motion.p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:20, color:'rgba(255,255,255,0.7)', marginTop:20, maxWidth:400, margin:'20px auto' }}>
                A ring symbolizing something unbreakable. Touch it to reveal my promises to you...
              </motion.p>
              <motion.button onClick={reveal} className="btn-primary mt-6" style={{ cursor:'none', fontFamily:"'Cinzel',serif", letterSpacing:'0.2em', background:'linear-gradient(135deg,#FFD700,#FFA500)' }}
                whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
                💍 Reveal Promises
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="promises" initial={{opacity:0}} animate={{opacity:1}}>
              <motion.div style={{ fontSize:60, filter:'drop-shadow(0 0 20px #FFD700)', marginBottom:24 }}
                animate={{y:[0,-10,0]}} transition={{duration:2,repeat:Infinity}}>
                💍
              </motion.div>
              <div style={{ display:'flex', flexDirection:'column', gap:12, maxWidth:500, margin:'0 auto' }}>
                {PROMISES.map((promise,i)=>(
                  <motion.div key={i} className="glass-pink p-5 rounded-2xl text-left"
                    style={{ border:'1px solid rgba(255,215,0,0.3)', boxShadow:'0 0 15px rgba(255,215,0,0.15)' }}
                    initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}} transition={{delay:i*0.2, type:'spring', stiffness:100}}>
                    <div style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                      <span style={{ color:'#FFD700', fontSize:18, flexShrink:0 }}>💍</span>
                      <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:15, color:'rgba(255,255,255,0.85)', lineHeight:1.7 }}>
                        {promise}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.p style={{ fontFamily:"'Dancing Script',cursive", fontSize:22, color:'#FFD700', marginTop:32, filter:'drop-shadow(0 0 8px #FFD700)' }}
                animate={{opacity:[0.7,1,0.7]}} transition={{duration:2,repeat:Infinity}}>
                Forever and always yours ❤️💍
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
