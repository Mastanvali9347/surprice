import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import StarField from '../components/StarField'
import FloatingHearts from '../components/FloatingHearts'
import ReactConfetti from 'react-confetti'
import confetti from 'canvas-confetti'
import RainEffect from '../components/RainEffect'
import ThreeDText from '../components/ThreeDText'

export default function GrandFinale() {
  const navigate = useNavigate()

  useEffect(() => {
    // Launch confetti burst at the start
    const fire = (opts) => confetti({ ...opts, colors: ['#FF4DA6','#FFD700','#7C3AED','#64FFDA','#EC4899'] })
    setTimeout(()=>{
      fire({ particleCount:200, spread:120, origin:{y:0.6} })
    }, 500)
    setTimeout(()=>{
      fire({ particleCount:100, spread:80, origin:{x:0.2, y:0.7} })
      fire({ particleCount:100, spread:80, origin:{x:0.8, y:0.7} })
    }, 1500)
  }, [])

  const photos = ['🌹','💖','✨','🦋','🌟','💍','🎂','🎊','🌈','❤️','💫','🌙']

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: '#050816' }}>
      <ReactConfetti recycle={true} numberOfPieces={80} colors={['#FF4DA6','#FFD700','#7C3AED','#64FFDA']} />
      <StarField count={300} />
      <div className="aurora" />
      <FloatingHearts count={20} />
      <RainEffect count={110} intensity="heavy" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Main heart */}
        <motion.div
          style={{ fontSize:'clamp(60px,15vw,120px)', filter:'drop-shadow(0 0 50px #FF4DA6) drop-shadow(0 0 100px #7C3AED)' }}
          animate={{ scale:[1,1.15,1] }}
          transition={{ duration:1.5, repeat:Infinity, ease:'easeInOut' }}
          initial={{ scale:0 }}
        >
          ❤️
        </motion.div>

        {/* I Love You */}
        <motion.h1
          className="gradient-text-pink neon-pink"
          style={{ fontFamily:"'Cinzel',serif", fontSize:'clamp(36px,10vw,100px)', fontWeight:900, marginTop:24, letterSpacing:'0.05em' }}
          initial={{ opacity:0, y:60 }}
          animate={{ opacity:1, y:0 }}
          transition={{ delay:0.4, type:'spring', stiffness:100 }}
        >
          <ThreeDText color="#FF4DA6">I Love You Forever Bujjuluuu</ThreeDText>
        </motion.h1>

        <motion.h2
          style={{ fontFamily:"'Dancing Script',cursive", fontSize:'clamp(22px,4vw,48px)', color:'#FFD700', marginTop:16, filter:'drop-shadow(0 0 12px #FFD700)' }}
          initial={{ opacity:0, scale:0.8 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ delay:0.8 }}
        >
          ❤️ Happy 22nd Birthday ❤️
        </motion.h2>

        {/* Photo memories emoji scroll */}
        <motion.div
          style={{ display:'flex', gap:16, marginTop:40, flexWrap:'wrap', justifyContent:'center', maxWidth:600 }}
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:1.2 }}
        >
          {photos.map((p,i)=>(
            <motion.span key={i} style={{ fontSize:'clamp(28px,5vw,48px)', filter:'drop-shadow(0 0 8px rgba(255,77,166,0.8))' }}
              animate={{ y:[0,-15,0], scale:[1,1.2,1] }}
              transition={{ delay:i*0.12, duration:2, repeat:Infinity, ease:'easeInOut' }}>
              {p}
            </motion.span>
          ))}
        </motion.div>

        {/* Final message */}
        <motion.div
          className="glass-pink p-8 md:p-12 rounded-3xl max-w-2xl mt-12"
          style={{ border:'1px solid rgba(255,77,166,0.3)' }}
          initial={{ opacity:0, y:40 }}
          animate={{ opacity:1, y:0 }}
          transition={{ delay:1.6 }}
        >
          <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'clamp(15px,2vw,20px)', color:'rgba(255,255,255,0.9)', lineHeight:2 }}>
            "On your 22nd birthday, I want you to know that every gift, every word, every second of this was made with the fullest love my heart holds for you. You are extraordinary. You are irreplaceable. You are my greatest joy. Today, tomorrow, and every day after — forever yours."
          </p>
          <motion.div style={{ marginTop:20, display:'flex', justifyContent:'center', gap:10 }}>
            {['❤️','💖','💗','💓','💞'].map((h,i)=>(
              <motion.span key={i} style={{ fontSize:28 }}
                animate={{ scale:[1,1.4,1] }}
                transition={{ delay:i*0.1, duration:1, repeat:Infinity, repeatDelay:1 }}>
                {h}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Buttons */}
        <motion.div style={{ display:'flex', gap:16, marginTop:40, flexWrap:'wrap', justifyContent:'center' }}
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2 }}>
          <motion.button onClick={()=>navigate('/gifts')} className="btn-primary"
            style={{ cursor:'none', fontFamily:"'Cinzel',serif", letterSpacing:'0.15em' }}
            whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
            🎁 Back to Gifts
          </motion.button>
          <motion.button onClick={()=>navigate('/')}
            style={{ cursor:'none', padding:'16px 40px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.2)', borderRadius:50, color:'#fff', fontFamily:"'Cinzel',serif", fontSize:14, letterSpacing:'0.15em' }}
            whileHover={{ scale:1.05, background:'rgba(255,255,255,0.1)' }}
            whileTap={{ scale:0.95 }}>
            🔁 Replay Journey
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}