import { useState, useEffect } from 'react'
import karenImg from '../imports/image-2.png'
import { useLang } from '@/LangContext'

interface Props {
  onRestart: () => void
}

const petals = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: (i * 10 + 3) % 100,
  delay: (i * 0.9) % 6,
  size: 0.7 + (i % 3) * 0.3,
}))

const hearts = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: (i * 12.5 + 5) % 100,
  delay: (i * 0.7) % 5,
  size: 0.8 + (i % 3) * 0.4,
}))

const sparkles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: (i * 8.5 + 3) % 100,
  left: (i * 7.3 + 7) % 100,
  dur: 2 + (i % 3),
  delay: (i * 0.5) % 3,
  size: 0.5 + (i % 2) * 0.3,
}))

export default function PageFinal({ onRestart }: Props) {
  const { t } = useLang()
  const f = t.final
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    const startDelay = setTimeout(() => {
      setTyping(true)
      let i = 0
      const interval = setInterval(() => {
        i++
        setDisplayed(f.message.slice(0, i))
        if (i >= f.message.length) {
          clearInterval(interval)
          setTyping(false)
          setDone(true)
        }
      }, 38)
      return () => clearInterval(interval)
    }, 1400)
    return () => clearTimeout(startDelay)
  }, [f.message])

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-16"
      style={{ background: 'linear-gradient(160deg, #fdf2f5 0%, #fff0f5 40%, #fce8f0 100%)' }}
    >
      {/* Falling petals */}
      {petals.map(p => (
        <div
          key={p.id}
          className="fixed pointer-events-none select-none"
          style={{
            left: `${p.left}%`,
            top: '-5%',
            fontSize: `${p.size}rem`,
            animation: `petalFall ${8 + p.delay}s ${p.delay}s ease-in-out infinite`,
            opacity: 0.5,
          }}
        >
          🌸
        </div>
      ))}

      {/* Floating hearts */}
      {hearts.map(h => (
        <div
          key={h.id}
          className="fixed pointer-events-none"
          style={{
            left: `${h.left}%`,
            bottom: 0,
            fontSize: `${h.size * 1.5}rem`,
            animation: `floatUp ${7 + h.delay}s ${h.delay}s ease-in-out infinite`,
            opacity: 0.35,
          }}
        >
          💗
        </div>
      ))}

      {sparkles.map(s => (
        <div
          key={s.id}
          className="fixed pointer-events-none"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
            color: 'rgba(212,105,138,0.45)',
            fontSize: `${s.size}rem`,
          }}
        >
          ✦
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-md animate-page-enter">

        {/* Portrait */}
        <div
          className="animate-rose-pulse mb-6"
          style={{
            width: '160px',
            height: '160px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(212,105,138,0.3)',
            boxShadow: '0 0 0 8px rgba(212,105,138,0.07), 0 8px 40px rgba(212,105,138,0.2)',
            flexShrink: 0,
          }}
        >
          <img src={karenImg} alt="Karen" className="w-full h-full object-cover" style={{ display: 'block' }} />
        </div>

        {/* Date */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,105,138,0.4))' }} />
          <span style={{ color: '#d4698a', fontSize: '0.78rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700 }}>
            {f.date}
          </span>
          <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, rgba(212,105,138,0.4), transparent)' }} />
        </div>

        {/* Happy Girlfriend Day badge */}
        <div
          className="mb-7 px-6 py-2 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #d4698a 0%, #e88faa 100%)',
            boxShadow: '0 4px 20px rgba(212,105,138,0.3)',
          }}
        >
          <span style={{ color: '#fff', fontSize: '0.82rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700 }}>
            {f.badge}
          </span>
        </div>

        {/* Main heading */}
        <h1
          className="font-display mb-6"
          style={{
            color: '#3d1220',
            fontSize: 'clamp(3rem, 10vw, 5.5rem)',
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: '0.02em',
          }}
        >
          Te amo, Karen.
        </h1>

        {/* Decorative ornament */}
        <div className="flex items-center gap-3 mb-7 w-full max-w-xs">
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,105,138,0.35))' }} />
          <span style={{ color: 'rgba(212,105,138,0.5)', fontSize: '0.75rem' }}>✦</span>
          <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(212,105,138,0.35), transparent)' }} />
        </div>

        {/* Message card */}
        <div
          className="w-full rounded-3xl px-7 py-8 mb-10"
          style={{
            background: 'rgba(255,255,255,0.75)',
            border: '1.5px solid rgba(212,105,138,0.15)',
            boxShadow: '0 8px 40px rgba(212,105,138,0.1)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <p
            style={{
              color: '#4a1e2c',
              fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
              fontWeight: 400,
              lineHeight: 1.85,
              fontFamily: 'Lato, sans-serif',
              margin: 0,
              minHeight: '4em',
            }}
          >
            {displayed}
            {typing && (
              <span
                style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '1.1em',
                  background: '#d4698a',
                  marginLeft: '2px',
                  verticalAlign: 'text-bottom',
                  animation: 'cursorBlink 0.7s steps(1) infinite',
                }}
              />
            )}
            {done && (
              <span
                style={{
                  display: 'inline-block',
                  width: '2px',
                  height: '1.1em',
                  background: '#d4698a',
                  marginLeft: '2px',
                  verticalAlign: 'text-bottom',
                  animation: 'cursorBlink 1.2s steps(1) infinite',
                  opacity: 0.55,
                }}
              />
            )}
          </p>
        </div>

        {/* Restart */}
        <div className="flex flex-col items-center gap-3">
          <p style={{ color: '#9a5068', fontSize: '0.9rem', fontFamily: 'Lato, sans-serif' }}>
            {f.restart}
          </p>
          <button
            onClick={onRestart}
            style={{
              background: 'transparent',
              border: '1.5px solid rgba(212,105,138,0.4)',
              color: '#d4698a',
              padding: '0.75rem 2.5rem',
              borderRadius: '999px',
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.82rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.3s',
              minHeight: '48px',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(212,105,138,0.08)'
              e.currentTarget.style.borderColor = '#d4698a'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(212,105,138,0.4)'
            }}
          >
            {f.restartBtn}
          </button>
        </div>
      </div>
    </div>
  )
}
