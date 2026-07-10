import { useState } from 'react'
import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import { Music, Play, Pause, Heart } from 'lucide-react'

const SONGS = [
  { title: 'Ninnu Kori', artist: 'Sid Sriram', notes: 'Soft, sweet, and forever ours' },
  { title: 'Mellaga Tellarindho', artist: 'Karthik', notes: 'A melody that feels like home' },
  { title: 'Butta Bomma', artist: 'Armaan Malik', notes: 'Pure joy in every note' },
  { title: 'Samajavaragamana', artist: 'Sid Sriram', notes: 'The kind of song for our hearts' },
  { title: 'Oo Antava', artist: 'Indravathi Chauhan', notes: 'Energetic and full of magic' },
  { title: 'Adiga Adiga', artist: 'Karthik', notes: 'Warm, romantic, and unforgettable' },
]

const notes = ['♩','♪','♫','♬','𝄞','♬']

export default function Gift3() {
  const [playing, setPlaying] = useState(null)
  const [liked, setLiked] = useState({})

  return (
    <GiftPageBase id={3} title="Favorite Song" emoji="🎵" theme={{ color: '#EC4899', glow: 'rgba(236,72,153,0.12)' }}>
      {/* Floating Musical Notes */}
      <div className="relative">
        {Array.from({length:12}).map((_,i)=>(
          <motion.span key={i} style={{
            position:'fixed', fontSize: Math.random()*20+14, color: ['#FF4DA6','#7C3AED','#64FFDA'][i%3],
            left:`${10+i*8}%`, top:`${20+Math.random()*60}%`, pointerEvents:'none',
            filter:'drop-shadow(0 0 8px currentColor)', zIndex:2, opacity:0.6,
          }}
          animate={{ y:[0,-30,0], x:[0,Math.random()*20-10,0], opacity:[0.3,0.8,0.3] }}
          transition={{ duration:3+i*0.3, repeat:Infinity, delay:i*0.4, ease:'easeInOut' }}
          >
            {notes[i%5]}
          </motion.span>
        ))}

        {/* Hero */}
        <motion.div className="text-center mb-12" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
          <motion.div
            style={{ fontSize:80, filter:'drop-shadow(0 0 30px #EC4899)', display:'inline-block' }}
            animate={{ scale:[1,1.1,1], rotate:[0,5,-5,0] }}
            transition={{ duration:2, repeat:Infinity, ease:'easeInOut' }}
          >
            🎵
          </motion.div>
          <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:22, color:'rgba(255,255,255,0.7)', marginTop:12 }}>
            Songs that remind me of you, every single time 🎶
          </p>
        </motion.div>

        {/* Song List */}
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
          {SONGS.map((song, i) => (
            <motion.div
              key={i}
              className="glass-pink rounded-2xl p-5 flex items-center gap-4"
              style={{ border:'1px solid rgba(236,72,153,0.25)', cursor:'none' }}
              initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.1+0.5 }}
              whileHover={{ scale:1.02, boxShadow:'0 0 30px rgba(236,72,153,0.3)' }}
            >
              <motion.button
                onClick={() => setPlaying(playing===i ? null : i)}
                style={{ width:48, height:48, borderRadius:'50%', background:'linear-gradient(135deg,#EC4899,#7C3AED)', border:'none', cursor:'none', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, boxShadow:'0 0 20px rgba(236,72,153,0.5)' }}
                whileHover={{ scale:1.15 }} whileTap={{ scale:0.9 }}
              >
                {playing===i ? <Pause size={18} color="#fff" /> : <Play size={18} color="#fff" />}
              </motion.button>

              {playing===i && (
                <div style={{ display:'flex', gap:3, alignItems:'flex-end', height:32, flexShrink:0 }}>
                  {[1,2,3,4,5].map(b=>(
                    <motion.div key={b} style={{ width:3, background:'#EC4899', borderRadius:2, boxShadow:'0 0 6px #EC4899' }}
                      animate={{ height:[8,20+b*4,8,16,8] }}
                      transition={{ duration:0.6, repeat:Infinity, delay:b*0.1, ease:'easeInOut' }}
                    />
                  ))}
                </div>
              )}

              <div style={{ flex:1, minWidth:0 }}>
                <p style={{ fontFamily:"'Cinzel',serif", fontSize:14, color:'#fff', fontWeight:600 }}>{song.title}</p>
                <p style={{ fontFamily:"'Inter',sans-serif", fontSize:12, color:'rgba(255,255,255,0.5)', marginTop:2 }}>{song.artist}</p>
                <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:13, color:'#EC4899', marginTop:4 }}>{song.notes}</p>
              </div>

              <motion.button
                onClick={() => setLiked(l=>({...l,[i]:!l[i]}))}
                style={{ background:'none', border:'none', cursor:'none', flexShrink:0 }}
                whileHover={{ scale:1.3 }} whileTap={{ scale:0.8 }}
              >
                <Heart size={20} color={liked[i]?'#FF4DA6':'rgba(255,255,255,0.3)'} fill={liked[i]?'#FF4DA6':'none'} style={{ filter: liked[i]?'drop-shadow(0 0 6px #FF4DA6)':'none' }} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </GiftPageBase>
  )
}
