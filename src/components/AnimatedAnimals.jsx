import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

function useSpeech() {
  const [speaking, setSpeaking] = useState(false)
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    setSupported('speechSynthesis' in window)
  }, [])

  const speak = (text, opts = {}) => {
    if (!supported) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = opts.rate || 0.9
    utterance.pitch = opts.pitch || 1.1
    utterance.volume = opts.volume || 1

    const voices = window.speechSynthesis.getVoices()
    if (opts.voiceType === 'female' && voices.length > 0) {
      const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Victoria') || v.name.includes('Google UK English Female'))
      if (femaleVoice) utterance.voice = femaleVoice
    } else if (opts.voiceType === 'male' && voices.length > 0) {
      const maleVoice = voices.find(v => v.name.includes('Male') || v.name.includes('Daniel') || v.name.includes('Google UK English Male'))
      if (maleVoice) utterance.voice = maleVoice
    }

    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  return { speak, stop, speaking, supported }
}

function SpeakingIndicator({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            zIndex: 10,
            boxShadow: '0 2px 8px rgba(232,120,138,0.4)',
          }}
        >
          🔊
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AnimalCard({ children, title, subtitle, onClick, speaking, accentColor }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      style={{
        background: 'white',
        borderRadius: '24px',
        padding: '32px 24px',
        boxShadow: speaking ? `0 0 40px ${accentColor}40` : 'var(--shadow-md)',
        border: `2px solid ${speaking ? accentColor : 'var(--border)'}`,
        position: 'relative',
        overflow: 'visible',
        cursor: 'pointer',
        transition: 'box-shadow 0.3s, border-color 0.3s',
      }}
      onClick={onClick}
    >
      <SpeakingIndicator visible={speaking} />
      <div style={{ height: '200px', position: 'relative', overflow: 'hidden', borderRadius: '16px', marginBottom: '20px' }}>
        {children}
      </div>
      <h3 style={{ fontSize: '20px', textAlign: 'center', marginBottom: '6px' }}>{title}</h3>
      <p style={{ fontSize: '14px', textAlign: 'center', color: 'var(--text-light)' }}>{subtitle}</p>
    </motion.div>
  )
}

export function GermanShepherd() {
  const { speak, stop, speaking } = useSpeech()
  const message ="If loyalty had a face, it would look a little like me. But today, I'm happy because someone loves you as fiercely as I would."

  const handleClick = () => {
    if (speaking) { stop() } else { speak(message, { voiceType: 'male', rate: 0.85, pitch: 0.8 }) }
  }

  return (
    <AnimalCard title="Rex the German Shepherd" subtitle="Your loyal protector" onClick={handleClick} speaking={speaking} accentColor="#a0703a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #d4a574 0%, #c4956a 50%, #b8854f 100%)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(180deg, transparent, rgba(139,90,43,0.3))' }} />
        <motion.div animate={speaking ? { rotate: [-5, 5, -5], y: [0, -3, 0] } : { y: [0, -5, 0] }} transition={{ duration: speaking ? 0.4 : 3, repeat: Infinity, ease: 'easeInOut' }} style={{ fontSize: '100px', position: 'relative', zIndex: 2 }}>🐕</motion.div>
        <motion.div animate={speaking ? { x: [0, 15, -10, 0], y: [0, -20, -15, 0], opacity: [0, 1, 1, 0], scale: [0.5, 1, 1.2, 0] } : { opacity: 0 }} transition={{ duration: 1.5, repeat: speaking ? Infinity : 0, ease: 'easeOut' }} style={{ position: 'absolute', fontSize: '40px', top: '30%', left: '50%', zIndex: 3 }}>💗</motion.div>
        <motion.div animate={speaking ? { scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] } : { opacity: 0 }} transition={{ duration: 0.3, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '30px', top: '55%', zIndex: 3 }}>👅</motion.div>
      </div>
    </AnimalCard>
  )
}

export function ShihTzu() {
  const { speak, stop, speaking } = useSpeech()
  const message = "I may be tiny, but my love is huge. Just like her heart, it's always following you wherever you go."

  const handleClick = () => {
    if (speaking) { stop() } else { speak(message, { voiceType: 'female', rate: 1.1, pitch: 1.8 }) }
  }

  return (
    <AnimalCard title="Mochi the Shih Tzu" subtitle="Your tiny ball of fluff" onClick={handleClick} speaking={speaking} accentColor="#d4a0b8">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #fce4ec 0%, #f8c8d8 50%, #f4b0c8 100%)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <motion.div animate={speaking ? { rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] } : { y: [0, -8, 0], rotate: [0, -3, 3, 0] }} transition={{ duration: speaking ? 0.5 : 2.5, repeat: Infinity, ease: 'easeInOut' }} style={{ fontSize: '90px', position: 'relative', zIndex: 2 }}>🐶</motion.div>
        <motion.div animate={speaking ? { y: [-10, -30, -10], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] } : { opacity: 0 }} transition={{ duration: 1.2, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '24px', top: '20%', left: '30%' }}>✨</motion.div>
        <motion.div animate={speaking ? { y: [-5, -25, -5], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] } : { opacity: 0 }} transition={{ duration: 1.2, delay: 0.3, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '20px', top: '25%', right: '30%' }}>💕</motion.div>
      </div>
    </AnimalCard>
  )
}

export function Fish() {
  const { speak, stop, speaking } = useSpeech()
  const message = "Glub glub! Happy Birthday! I may live underwater, but even I know today is a special day for a special human."

  const handleClick = () => {
    if (speaking) { stop() } else { speak(message, { voiceType: 'female', rate: 0.95, pitch: 1.3 }) }
  }

  return (
    <AnimalCard title="Bubbles the Fish" subtitle="Your aquatic friend" onClick={handleClick} speaking={speaking} accentColor="#4a9bc7">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #6ec5e8 0%, #4a9bc7 50%, #2a6a8e 100%)', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', background: 'linear-gradient(180deg, transparent, rgba(42,106,142,0.5))' }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div key={i} animate={{ y: [200, -20], x: [0, Math.sin(i) * 20, 0], opacity: [0, 0.8, 0], scale: [0.5, 1, 0.3] }} transition={{ duration: 3 + i, delay: i * 0.6, repeat: Infinity, ease: 'easeOut' }} style={{ position: 'absolute', left: `${15 + i * 18}%`, width: `${8 + i * 3}px`, height: `${8 + i * 3}px`, borderRadius: '50%', background: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.3)' }} />
        ))}
        <motion.div animate={{ x: [20, 180, 20], y: [60, 40, 80, 60], rotateY: [0, 0, 180, 180, 360] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', fontSize: '50px', top: '40%' }}>🐟</motion.div>
        <motion.div animate={{ x: [180, 20, 180], y: [100, 120, 90, 100], rotateY: [180, 180, 0, 0, 360] }} transition={{ duration: 7, delay: 1, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', fontSize: '35px', top: '20%' }}>🐠</motion.div>
        <motion.div animate={{ x: [100, 50, 100], y: [130, 110, 130], rotateY: [0, 0, 180, 180, 360] }} transition={{ duration: 8, delay: 2, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', fontSize: '30px', top: '10%' }}>🐡</motion.div>
        <motion.div animate={speaking ? { y: [140, 100, 140], scale: [1, 1.2, 1] } : {}} transition={{ duration: 1, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '45px', left: '45%', top: '30%' }}>🐟</motion.div>
      </div>
    </AnimalCard>
  )
}

export function Bird() {
  const { speak, stop, speaking } = useSpeech()
  const message = "Tweet tweet! May your dreams fly as high and as freely as my wings."

  const handleClick = () => {
    if (speaking) { stop() } else { speak(message, { voiceType: 'female', rate: 1.0, pitch: 1.5 }) }
  }

  return (
    <AnimalCard title="Sky the Bird" subtitle="Your free spirit" onClick={handleClick} speaking={speaking} accentColor="#7bc99e">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #c5e3f0 0%, #a8d4e8 50%, #8ec5d8 100%)', borderRadius: '16px', overflow: 'hidden' }}>
        <motion.div style={{ position: 'absolute', top: '20%', left: '10%', width: '60px', height: '25px', background: 'rgba(255,255,255,0.6)', borderRadius: '50%', filter: 'blur(8px)' }} animate={{ x: [0, 50, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 8, repeat: Infinity }} />
        <motion.div style={{ position: 'absolute', top: '15%', right: '15%', width: '50px', height: '20px', background: 'rgba(255,255,255,0.5)', borderRadius: '50%', filter: 'blur(6px)' }} animate={{ x: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 6, repeat: Infinity, delay: 1 }} />
        <motion.div animate={{ x: [20, 160, 20], y: [40, 20, 60, 40], rotate: [0, 5, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', fontSize: '45px', top: '30%' }}>🐦</motion.div>
        <motion.div animate={speaking ? { y: [80, 30, 80], x: [60, 120, 60], rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] } : {}} transition={{ duration: 2, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '35px', top: '40%', left: '30%' }}>🕊️</motion.div>
        <motion.div animate={speaking ? { y: [100, 50, 100], x: [120, 80, 120], opacity: [0, 1, 0] } : { opacity: 0 }} transition={{ duration: 1.5, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '20px', top: '50%' }}>🎵</motion.div>
      </div>
    </AnimalCard>
  )
}

export function Cat() {
  const { speak, stop, speaking } = useSpeech()
  const message = "I don't usually say nice things, but you're definitely worthy of extra purrs and affection today. You understand me like no one else. Purrrr..."

  const handleClick = () => {
    if (speaking) { stop() } else { speak(message, { voiceType: 'female', rate: 0.85, pitch: 1.2 }) }
  }

  return (
    <AnimalCard title="Luna the Cat" subtitle="Your independent cuddler" onClick={handleClick} speaking={speaking} accentColor="#9b7ec9">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #f5eef7 0%, #e8d5f0 50%, #d4bce0 100%)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <motion.div animate={speaking ? { rotate: [0, -8, 8, 0], scale: [1, 1.05, 1] } : { y: [0, -6, 0] }} transition={{ duration: speaking ? 0.6 : 3, repeat: Infinity, ease: 'easeInOut' }} style={{ fontSize: '90px', position: 'relative', zIndex: 2 }}>🐱</motion.div>
        <motion.div animate={speaking ? { opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5], y: [0, -20, -40] } : { opacity: 0 }} transition={{ duration: 1, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '24px', top: '30%', left: '40%' }}>💜</motion.div>
      </div>
    </AnimalCard>
  )
}

export function Bunny() {
  const { speak, stop, speaking } = useSpeech()
  const message = "Hippity hop! I'm your bunny rabbit! You always give me the freshest veggies and the coziest hay. I bounce with joy every time I see you. You're my favorite person, and I'll hop into your heart forever!"

  const handleClick = () => {
    if (speaking) { stop() } else { speak(message, { voiceType: 'female', rate: 1.15, pitch: 1.6 }) }
  }

  return (
    <AnimalCard title="Cottontail the Bunny" subtitle="Your bouncy companion" onClick={handleClick} speaking={speaking} accentColor="#f5b04a">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #f4e4c1 0%, #f0d4a0 50%, #e8c480 100%)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <motion.div animate={speaking ? { y: [0, -15, 0], rotate: [0, -5, 5, 0] } : { y: [0, -10, 0] }} transition={{ duration: speaking ? 0.5 : 1.5, repeat: Infinity, ease: 'easeInOut' }} style={{ fontSize: '85px',position: 'relative', zIndex: 2 }}>🐰</motion.div>
        <motion.div animate={speaking ? { y: [0, -25, 0], x: [0, 10, 0], opacity: [0, 1, 0] } : { opacity: 0 }} transition={{ duration: 1, repeat: speaking ? Infinity : 0 }} style={{ position: 'absolute', fontSize: '22px', top: '25%', left: '35%' }}>🥕</motion.div>
      </div>
    </AnimalCard>
  )
}
