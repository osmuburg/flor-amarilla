import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

const COUNT = 12

function random(min, max) {
  return Math.random() * (max - min) + min
}

const FlowerSVG = ({ size = 100 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g" cx="50%" cy="40%">
        <stop offset="0%" stopColor="#FFE082" />
        <stop offset="100%" stopColor="#FFC107" />
      </radialGradient>
    </defs>
    <circle cx="32" cy="32" r="10" fill="#FFD54F"/>
    {/* pétalos */}
    {[...Array(8)].map((_, i) => {
      const angle = (i * Math.PI * 2) / 8
      const cx = 32 + 18 * Math.cos(angle)
      const cy = 32 + 18 * Math.sin(angle)
      return <ellipse key={i} cx={cx} cy={cy} rx="10" ry="7" fill="#FFEB3B" />
    })}
  </svg>
)

const FloatingFlower = ({ index }) => {
  const startX = random(-10, 110) // en vw
  const size = random(80, 150) // más grandes
  const duration = random(10, 18)
  const delay = random(0, 6)

  const xWobble = random(-8, 8)

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${startX}vw`,
        pointerEvents: 'none',
        zIndex: 1
      }}
      initial={{ y: '110vh', opacity: 0, rotate: random(-20, 20) }}
      animate={{ y: ['110vh', '-20vh'], x: [`${startX}vw`, `${startX + xWobble}vw`], opacity: [0.7, 1, 0.8], rotate: [0, 10, -5, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut'
      }}
    >
      <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <FlowerSVG size={size} />
      </div>
    </motion.div>
  )
}

function BackgroundMusic() {
  useEffect(() => {
    const audio = new Audio(import.meta.env.BASE_URL + 'music.mp3')
    audio.loop = true
    audio.volume = 0.22
    audio.play().catch(() => {
      // autoplay puede bloquearse en móviles; aún así dejamos el audio preparado.
      console.log('Autoplay bloqueado — se reproducirá cuando el usuario interactúe.')
    })
    // pausa al desmontar
    return () => audio.pause()
  }, [])
  return null
}

export default function App() {
  return (
    <div className="page">
      <BackgroundMusic />
      {/* contenedor de flores */}
      <div className="flowers-layer" aria-hidden>
        {Array.from({ length: COUNT }).map((_, i) => <FloatingFlower key={i} index={i} />)}
      </div>

      {/* mensaje centrado */}
      <div className="message-layer">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="message-box"
        >
          <h1>Para ti, mi flor amarilla 🌼</h1>
          <p>Que cada día sea un pétalo más de nuestra historia. — Te quiero 💛</p>
        </motion.div>
      </div>

      {/* opcional: pequeña nota abajo */}
      <div className="footer-note"></div>
    </div>
  )
}
