import { useState, useRef } from 'react'
import { useLang } from '@/LangContext'

interface Props {
  onYes: () => void
}

const PETALS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: (i * 10 + 5) % 100,
  delay: (i * 0.6) % 5,
  size: 0.8 + (i % 3) * 0.3,
}))

export default function PageQuestion({ onYes }: Props) {
  const { t } = useLang()
  const q = t.question
  const [noSize, setNoSize] = useState(1)
  const [noClicks, setNoClicks] = useState(0)
  const [showMessage, setShowMessage] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [hearts, setHearts] = useState<{ id: number; left: number; size: number }[]>([])
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const noRef = useRef<HTMLButtonElement>(null)

  const handleNo = () => {
    if (noClicks >= 5) { setShowMessage(true); return }
    setNoClicks(c => c + 1)
    setNoSize(s => Math.max(s - 0.18, 0.15))
    setNoPos({ x: (Math.random() - 0.5) * 120, y: (Math.random() - 0.5) * 100 })
  }

  const handleYes = () => {
    setAccepted(true)
    const newHearts = Array.from({ length: 18 }, (_, i) => ({
      id: Date.now() + i,
      left: 5 + Math.random() * 90,
      size: 1 + Math.random() * 1.5,
    }))
    setHearts(newHearts)
    setTimeout(onYes, 2600)
  }

  return (
    <div
      className="page-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ fontFamily: 'Lato, sans-serif' }}
    >
      {/* Falling petals */}
      {PETALS.map(p => (
        <div
          key={p.id}
          className="fixed pointer-events-none select-none"
          style={{
            left: `${p.left}%`,
            top: '-5%',
            fontSize: `${p.size}rem`,
            animation: `petalFall ${7 + p.delay}s ${p.delay}s ease-in-out infinite`,
            opacity: 0.45,
          }}
        >
          🌸
        </div>
      ))}

      {/* Floating hearts on yes */}
      {hearts.map(h => (
        <div
          key={h.id}
          className="fixed pointer-events-none animate-float-heart"
          style={{ left: `${h.left}%`, bottom: '0', fontSize: `${h.size * 2}rem` }}
        >
          💗
        </div>
      ))}

      {/* Top label */}
      <div className="absolute top-8 left-0 right-0 flex justify-center">
        <div className="flex items-center gap-3 opacity-60">
          <div className="h-px w-14" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,105,138,0.5))' }} />
          <span className="font-display italic text-xs tracking-[0.28em]" style={{ color: '#d4698a' }}>For You</span>
          <div className="h-px w-14" style={{ background: 'linear-gradient(90deg, rgba(212,105,138,0.5), transparent)' }} />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-lg">
        {accepted ? (
          <div className="animate-fade-in flex flex-col items-center gap-6">
            <div className="text-5xl animate-bloom">💗</div>
            <p className="font-display italic text-3xl leading-relaxed animate-fade-in-up" style={{ color: '#3d1220', animationDelay: '0.3s', opacity: 0 }}>
              {q.accepted}
            </p>
          </div>
        ) : showMessage ? (
          <div className="animate-fade-in flex flex-col items-center gap-6">
            <p className="font-display italic text-3xl" style={{ color: '#3d1220' }}>
              {q.tooMany}
            </p>
            <div className="text-4xl">💗</div>
          </div>
        ) : (
          <>
            <p
              className="animate-fade-in-up"
              style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0, animationDelay: '0.2s', marginBottom: '0.6rem', fontFamily: 'Lato, sans-serif', fontWeight: 700 }}
            >
              {q.label}
            </p>

            <h1
              className="font-display animate-fade-in-up"
              style={{ color: '#3d1220', fontSize: 'clamp(1.6rem, 5vw, 3rem)', fontWeight: 600, letterSpacing: '0.06em', lineHeight: 1.2, opacity: 0, animationDelay: '0.5s', marginBottom: '0.4rem' }}
            >
              Karen Victoria Barragán Sanchez
            </h1>

            <div className="rose-divider w-28 animate-fade-in" style={{ opacity: 0, animationDelay: '1.1s', margin: '1.2rem auto' }} />

            <p
              className="font-display animate-fade-in-up"
              style={{ color: '#3d1220', fontSize: 'clamp(1.2rem, 4vw, 1.9rem)', fontWeight: 400, letterSpacing: '0.02em', opacity: 0, animationDelay: '1.4s', marginBottom: '2.5rem', fontFamily: 'Playfair Display, serif' }}
            >
              {q.ask}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in" style={{ opacity: 0, animationDelay: '2s' }}>
              <button
                onClick={handleYes}
                className="animate-pulse-soft"
                style={{
                  background: 'linear-gradient(135deg, #d4698a 0%, #e88faa 100%)',
                  color: '#fff',
                  border: 'none',
                  padding: '0.9rem 2.5rem',
                  borderRadius: '999px',
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '1rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: '0 4px 24px rgba(212,105,138,0.35)',
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 32px rgba(212,105,138,0.5)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(212,105,138,0.35)' }}
              >
                {q.yes}
              </button>

              {!showMessage && noClicks < 6 && (
                <button
                  ref={noRef}
                  onClick={handleNo}
                  style={{
                    color: 'rgba(61,18,32,0.35)',
                    background: 'transparent',
                    border: '1px solid rgba(212,105,138,0.2)',
                    padding: '0.9rem 1.8rem',
                    borderRadius: '999px',
                    fontFamily: 'Lato, sans-serif',
                    fontSize: `${noSize}rem`,
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    transform: `translate(${noPos.x}px, ${noPos.y}px) scale(${noSize})`,
                    position: 'relative',
                  }}
                >
                  🥺 {q.no}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Bottom ornament */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <span className="petal-ornament">🌸 &nbsp; 🌸 &nbsp; 🌸</span>
      </div>
    </div>
  )
}
