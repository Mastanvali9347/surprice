import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'

const EMOJIS = ['🌹', '💖', '✨', '🦋', '🌟', '⭐', '💌', '🎯']

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Gift12() {
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState(new Set())
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)
  const [message, setMessage] = useState('Choose two cards to uncover a little memory from our story.')
  const [streak, setStreak] = useState(0)
  const [misses, setMisses] = useState(0)
  const [hintEmoji, setHintEmoji] = useState(null)

  const init = () => {
    const pairs = [...EMOJIS, ...EMOJIS].map((emoji, i) => ({ id: i, emoji }))
    setCards(shuffle(pairs))
    setFlipped([])
    setMatched(new Set())
    setMoves(0)
    setWon(false)
    setMessage('Choose two cards to uncover a little memory from our story.')
    setStreak(0)
    setMisses(0)
    setHintEmoji(null)
  }

  useEffect(() => {
    init()
  }, [])

  const flip = (idx) => {
    if (!cards[idx] || flipped.length === 2 || flipped.includes(idx) || matched.has(cards[idx].emoji)) return

    const next = [...flipped, idx]
    setFlipped(next)

    if (next.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = next
      if (cards[a].emoji === cards[b].emoji) {
        const nm = new Set(matched)
        nm.add(cards[a].emoji)
        setMatched(nm)
        setFlipped([])
        setStreak((s) => s + 1)
        setMessage('Perfect match — your hearts are syncing beautifully.')
        setHintEmoji(null)
        if (nm.size === EMOJIS.length) {
          setTimeout(() => setWon(true), 500)
        }
      } else {
        const nextMisses = misses + 1
        setMisses(nextMisses)
        setStreak(0)
        setMessage('Almost — love is patient, and so is this puzzle.')
        if (nextMisses >= 3) {
          const remaining = EMOJIS.filter((emoji) => !matched.has(emoji))
          if (remaining.length) {
            const pick = remaining[Math.floor(Math.random() * remaining.length)]
            setHintEmoji(pick)
          }
        }
        setTimeout(() => setFlipped([]), 900)
      }
    }
  }

  const isFlipped = (idx) => flipped.includes(idx) || matched.has(cards[idx]?.emoji)
  const progress = Math.round((matched.size / EMOJIS.length) * 100)

  return (
    <GiftPageBase id={12} title="Memory Puzzle" emoji="🧩" theme={{ color: '#2563EB', glow: 'rgba(37,99,235,0.12)' }}>
      <div style={{ position: 'relative', textAlign: 'center', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-pink p-6 rounded-3xl max-w-3xl mx-auto"
          style={{ border: '1px solid rgba(255,77,166,0.25)', position: 'relative', overflow: 'hidden' }}
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 3, -2, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', inset: 'auto auto 20px -35px', width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,77,166,0.18), transparent 70%)' }}
          />
          <motion.div
            animate={{ y: [0, 12, 0], x: [0, 14, -8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'absolute', top: 12, right: -24, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(100,255,218,0.16), transparent 70%)' }}
          />

          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 24, color: '#FF4DA6', marginBottom: 8 }}>
            A little treasure hunt for your heart
          </p>
          <p style={{ fontFamily: "'Inter',sans-serif", color: 'rgba(255,255,255,0.78)', lineHeight: 1.8, maxWidth: 720, margin: '0 auto' }}>
            Each pair you uncover reveals a tiny piece of the love story we are writing together. The more you match, the brighter this memory becomes.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, marginTop: 18 }}>
            <div className="glass rounded-2xl p-3" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
              <p style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Moves</p>
              <p style={{ fontSize: 22, fontFamily: "'Cinzel',serif", color: '#FFD700', marginTop: 4 }}>{moves}</p>
            </div>
            <div className="glass rounded-2xl p-3" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
              <p style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Progress</p>
              <p style={{ fontSize: 22, fontFamily: "'Cinzel',serif", color: '#64FFDA', marginTop: 4 }}>{progress}%</p>
            </div>
            <div className="glass rounded-2xl p-3" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
              <p style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Glow</p>
              <p style={{ fontSize: 22, fontFamily: "'Cinzel',serif", color: '#FF4DA6', marginTop: 4 }}>{streak}x</p>
            </div>
          </div>

          <div style={{ marginTop: 16, width: '100%', height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
              style={{ height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #FF4DA6, #64FFDA, #FFD700)' }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ marginTop: 20, color: 'rgba(255,255,255,0.82)', fontFamily: "'Inter',sans-serif", fontSize: 15 }}
        >
          {message}
        </motion.div>

        {hintEmoji && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999, background: 'rgba(100,255,218,0.12)', border: '1px solid rgba(100,255,218,0.25)', color: '#64FFDA' }}
          >
            <span style={{ fontSize: 18 }}>💡</span>
            <span>Hint: one of the remaining pairs carries {hintEmoji}</span>
          </motion.div>
        )}

        <AnimatePresence>
          {won && (
            <motion.div
              className="glass-pink p-6 rounded-3xl mb-8 max-w-md mx-auto"
              style={{ border: '1px solid rgba(255,77,166,0.35)', marginTop: 24 }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 140, damping: 14 }}
            >
              <motion.p animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }} transition={{ duration: 1.4, repeat: Infinity }} style={{ fontSize: 44 }}>
                🎉
              </motion.p>
              <p style={{ fontFamily: "'Cinzel',serif", fontSize: 20, color: '#FF4DA6', marginTop: 8 }}>You found them all!</p>
              <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 18, color: 'rgba(255,255,255,0.85)', marginTop: 8 }}>
                Every match feels like a promise kept, and every promise brings us closer to forever. ❤️
              </p>
              <motion.button
                onClick={init}
                className="btn-primary mt-4"
                style={{ cursor: 'none', fontFamily: "'Cinzel',serif", fontSize: 12, padding: '10px 24px' }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                Play Again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12, maxWidth: 430, margin: '24px auto 0' }}>
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              onClick={() => flip(i)}
              style={{ aspectRatio: '1', cursor: 'none', perspective: 700 }}
              initial={{ opacity: 0, rotateY: 180 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <motion.div
                animate={{ rotateY: isFlipped(i) ? 180 : 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d', minHeight: 80 }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 16,
                    background: matched.has(card.emoji) ? 'linear-gradient(135deg, rgba(100,255,218,0.24), rgba(124,58,237,0.24))' : 'rgba(37,99,235,0.16)',
                    border: matched.has(card.emoji) ? '1px solid rgba(100,255,218,0.45)' : '1px solid rgba(37,99,235,0.35)',
                    backfaceVisibility: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: matched.has(card.emoji) ? '0 0 20px rgba(100,255,218,0.2)' : '0 0 16px rgba(37,99,235,0.18)',
                  }}
                >
                  <span style={{ fontSize: 28, opacity: 0.45 }}>🧩</span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 16,
                    background: matched.has(card.emoji) ? 'linear-gradient(135deg, rgba(100,255,218,0.28), rgba(255,77,166,0.22))' : 'linear-gradient(135deg, rgba(37,99,235,0.34), rgba(124,58,237,0.32))',
                    border: matched.has(card.emoji) ? '1px solid rgba(100,255,218,0.6)' : '1px solid rgba(37,99,235,0.5)',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: matched.has(card.emoji) ? '0 0 24px rgba(100,255,218,0.28)' : '0 0 18px rgba(37,99,235,0.26)',
                  }}
                >
                  <span style={{ fontSize: 32, filter: 'drop-shadow(0 0 6px rgba(255,77,166,0.8))' }}>{card.emoji}</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.button
          onClick={init}
          style={{ marginTop: 24, cursor: 'none', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 999, padding: '10px 24px', color: 'rgba(255,255,255,0.72)', fontFamily: "'Cinzel',serif", fontSize: 12, letterSpacing: '0.15em' }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          Restart 🔄
        </motion.button>
      </div>
    </GiftPageBase>
  )
}
