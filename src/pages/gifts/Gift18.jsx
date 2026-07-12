import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const PLANS = [
  { 
    emoji: '🏠', 
    title: 'Our Home', 
    desc: 'A cozy place that feels like forever — where we build our life together and fill every corner with warmth.',
    year: 'Year 1-2', 
    color: '#64FFDA',
    category: 'Foundation',
    location: 'Our Perfect Place',
    details: 'A sanctuary where every room echoes with laughter, where we cook together, where we dream under one roof, and where love lives in every corner.',
    milestones: ['Find the perfect place', 'Decorate together', 'Create memories', 'Build traditions'],
    budget: 'Forever investment',
    significance: 'Where our forever story begins'
  },
  { 
    emoji: '✈️', 
    title: 'World Tour', 
    desc: 'At least 10 countries together, with sunsets, laughter, and memories in every new place.',
    year: 'Year 2-3', 
    color: '#3B82F6',
    category: 'Adventure',
    location: 'Across the Globe',
    details: 'Exploring ancient temples, tasting new cuisines, dancing under foreign stars, and collecting passport stamps and unforgettable moments.',
    milestones: ['Paris & Rome', 'Japan & Thailand', 'New Zealand', 'Iceland & Greece'],
    budget: 'Priceless memories',
    significance: 'Adventures that bring us closer'
  },
  { 
    emoji: '🎓', 
    title: 'Our Dreams', 
    desc: 'Supporting each other through every achievement, every milestone, and every brave new step.',
    year: 'Ongoing', 
    color: '#FFD700',
    category: 'Growth',
    location: 'Everywhere',
    details: 'Celebrating your promotions, supporting your projects, cheering your victories, and standing beside you through every challenge and triumph.',
    milestones: ['Career goals', 'Educational pursuits', 'Personal growth', 'Shared success'],
    budget: 'Endless support',
    significance: 'Growing together forever'
  },
  { 
    emoji: '🌻', 
    title: 'Our Garden', 
    desc: 'Growing flowers, memories, and a future that blooms brighter with every season.',
    year: 'Year 3', 
    color: '#059669',
    category: 'Growth',
    location: 'Our Home',
    details: 'Planting sunflowers and roses, watching seasons change, nurturing life together, and creating a sanctuary blooming with color and love.',
    milestones: ['Plant first seeds', 'First bloom', 'Full garden', 'Harvest memories'],
    budget: 'Nature\'s gift',
    significance: 'Beauty we cultivate together'
  },
  { 
    emoji: '🐾', 
    title: 'Our Pets', 
    desc: 'A puppy, a little chaos, and a home full of joy, playfulness, and love.',
    year: 'Year 2', 
    color: '#B45309',
    category: 'Family',
    location: 'Our Home',
    details: 'A furry companion who joins our adventures, adds chaos and joy, becomes our child, and teaches us unconditional love every single day.',
    milestones: ['Bring puppy home', 'First adventure', 'Training complete', 'Forever family'],
    budget: 'Priceless companionship',
    significance: 'Expanding our family circle'
  },
  { 
    emoji: '💑', 
    title: 'Forever', 
    desc: 'Growing old together, laughing louder, loving deeper, and choosing each other every day.',
    year: 'Always', 
    color: '#FF4DA6',
    category: 'Eternity',
    location: 'In Each Other\'s Arms',
    details: 'Wrinkles that tell our love story, hands that have held through decades, eyes that still sparkle for each other, love that only deepens with time.',
    milestones: ['Growing together', 'More love', 'Deeper connection', 'Infinite devotion'],
    budget: 'A lifetime commitment',
    significance: 'Our greatest adventure'
  },
  { 
    emoji: '🗺️', 
    title: 'Our Adventures', 
    desc: 'Exploring new places, trying new things, and making every day an adventure worth remembering.',
    year: 'Ongoing', 
    color: '#7C3AED',
    category: 'Experience',
    location: 'Everywhere',
    details: 'Hiking mountains at sunrise, swimming in hidden lakes, trying extreme sports, discovering hidden gems, and living life to its fullest together.',
    milestones: ['Epic hikes', 'Water adventures', 'Sky experiences', 'Bucket list items'],
    budget: 'Worth every moment',
    significance: 'Living fully and fearlessly'
  },
  { 
    emoji: '🎨', 
    title: 'Our Art', 
    desc: 'Creating, painting, and making our own little world of colors, imagination, and beauty.',
    year: 'Year 4', 
    color: '#EC4899',
    category: 'Creativity',
    location: 'Our Creative Space',
    details: 'Painting together on rainy days, creating art inspired by our love, filling walls with our beautiful creations, and making magic with our hands.',
    milestones: ['First canvas', 'Art exhibition', 'Collaborate together', 'Our masterpiece'],
    budget: 'Expressed in colors',
    significance: 'Turning our love into art'
  },
]

// Particle effect component
function PlanParticle({ color, delay }) {
  return (
    <motion.div
      initial={{ opacity:0, scale:0, x:0, y:0 }}
      animate={{ opacity:1, scale:1, x:Math.random()*80-40, y:-120 }}
      exit={{ opacity:0, scale:0 }}
      transition={{ delay, duration:1.2 }}
      style={{
        position:'absolute',
        width:6,
        height:6,
        borderRadius:'50%',
        background:color,
        boxShadow:`0 0 12px ${color}`,
      }}
    />
  )
}

function PlanCard({ plan, index, onSelect, isSelected }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity:0, scale:0.8, y:40, rotateZ:-4 }}
      animate={{ opacity:1, scale:1, y:0, rotateZ:0 }}
      transition={{ delay:index*0.07, type:'spring', stiffness:100, damping:12 }}
      whileHover={{ scale:1.08, y:-10 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(index)}
      style={{
        perspective:1000,
        cursor:'pointer',
        position:'relative',
        height:isSelected ? '480px' : '300px',
        transition:'height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      {/* Glow Effect on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            style={{
              position:'absolute',
              inset:-12,
              background:`radial-gradient(circle, ${plan.color}55, transparent)`,
              borderRadius:32,
              filter:'blur(20px)',
              zIndex:-1,
            }}
          />
        )}
      </AnimatePresence>

      {/* Particle Burst */}
      <AnimatePresence>
        {hovered && (
          <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
            {[0,1,2,3,4,5].map((idx) => (
              <PlanParticle key={idx} color={plan.color} delay={idx*0.1} />
            ))}
          </div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{
          rotateX: hovered ? 3 : 0,
          rotateY: hovered ? -4 : 0,
        }}
        transition={{ duration:0.4 }}
        style={{
          width:'100%',
          height:'100%',
          position:'relative',
          borderRadius:28,
          overflow:'hidden',
        }}
      >
        {/* Main Card */}
        <div
          style={{
            width:'100%',
            height:'100%',
            background:`linear-gradient(135deg, ${plan.color}22, ${plan.color}45)`,
            border:`2px solid ${plan.color}55`,
            borderRadius:28,
            display:'flex',
            flexDirection:'column',
            alignItems:'center',
            justifyContent:'space-between',
            padding:24,
            boxShadow:`0 0 ${hovered ? 50 : 25}px ${plan.color}${hovered ? '44' : '22'}`,
            transition:'all 0.3s ease',
            backdropFilter:'blur(10px)',
          }}
        >
          {/* Decorative Background */}
          <div
            style={{
              position:'absolute',
              inset:0,
              background:`radial-gradient(circle at 25% 25%, ${plan.color}20, transparent), radial-gradient(circle at 75% 75%, ${plan.color}15, transparent)`,
              pointerEvents:'none',
            }}
          />

          {/* Content */}
          <div style={{ position:'relative', zIndex:1, width:'100%', textAlign:'center' }}>
            {/* Emoji */}
            <motion.span
              animate={{
                scale: hovered ? 1.3 : 1,
                rotate: hovered ? 18 : 0,
                y: hovered ? -8 : 0,
              }}
              transition={{ type:'spring', stiffness:200 }}
              style={{
                fontSize:56,
                display:'block',
                filter:`drop-shadow(0 0 20px ${plan.color})`,
                marginBottom:12,
              }}
            >
              {plan.emoji}
            </motion.span>

            {/* Title */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.07+0.1 }}
              style={{
                fontFamily:"'Cinzel',serif",
                fontSize:18,
                fontWeight:700,
                color:plan.color,
                marginBottom:4,
                letterSpacing:'0.1em',
              }}
            >
              {plan.title}
            </motion.p>

            {/* Timeline Badge */}
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:index*0.07+0.15 }}
              style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:11,
                color:`${plan.color}aa`,
                fontStyle:'italic',
                marginBottom:12,
              }}
            >
              📅 {plan.year}
            </motion.p>

            {/* Divider */}
            <motion.div
              initial={{ scaleX:0 }}
              animate={{ scaleX:1 }}
              transition={{ delay:index*0.07+0.2 }}
              style={{
                width:45,
                height:2,
                background:`linear-gradient(90deg, transparent, ${plan.color}, transparent)`,
                borderRadius:1,
                margin:'12px auto 12px',
              }}
            />

            {/* Description */}
            <motion.p
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:index*0.07+0.25 }}
              style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:13,
                color:'rgba(255,255,255,0.8)',
                lineHeight:1.5,
              }}
            >
              {plan.desc}
            </motion.p>

            {/* Expanded Content */}
            <AnimatePresence>
              {isSelected && (
                <motion.div
                  initial={{ opacity:0, y:10 }}
                  animate={{ opacity:1, y:0 }}
                  exit={{ opacity:0, y:-10 }}
                  transition={{ duration:0.3 }}
                  style={{
                    padding:16,
                    background:`${plan.color}18`,
                    borderRadius:16,
                    border:`1.5px solid ${plan.color}33`,
                    marginTop:12,
                  }}
                >
                  <p style={{
                    fontFamily:"'Playfair Display',serif",
                    fontSize:11,
                    color:'rgba(255,255,255,0.85)',
                    lineHeight:1.6,
                    marginBottom:10,
                  }}>
                    <strong>✨ {plan.significance}</strong><br/>
                    {plan.details}
                  </p>
                  <p style={{
                    fontFamily:"'Cinzel',serif",
                    fontSize:9,
                    color:plan.color,
                    letterSpacing:'0.1em',
                    marginBottom:8,
                  }}>
                    📍 {plan.location}
                  </p>
                  <div style={{
                    display:'flex',
                    gap:6,
                    flexWrap:'wrap',
                    justifyContent:'center',
                  }}>
                    {plan.milestones.map((milestone, idx) => (
                      <span key={idx} style={{
                        fontSize:9,
                        padding:'3px 8px',
                        background:`${plan.color}25`,
                        borderRadius:8,
                        color:plan.color,
                        fontFamily:"'Cinzel',serif",
                      }}>
                        {milestone}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale:1.1 }}
            whileTap={{ scale:0.95 }}
            style={{
              position:'relative',
              zIndex:2,
              marginTop:12,
              padding:'6px 18px',
              background:`linear-gradient(135deg, ${plan.color}40, ${plan.color}20)`,
              border:`1.5px solid ${plan.color}66`,
              borderRadius:20,
              color:plan.color,
              fontFamily:"'Cinzel',serif",
              fontSize:10,
              fontWeight:600,
              cursor:'pointer',
              letterSpacing:'0.12em',
              transition:'all 0.3s ease',
              boxShadow:`0 0 15px ${plan.color}22`,
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = `0 0 25px ${plan.color}44`
              e.target.style.background = `linear-gradient(135deg, ${plan.color}50, ${plan.color}30)`
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = `0 0 15px ${plan.color}22`
              e.target.style.background = `linear-gradient(135deg, ${plan.color}40, ${plan.color}20)`
            }}
          >
            {isSelected ? 'CLOSE' : 'EXPLORE'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gift18() {
  return (
    <GiftPageBase id={18} title="Future Plans" emoji="🗺️" theme={{ color: '#0891B2', glow: 'rgba(8,145,178,0.12)' }}>
      <div style={{ width: '100%', maxWidth: 1080, margin: '0 auto', padding: '20px 6px 40px' }}>
        <motion.p
          style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: 'rgba(255,255,255,0.74)', textAlign: 'center', marginBottom: 34, lineHeight: 1.6 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Dreams we’ll make real together 🗺️✨
        </motion.p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 18, padding: '0 6px' }}>
          {PLANS.map((plan, i) => (
            <motion.div
              key={i}
              className="glass rounded-3xl p-6"
              style={{ border: `1px solid ${plan.color}33`, cursor: 'none', boxShadow: `0 0 0 transparent`, minHeight: 220 }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.35 }}
              whileHover={{ scale: 1.03, y: -4, boxShadow: `0 12px 30px ${plan.color}22` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <motion.span
                  style={{ fontSize: 38, filter: `drop-shadow(0 0 8px ${plan.color})` }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.1, repeat: Infinity, delay: i * 0.28, ease: 'easeInOut' }}
                >
                  {plan.emoji}
                </motion.span>
                <span style={{ fontFamily: "'Cinzel',serif", fontSize: 9, color: plan.color, letterSpacing: '0.2em', background: `${plan.color}22`, padding: '4px 9px', borderRadius: 999, border: `1px solid ${plan.color}44` }}>
                  {plan.year}
                </span>
              </div>
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: 14, fontWeight: 700, color: plan.color, marginBottom: 8 }}>{plan.title}</p>
              <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', fontSize: 14, color: 'rgba(255,255,255,0.76)', lineHeight: 1.65 }}>{plan.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-pink p-8 rounded-[30px] max-w-xl mx-auto mt-12 text-center"
          style={{ border: '1px solid rgba(8,145,178,0.3)', boxShadow: '0 0 30px rgba(8,145,178,0.12)', padding: '28px 24px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#64FFDA', marginBottom: 10 }}>A Promise 💙</p>
          <p style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'rgba(255,255,255,0.84)', fontSize: 16, lineHeight: 1.8 }}>
            Every one of these futures, I want to live with you. Not because I have to, but because with you, every moment feels like magic and every dream becomes brighter.
          </p>
        </motion.div>
      </div>
    </GiftPageBase>
  )
}
