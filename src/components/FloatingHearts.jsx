import { motion } from 'framer-motion'

const hearts = ['💕', '💖', '💗', '🌸', '✨', '🦋', '🌷', '💝']

export default function FloatingHearts({ count = 15 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 37) % 100
        const delay = (i * 0.7) % 8
        const duration = 8 + (i % 5)
        const size = 16 + (i % 4) * 8
        const emoji = hearts[i % hearts.length]

        return (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: `${left}vw`, opacity: 0 }}
            animate={{
              y: '-10vh',
              x: [`${left}vw`, `${left + 8}vw`, `${left - 5}vw`, `${left}vw`],
              opacity: [0, 0.7, 0.7, 0],
              rotate: [0, 15, -10, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              fontSize: `${size}px`,
              filter: 'drop-shadow(0 2px 4px rgba(255,107,138,0.2))',
            }}
          >
            {emoji}
          </motion.div>
        )
      })}
    </div>
  )
}
