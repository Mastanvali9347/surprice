import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import GiftPageBase from '../../components/GiftPageBase'
import confetti from 'canvas-confetti'

const GRAND_MOMENTS = [
  'The moment I realized you were the one',
  'Every time you smiled and my heart skipped',
  'Our first real adventure together',
  'The day you made everything make sense',
  'Every ordinary moment that became extraordinary because of you',
]

export default function Gift22() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState(0)

  const launch = () => {
    // Massive confetti finale
    const colors = ['#FF4DA6','#FFD700','#7C3AED','#64FFDA','#EC4899','#FF6B35','#fff']
    const fire = (opts) => confetti({ ...opts, colors })

    let delay = 0
    for(let i=0;i<8;i++){
      setTimeout(()=>{
        fire({ particleCount:80, spread:150, origin:{x:Math.random(), y:Math.random()*0.6}, startVelocity:60 })
      }, delay)
      delay += 400
    }
    setPhase(1)
  }

  return (
    <GiftPageBase id={22} title="Grand Finale" emoji="🏆" theme={{ color:'#FFD700', glow:'rgba(255,215,0,0.18)' }}>
      <div className="text-center">
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div key="intro" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:1.1}}>
              <motion.div style={{ fontSize:80, display:'inline-block', filter:'drop-shadow(0 0 40px #FFD700)' }}
                animate={{ rotate:[0,10,-10,5,-5,0], scale:[1,1.1,0.95,1.05,1] }}
                transition={{ duration:2, repeat:Infinity, ease:'easeInOut' }}>
                🏆
              </motion.div>
              <motion.h2 style={{ fontFamily:"'Cinzel',serif", fontSize:'clamp(22px,5vw,52px)', fontWeight:900, marginTop:20 }} className="gradient-text-gold">
                The Grand Finale
              </motion.h2>
              <motion.p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'clamp(15px,2vw,20px)', color:'rgba(255,255,255,0.8)', maxWidth:600, margin:'20px auto', lineHeight:1.8 }}>
                "22 gifts for 22 years of you existing in this world. Each one made with love, each one a small piece of my heart. But nothing I could ever give you could truly match what you've given me — the most beautiful, incredible, magical love I've ever known."
              </motion.p>

              {/* Moments */}
              <div style={{ display:'flex', flexDirection:'column', gap:10, maxWidth:500, margin:'30px auto' }}>
                {GRAND_MOMENTS.map((m,i)=>(
                  <motion.div key={i} className="glass-pink p-4 rounded-xl"
                    style={{ border:'1px solid rgba(255,215,0,0.25)' }}
                    initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{delay:0.5+i*0.15}}>
                    <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:16, color:'rgba(255,255,255,0.8)' }}>
                      <span style={{ color:'#FFD700', marginRight:8 }}>✦</span>{m}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.button onClick={launch} className="btn-primary mt-8"
                style={{ cursor:'none', fontFamily:"'Cinzel',serif", letterSpacing:'0.2em', background:'linear-gradient(135deg,#FFD700,#FF4DA6,#7C3AED)', fontSize:18, padding:'18px 60px' }}
                whileHover={{scale:1.08, boxShadow:'0 0 60px rgba(255,215,0,0.6)'}}
                whileTap={{scale:0.95}}
                animate={{ boxShadow:['0 0 20px rgba(255,215,0,0.3)','0 0 40px rgba(255,215,0,0.6)','0 0 20px rgba(255,215,0,0.3)'] }}
                transition={{ duration:2, repeat:Infinity }}>
                🎆 Launch Grand Finale! 🎆
              </motion.button>
            </motion.div>
          )}

          {phase === 1 && (
            <motion.div key="finale" initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{type:'spring',stiffness:100}}>
              {/* Floating emojis */}
              {['❤️','💖','🌹','✨','💫','🦋','🌟','💍','🎂','🎊'].map((e,i)=>(
                <motion.span key={i} style={{
                  position:'fixed', fontSize:Math.random()*30+20,
                  left:`${Math.random()*100}%`, top:`${Math.random()*100}%`,
                  pointerEvents:'none', zIndex:20,
                  filter:'drop-shadow(0 0 8px rgba(255,77,166,0.8))',
                }}
                animate={{ y:[0,-50,-100], opacity:[1,0.8,0], scale:[1,1.5,0] }}
                transition={{ duration:3+Math.random()*2, delay:Math.random()*2 }}>
                  {e}
                </motion.span>
              ))}

              <motion.div style={{ fontSize:80 }}
                animate={{ scale:[1,1.3,1], rotate:[0,360] }}
                transition={{ duration:2, ease:'easeInOut' }}>
                ❤️
              </motion.div>

              <motion.h1
                style={{ fontFamily:"'Cinzel',serif", fontSize:'clamp(28px,8vw,80px)', fontWeight:900, margin:'20px 0' }}
                className="gradient-text-pink neon-pink"
                animate={{ scale:[1,1.05,1] }}
                transition={{ duration:2, repeat:Infinity, ease:'easeInOut' }}>
                I Love You Forever Bujjuluuu
              </motion.h1>
              <motion.h2 style={{ fontFamily:"'Dancing Script',cursive", fontSize:'clamp(20px,4vw,40px)', color:'#FFD700', filter:'drop-shadow(0 0 12px #FFD700)' }}
                animate={{ opacity:[0.7,1,0.7] }} transition={{ duration:2, repeat:Infinity }}>
                Happy 22nd Birthday ❤️🎂✨
              </motion.h2>

              <motion.p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'clamp(14px,2vw,20px)', color:'rgba(255,255,255,0.8)', maxWidth:600, margin:'24px auto', lineHeight:1.9 }}
                initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.5}}>
                "Today, on your 22nd birthday, know this with every cell of your being: you are loved beyond words, cherished beyond measure, and appreciated more than the stars in the sky. You are my everything."
              </motion.p>

              <motion.div style={{ display:'flex', justifyContent:'center', gap:12, marginTop:30 }}
                initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>
                {['❤️','💖','🌹','✨','💫','🦋','🌟'].map((e,i)=>(
                  <motion.span key={i} style={{ fontSize:30 }}
                    animate={{ y:[0,-20,0], scale:[1,1.3,1] }}
                    transition={{ delay:i*0.1, duration:1.5, repeat:Infinity, ease:'easeInOut' }}>
                    {e}
                  </motion.span>
                ))}
              </motion.div>

              <motion.button onClick={()=>navigate('/')} className="btn-primary mt-10"
                style={{ cursor:'none', fontFamily:"'Cinzel',serif", letterSpacing:'0.2em' }}
                initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5}}
                whileHover={{scale:1.05}}>
                🔁 Replay Journey
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
