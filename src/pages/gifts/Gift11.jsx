import { useState } from 'react'
import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import { Heart } from 'lucide-react'

const REASONS = [
  "Your laugh is my favorite sound in the entire universe",
  "The way your eyes sparkle when you talk about things you love",
  "Your incredible strength even when life gets hard",
  "How you make everyone around you feel special",
  "Your beautiful, brilliant, one-of-a-kind mind",
  "The way you care so deeply about the people you love",
  "Your passion for life and adventure",
  "How you find magic in the simplest moments",
  "Your infectious positivity that lights up every room",
  "The warmth of your hugs that feels like home",
  "Your honesty and the way you speak your truth",
  "How hard you work to become the best version of yourself",
  "Your creativity and the way you see the world differently",
  "The sound of your voice — it's pure music to me",
  "Your kindness that extends to everyone, even strangers",
  "How you remember the little details that matter",
  "Your courage to face fears and keep moving forward",
  "The way you love — completely, honestly, beautifully",
  "Your sense of humor that always makes me smile",
  "How you never give up on the things that matter",
  "Your endless curiosity about life and the world",
  "Simply because you are YOU — and that's everything",
  "Your smile that can brighten the darkest days",
  "The way you make me feel like the luckiest person alive",
  "Your thoughtfulness in every little gesture",
  "How you inspire me to be a better person every day",
  "Your patience and understanding, even when it's hard",
  "The way you light up when you're excited about something",
  "Your unwavering support and belief in me",
  "How you make ordinary moments feel extraordinary",
  "Your love for life that is contagious to everyone around you",
  "The way you challenge me to grow and learn",
  "Your authenticity and the way you stay true to yourself",
  "How you make me laugh until my cheeks hurt",
  "Your generosity and willingness to help others",
  "The way you see beauty in the world around us",
  "Your resilience in the face of challenges",
  "How you make every day feel like an adventure with you",
  "Your love that feels endless and unconditional",
  "The way you make me feel safe and cherished",
  "Your intelligence and the way you think deeply about things",
  "How you make me feel like I can conquer anything with you by my side",
  "Your optimism that always finds the silver lining",
  "The way you express your love in so many beautiful ways",
  "Your sense of wonder and awe at the world",
  "How you make me feel seen and understood like no one else can",
  "Your courage to be vulnerable and open with your heart",
  "The way you make every moment we share feel special",
  "Your love for the little things that make life beautiful",
  "How you make me feel like the most important person in the world",
  "Your adventurous spirit that makes life exciting and fun",
  "The way you care for others with such compassion and empathy",
  "Your laughter that fills my heart with joy and warmth",
  "How you make me feel loved in ways I never knew were possible",
  "Your unwavering faith in us and our love, even when times are tough",
  "The way you make me feel like I can be my true self with you",
  "Your love that is patient, kind, and endlessly giving",
  "How you make every day brighter just by being in it",
  "Your ability to find joy in the simplest of things",
  "The way you make me feel like I am enough, always",
  "Your love that is a constant source of comfort and strength",
  "How you make me feel like the luckiest person alive to have you",
  "Your unwavering support and encouragement in all that I do",
  "The way you make me feel like I am home when I am with you",
  "Your love that is a beautiful, endless adventure we share together",
  "How you make me feel like I am the most loved and cherished person in the world",
  "Your laughter that is music to my soul and fills my heart with happiness",
  "The way you make me feel like I can conquer the world with you by my side",
  "Your love that is a safe haven in a chaotic world, always there for me",
  "How you make me feel like I am the most important person in your life",
  "Your unwavering belief in us and our love, even when times are uncertain",
  "The way you make me feel like I am the luckiest person alive to have you in my life",
  "Your love that is a beautiful, endless journey we are on together",
  "How you make me feel like I am the most loved and cherished person in the universe",
  "Your laughter that is a constant source of joy and happiness in my life",
  "The way you make me feel like I can take on anything with you by my side",
  "Your love that is a safe harbor in a stormy sea, always there to guide me through",
  "How you make me feel like I am the most important person in your world",
  "Your unwavering faith in us and our love, even when the road gets tough",
  "The way you make me feel like I am the luckiest person alive to have you in my life",
  "Your love that is a beautiful, endless adventure we are on together",
  "How you make me feel like I am the most loved and cherished person in the universe",
  "Your laughter that is a constant source of joy and happiness in my life",
  "The way you make me feel like I can take on anything with you by my side",
  "Your love that is a safe harbor in a stormy sea, always there to guide me through",
  "How you make me feel like I am the most important person in your world",
  "Your unwavering faith in us and our love, even when the road gets tough",
  "The way you make me feel like I am the luckiest person alive to have you in my life",
  "Your love that is a beautiful, endless adventure we are on together",
  "How you make me feel like I am the most loved and cherished person in the universe",
  "Your laughter that is a constant source of joy and happiness in my life",
  "The way you make me feel like I can take on anything with you by my side",
  "Your love that is a safe harbor in a stormy sea, always there to guide me through",
  "How you make me feel like I am the most important person in your world",
  "Your unwavering faith in us and our love, even when the road gets tough",
  "The way you make me feel like I am the luckiest person alive to have you in my life",
  "Your love that is a beautiful, endless adventure we are on together",
  "How you make me feel like I am the most loved and cherished person in the universe",
  "Your laughter that is a constant source of joy and happiness in my life",
  "The way you make me feel like I can take on anything with you by my side"
]

export default function Gift11() {
  const [revealed, setRevealed] = useState(new Set())

  const toggleReveal = (i) => {
    setRevealed(r => {
      const next = new Set(r)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  return (
    <GiftPageBase id={11} title="100 Reasons I Love You" emoji="💝" theme={{ color:'#FF4DA6', glow:'rgba(255,77,166,0.15)' }}>
      <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:20, color:'rgba(255,255,255,0.7)', textAlign:'center', marginBottom:32 }}>
        Tap each heart to reveal a reason why I love you 💝
      </p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,260px),1fr))', gap:12 }}>
        {REASONS.map((reason, i) => (
          <motion.div
            key={i}
            onClick={() => toggleReveal(i)}
            initial={{ opacity:0, scale:0.8 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay:i*0.03, type:'spring', stiffness:150 }}
            whileHover={{ scale:1.03 }}
            whileTap={{ scale:0.97 }}
            style={{
              cursor:'none',
              background: revealed.has(i) ? 'linear-gradient(135deg,rgba(255,77,166,0.2),rgba(124,58,237,0.2))' : 'rgba(255,255,255,0.04)',
              border: revealed.has(i) ? '1px solid rgba(255,77,166,0.4)' : '1px solid rgba(255,255,255,0.08)',
              borderRadius:16, padding:'14px 16px',
              display:'flex', gap:10, alignItems:'flex-start',
              boxShadow: revealed.has(i) ? '0 0 20px rgba(255,77,166,0.2)' : 'none',
              transition:'all 0.3s ease',
            }}
          >
            <motion.div animate={revealed.has(i) ? { scale:[1,1.4,1] } : {}} transition={{ duration:0.4 }}>
              <Heart size={18} color={revealed.has(i)?'#FF4DA6':'rgba(255,255,255,0.3)'} fill={revealed.has(i)?'#FF4DA6':'none'} style={{ flexShrink:0, filter:revealed.has(i)?'drop-shadow(0 0 4px #FF4DA6)':'none' }} />
            </motion.div>
            <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:13, color:revealed.has(i)?'rgba(255,255,255,0.9)':'rgba(255,255,255,0.3)', lineHeight:1.5, transition:'color 0.3s' }}>
              {revealed.has(i) ? reason : `Reason #${i+1}`}
            </p>
          </motion.div>
        ))}
      </div>
      <motion.p style={{ fontFamily:"'Dancing Script',cursive", fontSize:20, color:'rgba(255,255,255,0.5)', textAlign:'center', marginTop:32, fontStyle:'italic' }}
        initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.5}}>
        ...and a thousand more reasons the words cannot hold ❤️
      </motion.p>
    </GiftPageBase>
  )
}
