import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const WISHES = [
  "May every day bring you joy as pure as your smile",
  "May love surround you in everything you do",
  "May your dreams grow bigger than the sky",
  "May happiness find its way to your doorstep always",
  "May you always feel as cherished as you truly are",
  "May adventure seek you out wherever you go",
  "May every birthday be better than the last",
  "May the universe conspire to give you everything you deserve",
]

function Leaf({ wish, i, onClick, visible }) {
  const angle = (i / WISHES.length) * 360
  const radius = 120

  return (
    <motion.div
      onClick={() => onClick(i)}
      style={{
        position: 'absolute',
        left: '50%', top: '50%',
        cursor: 'none',
        transform: `rotate(${angle}deg) translateX(${radius}px) rotate(-${angle}deg)`,
        zIndex: visible===i ? 10 : 1,
      }}
      whileHover={{ scale: 1.3 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        style={{ fontSize: 28, filter: 'drop-shadow(0 0 8px #059669)' }}
        animate={{ y: [0, -6, 0], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 2+i*0.3, repeat: Infinity, ease: 'easeInOut', delay: i*0.2 }}
      >
        🍃
      </motion.div>
    </motion.div>
  )
}

export default function Gift13() {
  const [selected, setSelected] = useState(null)

  return (
    <GiftPageBase id={13} title="Wish Tree" emoji="🌳" theme={{ color:'#059669', glow:'rgba(5,150,105,0.15)' }}>
      <div className="text-center">
        <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:18, color:'rgba(255,255,255,0.6)', marginBottom:48 }}>
          Tap a leaf to reveal a wish made just for you 🌿
        </p>

        {/* Tree + Leaves */}
        <div style={{ position:'relative', height:320, display:'flex', alignItems:'center', justifyContent:'center' }}>
          {/* Tree trunk */}
          <div style={{ position:'absolute', bottom:0, left:'50%', transform:'translateX(-50%)', width:20, height:120, background:'linear-gradient(#4A2C0A,#8B5E3C)', borderRadius:'4px 4px 0 0', zIndex:0 }} />
          
          {/* Tree canopy */}
          <motion.div style={{ width:200, height:200, borderRadius:'50%', background:'radial-gradient(ellipse,rgba(5,150,105,0.3),rgba(5,150,105,0.1))', border:'1px solid rgba(5,150,105,0.3)', position:'relative', zIndex:1 }}
            animate={{ scale:[1,1.03,1] }} transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }}>
            
            {/* Center tree */}
            <span style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:72, filter:'drop-shadow(0 0 20px rgba(5,150,105,0.8))' }}>🌳</span>

            {/* Leaves */}
            {WISHES.map((_,i)=>(
              <Leaf key={i} wish={WISHES[i]} i={i} onClick={setSelected} visible={selected} />
            ))}
          </motion.div>
        </div>

        {/* Selected wish reveal */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div className="glass-pink p-8 rounded-3xl max-w-md mx-auto mt-10"
              style={{ border:'1px solid rgba(5,150,105,0.4)', boxShadow:'0 0 40px rgba(5,150,105,0.2)' }}
              initial={{ opacity:0, y:30, scale:0.9 }}
              animate={{ opacity:1, y:0, scale:1 }}
              exit={{ opacity:0, y:-20 }}
              transition={{ type:'spring', stiffness:150 }}
            >
              <p style={{ fontSize:40 }}>🌿</p>
              <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:18, color:'rgba(255,255,255,0.9)', lineHeight:1.7, marginTop:12 }}>
                "{WISHES[selected]}"
              </p>
              <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:16, color:'#059669', marginTop:12 }}>
                ✦ A wish for you ✦
              </p>
              <motion.button onClick={()=>setSelected(null)} style={{ marginTop:16, background:'rgba(5,150,105,0.2)', border:'1px solid rgba(5,150,105,0.3)', borderRadius:20, padding:'8px 20px', color:'#64FFDA', fontFamily:"'Cinzel',serif", fontSize:11, letterSpacing:'0.2em', cursor:'none' }}
                whileHover={{scale:1.05}}>
                CLOSE
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GiftPageBase>
  )
}
