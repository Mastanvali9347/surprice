import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import GiftPageBase from '../../components/GiftPageBase'
import { Music, Play, Pause, Heart, Sparkles } from 'lucide-react'

const SONGS = [
  {
    title: 'Neetho Unte Chalu',
    artist: 'Ramya Behara',
    notes: 'Soft, sweet, and forever ours',
    tag: 'Romantic',
    duration: '3:58',
    accent: '#FF5CA8',
    audio: new URL('../../assets/songs/3-Neetho Unte Chalu-SenSongsMp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Aakasam Yenatido',
    artist: 'Unknown',
    notes: 'A melody that feels like home',
    tag: 'Warm',
    duration: '4:12',
    accent: '#7C3AED',
    audio: new URL('../../assets/songs/Aakasam Yenatido - SenSongsMp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Ninne Ninne Kora',
    artist: 'Thanish, Madhavi Latha',
    notes: 'Pure joy in every note',
    tag: 'Playful',
    duration: '3:41',
    accent: '#34D399',
    audio: new URL('../../assets/songs/Ninne Ninne Kora  Nachavule  Thanish Madhavi Latha  ETV.mp3', import.meta.url).href,
  },
  {
    title: 'Vastha Nee Venuka',
    artist: 'Unknown',
    notes: 'The kind of song for our hearts',
    tag: 'Dreamy',
    duration: '4:27',
    accent: '#FB923C',
    audio: new URL('../../assets/songs/Vastha Nee Venuka-SenSongsMp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Yedho Yedho',
    artist: 'Unknown',
    notes: 'Energetic and full of magic',
    tag: 'Bold',
    duration: '3:54',
    accent: '#38BDF8',
    audio: new URL('../../assets/songs/Yedho Yedho Video Song  Sasirekha Parinayam Movie  Tarun, Genelia.mp3', import.meta.url).href,
  },

  // Uploaded Songs

  {
    title: 'Hello Guru',
    artist: 'SP Balasubrahmanyam',
    notes: 'A timeless romantic melody.',
    tag: 'Classic',
    duration: '4:30',
    accent: '#EF4444',
    audio: new URL('../../assets/songs/01_-_Hello_Guru - SenSongsMp3.co.mp3', import.meta.url).href,
  },
  {
    title: 'Maate Manthramu',
    artist: 'SP Balasubrahmanyam',
    notes: 'Love expressed through words.',
    tag: 'Love',
    duration: '4:45',
    accent: '#EC4899',
    audio: new URL('../../assets/songs/01 - Maate Manthramu - SenSongsMp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Kurisenu Virujalule',
    artist: 'Unknown',
    notes: 'Sweet nostalgic melody.',
    tag: 'Melody',
    duration: '4:40',
    accent: '#3B82F6',
    audio: new URL('../../assets/songs/01 -Kurisenu Virujalule [www.SenSongsMp3.co].mp3', import.meta.url).href,
  },
  {
    title: 'Nee Choopule',
    artist: 'Karthik, Chitra',
    notes: 'One of the most beautiful love songs.',
    tag: 'Romantic',
    duration: '4:18',
    accent: '#8B5CF6',
    audio: new URL('../../assets/songs/Nee Choopule - SenSongsmp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Yamuna Thatilo',
    artist: 'Unknown',
    notes: 'Peaceful evergreen classic.',
    tag: 'Classic',
    duration: '5:02',
    accent: '#06B6D4',
    audio: new URL('../../assets/songs/04 -  Yamuna Thatilo [www.SenSongsMp3.co].mp3', import.meta.url).href,
  },
  {
    title: 'Laali Laali',
    artist: 'Female Version',
    notes: 'A soothing lullaby.',
    tag: 'Soft',
    duration: '4:05',
    accent: '#F97316',
    audio: new URL('../../assets/songs/04 - Laali Laali (Female) [www.SenSongsMp3.co].mp3', import.meta.url).href,
  },
  {
    title: 'Om Namaha',
    artist: 'Unknown',
    notes: 'Divine and peaceful.',
    tag: 'Devotional',
    duration: '5:10',
    accent: '#FACC15',
    audio: new URL('../../assets/songs/07 -  Om Namaha [www.SenSongsMp3.co].mp3', import.meta.url).href,
  },
  {
    title: 'Devudu Karunisthadani',
    artist: 'Unknown',
    notes: 'Heart-touching devotional melody.',
    tag: 'Devotional',
    duration: '4:48',
    accent: '#10B981',
    audio: new URL('../../assets/songs/07 - Devudu Karunisthadani - SenSongsMp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Yedemaina Sakhi',
    artist: 'Unknown',
    notes: 'Beautiful emotional song.',
    tag: 'Emotional',
    duration: '4:32',
    accent: '#6366F1',
    audio: new URL('../../assets/songs/07 - Yedemaina Sakhi.mp3', import.meta.url).href,
  },
  {
    title: 'Janaki Kalaganaledu',
    artist: 'Unknown',
    notes: 'Evergreen Telugu melody.',
    tag: 'Evergreen',
    duration: '4:50',
    accent: '#E11D48',
    audio: new URL('../../assets/songs/Janaki Kalaganaledu - SenSongsMp3.Co.mp3', import.meta.url).href,
  },
  {
    title: 'Manohara',
    artist: 'Unknown',
    notes: 'A memorable romantic classic.',
    tag: 'Romantic',
    duration: '4:15',
    accent: '#14B8A6',
    audio: new URL('../../assets/songs/Manohara.mp3', import.meta.url).href,
  },
]

const notes = ['♩', '♪', '♫', '♬', '𝄞', '♬']

export default function Gift3() {
  const [playing, setPlaying] = useState(null)
  const [liked, setLiked] = useState({})
  const audioRef = useRef(null)

  useEffect(() => {
    if (!audioRef.current) return
    if (playing === null) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      return
    }

    const audio = audioRef.current
    audio.src = SONGS[playing].audio
    audio.play().catch(() => {})
  }, [playing])

  const togglePlay = (index) => {
    setPlaying((current) => (current === index ? null : index))
  }

  return (
    <GiftPageBase id={3} title="Favorite Song" emoji="🎵" theme={{ color: '#EC4899', glow: 'rgba(236,72,153,0.12)' }}>
      <div className="relative">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            style={{
              position: 'fixed',
              fontSize: 14 + (i % 4) * 5,
              color: ['#FF5FA2', '#8B5CF6', '#34D399'][i % 3],
              left: `${8 + i * 7}%`,
              top: `${16 + (i % 6) * 10}%`,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 0 8px currentColor)',
              zIndex: 2,
              opacity: 0.6,
            }}
            animate={{ y: [0, -28, 0], x: [0, 12 - (i % 3) * 8, 0], opacity: [0.25, 0.9, 0.25] }}
            transition={{ duration: 2.8 + i * 0.2, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          >
            {notes[i % 5]}
          </motion.span>
        ))}

        <motion.div className="text-center mb-10 sm:mb-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <motion.div
            style={{ fontSize: 80, filter: 'drop-shadow(0 0 30px #EC4899)', display: 'inline-block' }}
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎵
          </motion.div>
          <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 22, color: 'rgba(255,255,255,0.72)', marginTop: 12 }}>
            Songs that remind me of you, every single time 🎶
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: 12 }}>
              <Sparkles size={14} /> 5 songs for 5 moods
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: 12 }}>
              <Music size={14} /> Soft, dreamy & playful
            </span>
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4 sm:gap-5">
          {SONGS.map((song, i) => {
            const isPlaying = playing === i
            return (
              <motion.div
                key={i}
                className="glass-pink rounded-3xl p-4 sm:p-5 lg:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5"
                style={{ border: '1px solid rgba(236,72,153,0.25)', cursor: 'none', boxShadow: '0 16px 50px rgba(255,94,162,0.12)' }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(236,72,153,0.3)' }}
              >
                <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                  <motion.button
                    onClick={() => togglePlay(i)}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: '50%',
                      background: isPlaying ? 'linear-gradient(135deg,#fff,#FFE7F2)' : `linear-gradient(135deg,${song.accent},#7C3AED)`,
                      border: 'none',
                      cursor: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: isPlaying ? '0 0 20px rgba(255,255,255,0.2)' : `0 0 20px ${song.accent}`,
                    }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isPlaying ? <Pause size={18} color={song.accent} /> : <Play size={18} color="#fff" />}
                  </motion.button>

                  {isPlaying && (
                    <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 32, flexShrink: 0 }}>
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <motion.div
                          key={bar}
                          style={{ width: 3, background: song.accent, borderRadius: 2, boxShadow: `0 0 6px ${song.accent}` }}
                          animate={{ height: [8, 20 + bar * 4, 8, 16, 8] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: bar * 0.1, ease: 'easeInOut' }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ flex: 1, minWidth: 0, width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div>
                      <p style={{ fontFamily: "'Cinzel',serif", fontSize: 15, color: '#fff', fontWeight: 700, margin: 0 }}>{song.title}</p>
                      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>{song.artist}</p>
                    </div>
                    <span style={{ padding: '6px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.10)', color: '#fff', fontSize: 11, whiteSpace: 'nowrap' }}>{song.duration}</span>
                  </div>
                  <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: 13, color: song.accent, marginTop: 8 }}>{song.notes}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                    <span style={{ padding: '5px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 11 }}>{song.tag}</span>
                    <span style={{ padding: '5px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 11 }}>
                      <Music size={13} style={{ display: 'inline-block', marginRight: 4, verticalAlign: 'middle' }} /> Favorite vibe
                    </span>
                  </div>
                </div>

                <motion.button
                  onClick={() => setLiked((l) => ({ ...l, [i]: !l[i] }))}
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '999px', cursor: 'none', flexShrink: 0, padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 'auto', alignSelf: 'center' }}
                  whileHover={{ scale: 1.16 }}
                  whileTap={{ scale: 0.88 }}
                >
                  <Heart size={20} color={liked[i] ? '#FF4DA6' : 'rgba(255,255,255,0.35)'} fill={liked[i] ? '#FF4DA6' : 'none'} style={{ filter: liked[i] ? 'drop-shadow(0 0 6px #FF4DA6)' : 'none' }} />
                </motion.button>
              </motion.div>
            )
          })}
        </div>
        <audio ref={audioRef} preload="auto" />
      </div>
    </GiftPageBase>
  )
}
