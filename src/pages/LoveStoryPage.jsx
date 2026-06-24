import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import FloatingHearts from '../components/FloatingHearts'
import ThoughtModal from '../components/ThoughtModal'

function MoonScene() {
  const [cloudsMoved, setCloudsMoved] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'relative',
        height: '320px',
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #2d2d4a 50%, #4a3a5a 100%)',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-lg)',
      }}
      onClick={() => setCloudsMoved(!cloudsMoved)}
    >
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '2px',
            height: '2px',
            background: 'white',
            borderRadius: '50%',
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 60}%`,
            boxShadow: '0 0 4px white',
          }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.1 }}
        />
      ))}

      <motion.div
        animate={{
          x: cloudsMoved ? 200 : 0,
          opacity: cloudsMoved ? 0 : 1,
        }}
        transition={{ duration: 2, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '20%', left: '15%', fontSize: '80px', zIndex: 2 }}
      >
        🌙
      </motion.div>

      <motion.div
        animate={{ x: cloudsMoved ? -120 : 0 }}
        transition={{ duration: 2.5, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '15%', left: '5%', fontSize: '70px', zIndex: 3 }}
      >
        ☁️
      </motion.div>
      <motion.div
        animate={{ x: cloudsMoved ? -100 : 0 }}
        transition={{ duration: 2, ease: 'easeInOut', delay: 0.2 }}
        style={{ position: 'absolute', top: '25%', left: '20%', fontSize: '50px', zIndex: 3 }}
      >
        ☁️
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: cloudsMoved ? 1 : 0 }}
        transition={{ duration: 1, delay: cloudsMoved ? 1 : 0 }}
        style={{
          position: 'absolute',
          bottom: '20px',
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#f5f0e0',
          fontFamily: 'var(--font-script)',
          fontSize: '22px',
          padding: '0 20px',
        }}
      >
        "Even the moon hides behind the clouds when I tell them about you — because nothing shines brighter than my love for you."
      </motion.div>

      <div style={{
        position: 'absolute',
        bottom: '10px',
        right: '15px',
        fontSize: '12px',
        color: 'rgba(255,255,255,0.5)',
      }}>
        👆 Tap to reveal the moon
      </div>
    </motion.div>
  )
}

function BeachScene() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'relative',
        height: '320px',
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #87ceeb 0%, #b0d8e8 30%, #f4e4c1 60%, #e8d09c 100%)',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <motion.div
        animate={{ x: [-20, 220, -20] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '10%', fontSize: '40px' }}
      >
        ☁️
      </motion.div>
      <motion.div
        animate={{ x: [250, -50, 250] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '5%', fontSize: '30px' }}
      >
        ☁️
      </motion.div>

      <div style={{
        position: 'absolute',
        top: '35%',
        left: 0,
        right: 0,
        height: '25%',
        background: 'linear-gradient(180deg, #4a9bc7, #6ec5e8)',
        overflow: 'hidden',
      }}>
        <motion.div
          animate={{ x: [-30, 250, -30], y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '20%', fontSize: '24px' }}
        >
          🌊
        </motion.div>
        <motion.div
          animate={{ x: [200, -30, 200], y: [5, 0, 5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '50%', fontSize: '20px' }}
        >
          🌊
        </motion.div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '35%',
        background: 'linear-gradient(180deg, #f4e4c1, #e8d09c)',
      }} />

      <motion.div
        animate={{ y: [0, -3, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ position: 'absolute', bottom: '15%', left: '15%', fontSize: '40px' }}
      >
        🏖️
      </motion.div>

      <motion.div
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ position: 'absolute', bottom: '20%', right: '20%', fontSize: '35px' }}
      >
        🌴
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        style={{
          position: 'absolute',
          bottom: '15px',
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#5a4a3a',
          fontFamily: 'var(--font-script)',
          fontSize: '20px',
          padding: '0 20px',
          textShadow: '0 1px 3px rgba(255,255,255,0.5)',
        }}
      >
        "Walking barefoot on the sand with you, I realized — every wave that touches the shore is like my heart reaching for yours."
      </motion.div>
    </motion.div>
  )
}

function HatScene() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'relative',
        height: '320px',
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #fff8f0 0%, #ffe8d0 50%, #f5d4b0 100%)',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ fontSize: '60px', position: 'absolute', top: '20%', left: '20%' }}
      >
        👒
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [3, -3, 3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ fontSize: '55px', position: 'absolute', top: '25%', right: '20%' }}
      >
        🎩
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ fontSize: '50px', position: 'absolute', bottom: '30%', left: '50%', transform: 'translateX(-50%)' }}
      >
        💕
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        style={{
          position: 'absolute',
          bottom: '20px',
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#8a5a3a',
          fontFamily: 'var(--font-script)',
          fontSize: '20px',
          padding: '0 20px',
        }}
      >
        "You wore that silly hat and I fell in love all over again. It's not the big moments — it's the way you make me laugh in the smallest ones."
      </motion.div>
    </motion.div>
  )
}

const storyChapters = [
  {
    emoji: '🌅',
    title: 'The Beginning',
    color: '#f5b04a',
    messages: [
      "Every love story has a beginning, and ours started with a single moment — a glance, a smile, a feeling that something special was about to happen.",
      "I didn't know it then, but that moment would change everything. You walked in and the world shifted, just a little, just enough to make room for something extraordinary.",
    ],
  },
  {
    emoji: '💫',
    title: 'Falling for You',
    color: '#e8788a',
    messages: [
      "It wasn't one big moment. It was a thousand small ones. The way you said my name. The way you remembered the little things I mentioned once and never repeated.",
      "I fell slowly, then all at once. Like a sunrise that takes its time and then suddenly — it's morning, and everything is bathed in golden light.",
    ],
  },
  {
    emoji: '💞',
    title: 'Our Connection',
    color: '#7bc99e',
    messages: [
      "We've built something beautiful together, even though we don't live in the same home. Every moment we share is precious because we choose it — we choose each other, every single day.",
      "Our love isn't built on routine or proximity. It's built on the way I feel when I'm with you, the way I carry you with me everywhere I go. You're always with me — when I wake up, when I sleep, in every breath in between.",
    ],
  },
  {
    emoji: '🤝',
    title: 'Through Everything',
    color: '#6ec5b8',
    messages: [
      "Life isn't always easy, but having you by my side makes every challenge feel conquerable. You are my partner, my teammate, my favorite person to figure things out with.",
      "We've grown together, learned together, and become better versions of ourselves because of each other. That's the most beautiful kind of love — the kind that makes you more yourself, not less.",
    ],
  },
  {
    emoji: '🔮',
    title: 'Our Future',
    color: '#9b7ec9',
    messages: [
      "I think about our future and I smile. All the adventures waiting for us, all the memories we haven't made yet, all the days that will become extraordinary just because we're together.",
      "Having you in my life feels like this is what I was always dreaming of. Whatever comes next, I want to face it with you. Today, tomorrow, and all the days after that. You are my always.",
    ],
  },
]

export default function LoveStoryPage() {
  const [activeChapter, setActiveChapter] = useState(null)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <FloatingHearts count={12} />

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '900px',
          margin: '0 auto',
          padding: '100px 24px 60px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="script-text"
            style={{
              fontSize: 'clamp(36px, 6vw, 56px)',
              color: 'var(--primary)',
              marginBottom: '12px',
            }}
          >
            Our Love Story
          </motion.h1>
          <p style={{ fontSize: '17px', color: 'var(--text)', maxWidth: '600px', margin: '0 auto' }}>
            Every great love has its chapters. Here are glimpses of ours — moments I carry in my heart. 🌙
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '48px' }}>
          <MoonScene />
          <BeachScene />
          <HatScene />
        </div>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px', fontFamily: 'var(--font-script)', color: 'var(--rose)' }}>
            The Chapters of Us
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-light)', marginTop: '8px' }}>
            Tap each chapter to read more
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '16px',
        }}>
          {storyChapters.map((ch, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveChapter(ch)}
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '24px 16px',
                boxShadow: 'var(--shadow-md)',
                border: '2px solid transparent',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = ch.color }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'transparent' }}
            >
              <span style={{ fontSize: '40px' }}>{ch.emoji}</span>
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-h)' }}>{ch.title}</span>
            </motion.button>
          ))}
        </div>
      </motion.section>

      <ThoughtModal
        isOpen={!!activeChapter}
        onClose={() => setActiveChapter(null)}
        title={activeChapter?.title}
        emoji={activeChapter?.emoji}
        messages={activeChapter?.messages}
        accentColor={activeChapter?.color}
      />
    </div>
  )
}
