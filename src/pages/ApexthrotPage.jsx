import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import FloatingHearts from '../components/FloatingHearts'
import ThoughtModal from '../components/ThoughtModal'

const confetti = ['🎉', '🎊', '✨', '🌟', '💫', '🥳', '🎈', '🎆', '🎇', '💖']

function ConfettiBurst() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {Array.from({ length: 40 }).map((_, i) => {
        const left = (i * 17) % 100
        const delay = (i * 0.15) % 5
        const duration = 3 + (i % 4)
        const emoji = confetti[i % confetti.length]

        return (
          <motion.div
            key={i}
            initial={{ y: -50, x: `${left}vw`, opacity: 0, rotate: 0 }}
            animate={{
              y: '110vh',
              x: [`${left}vw`, `${left + 15}vw`, `${left - 10}vw`],
              opacity: [0, 1, 1, 0],
              rotate: [0, 360, 720],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: 'easeIn',
            }}
            style={{
              position: 'absolute',
              fontSize: '20px',
            }}
          >
            {emoji}
          </motion.div>
        )
      })}
    </div>
  )
}

const finalMessages = [
  {
    emoji: '🎉',
    label: 'Congratulations!',
    color: '#f5b04a',
    title: 'A New Beginning',
    messages: [
      "Congratulations on the new beginning of Apexthrot! I am so incredibly proud of you for stepping into this new chapter with courage and passion.",
      "You've worked so hard to get here, and watching you pursue your dreams has been one of the greatest honors of my life. You inspire me every single day.",
      "This is just the start. Everything you've built, everything you've dreamed, it's all leading to this moment. And I'll be right here beside you, cheering you on, every step of the way.",
    ],
  },
  {
    emoji: '🚀',
    label: 'My Belief in You',
    color: '#6ec5b8',
    title: 'I Believe In You',
    messages: [
      "I've watched you pour your heart into Apexthrot. The late nights, the dedication, the moments of doubt you pushed through — I saw all of it.",
      "You are capable of more than you know. You have a vision that matters, and the determination to make it real. Don't ever let anyone make you forget that — including yourself.",
      "Whatever Apexthrot becomes, it's already a success in my eyes, because it came from you. And everything you touch turns into something beautiful.",
    ],
  },
  {
    emoji: '💗',
    label: 'My Final Words',
    color: '#e8788a',
    title: 'Everything I Want To Say',
    messages: [
      "Happy birthday, my love. You are the best thing that ever happened to me, and I mean that with every fiber of my being.",
      "I love you for who you are, not just for what you do. I love your kindness, your humor, your heart, your passion, your silliness, your seriousness, your everything.",
      "Here's to another year of you. Another year of us. Another year of love, laughter, pets, adventures, and all the beautiful moments that make life worth living.",
      "You are my person. Today, tomorrow, and always. Happy birthday. 💗",
    ],
  },
]

export default function ApexthrotPage() {
  const [activeMessage, setActiveMessage] = useState(null)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden', background: 'linear-gradient(135deg, #fff8f0 0%, #ffe8d0 30%, #fff0f3 60%, #f5eef7 100%)' }}>
      <FloatingHearts count={25} />
      {showConfetti && <ConfettiBurst />}

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '800px',
          margin: '0 auto',
          padding: '120px 24px 80px',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.3 }}
          style={{ fontSize: '80px', marginBottom: '20px' }}
        >
          🎉
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="script-text"
          style={{
            fontSize: 'clamp(40px, 8vw, 72px)',
            background: 'linear-gradient(135deg, var(--accent), var(--primary), var(--rose))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '16px',
          }}
        >
          Congratulations!
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            display: 'inline-block',
            padding: '8px 24px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, var(--accent), var(--primary))',
            color: 'white',
            fontSize: '20px',
            fontWeight: 600,
            marginBottom: '32px',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          ✨ Apexthrot ✨
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            fontSize: 'clamp(16px, 3vw, 20px)',
            color: 'var(--text)',
            maxWidth: '600px',
            margin: '0 auto 48px',
            lineHeight: 1.7,
          }}
        >
          A new beginning. A new adventure. A new chapter that you've worked so hard to start. I couldn't be prouder, and I couldn't be more excited to watch you soar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          {finalMessages.map((btn, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveMessage(btn)}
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
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = btn.color }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'transparent' }}
            >
              <span style={{ fontSize: '36px' }}>{btn.emoji}</span>
              <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-h)' }}>{btn.label}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          style={{
            marginTop: '64px',
            padding: '32px',
            background: 'rgba(255,255,255,0.6)',
            borderRadius: '24px',
            backdropFilter: 'blur(10px)',
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ fontSize: '40px', marginBottom: '16px' }}
          >
            💗
          </motion.div>
          <p className="script-text" style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '12px' }}>
            Happy Birthday, My Love
          </p>
          <p style={{ fontSize: '15px', color: 'var(--text-light)', lineHeight: 1.7 }}>
            This whole world — every page, every animal, every word — was made with love, just for you. Because your happiness means everything to me. Today, tomorrow, and always. 💕
          </p>
        </motion.div>
      </motion.section>

      <ThoughtModal
        isOpen={!!activeMessage}
        onClose={() => setActiveMessage(null)}
        title={activeMessage?.title}
        emoji={activeMessage?.emoji}
        messages={activeMessage?.messages}
        accentColor={activeMessage?.color}
      />
    </div>
  )
}
