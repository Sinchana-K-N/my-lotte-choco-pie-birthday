import { motion } from 'framer-motion'
import { useState } from 'react'
import FloatingHearts from '../components/FloatingHearts'
import ThoughtModal from '../components/ThoughtModal'

const thoughtButtons = [
  {
    emoji: '💗',
    label: 'My Heart',
    color: '#e8788a',
    title: 'What My Heart Says',
    messages: [
      "Every time I look at you, my heart skips a beat. You came into my life and made everything brighter, warmer, more beautiful.",
      "I always feel like you're with me — when I wake up, when I go to sleep, in every moment in between. You're my first thought in the morning and my last thought at night.",
      "Having you in my life feels like this is exactly what I was dreaming of. You are my dream come true, and I love you more than words can hold.",
    ],
  },
  {
    emoji: '🌟',
    label: 'Why You',
    color: '#f5b04a',
    title: 'Why It\'s Always Been You',
    messages: [
      "It's the way you laugh at your own jokes before you even finish them. It's the way you look when you're concentrating really hard on something.",
      "It's how you love your animals so much and respect your family so deeply. The way you care for every little creature — your dogs, your fish, your birds — shows me the size of your heart.",
      "I like everything about you, everything you do. You make every day feel extraordinary just by being you.",
    ],
  },
  {
    emoji: '🌸',
    label: 'Little Things',
    color: '#e85a8e',
    title: 'The Little Things I Love',
    messages: [
      "The way you smile when you see your pets. The way you talk to them like they understand every word. (They do, by the way.)",
      "How you always make sure everyone around you is okay before you take care of yourself. How you never ask for credit for being wonderful. How deeply you respect and love your family.",
      "Your hands, your voice, your silly moments, your serious moments. I love everything you do. Every version of you is my favorite version.",
    ],
  },
  {
    emoji: '🦋',
    label: 'My Promise',
    color: '#7bc99e',
    title: 'My Promise To You',
    messages: [
      "I promise to be your person — through the beautiful days and the hard ones, through the adventures and the quiet moments.",
      "I promise to celebrate you, to support you, to believe in you even when you forget to believe in yourself. I promise to always be there, even when we're apart — because you're always with me in my heart.",
      "I promise to love you not just on the easy days, but especially on the difficult ones. You are my always, and I am yours.",
    ],
  },
]

export default function HomePage({ setCurrentPage }) {
  const [activeThought, setActiveThought] = useState(null)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <FloatingHearts count={20} />

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '800px',
          margin: '0 auto',
          padding: '120px 24px 60px',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
          style={{ fontSize: '80px', marginBottom: '20px' }}
        >
          💝
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="script-text"
          style={{
            fontSize: 'clamp(40px, 8vw, 72px)',
            background: 'linear-gradient(135deg, var(--primary), var(--rose), var(--accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '16px',
            lineHeight: 1.2,
          }}
        >
          Happy Birthday, My Love
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            fontSize: 'clamp(16px, 3vw, 20px)',
            color: 'var(--text)',
            maxWidth: '600px',
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}
        >
          I made this little world just for you — filled with your pets, our memories, and all the love I carry for you every single day. Tap around, explore, and let every corner remind you how much you mean to me.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          {thoughtButtons.map((btn, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveThought(btn)}
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '24px 16px',
                boxShadow: 'var(--shadow-md)',
                border: '2px solid transparent',
                transition: 'border-color 0.3s',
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
          transition={{ delay: 1.5 }}
          style={{ marginTop: '48px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentPage('animals')}
            style={{
              padding: '14px 28px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, var(--primary), var(--rose))',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
              boxShadow: 'var(--shadow-md)',
            }}
          >
            🐾 Meet Your Pets
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentPage('lovestory')}
            style={{
              padding: '14px 28px',
              borderRadius: '24px',
              background: 'white',
              color: 'var(--text-h)',
              fontSize: '16px',
              fontWeight: 600,
              boxShadow: 'var(--shadow-md)',
              border: '2px solid var(--border)',
            }}
          >
            🌙 Our Love Story
          </motion.button>
        </motion.div>
      </motion.section>

      <ThoughtModal
        isOpen={!!activeThought}
        onClose={() => setActiveThought(null)}
        title={activeThought?.title}
        emoji={activeThought?.emoji}
        messages={activeThought?.messages}
        accentColor={activeThought?.color}
      />
    </div>
  )
}
