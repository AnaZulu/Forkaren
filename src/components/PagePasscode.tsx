import { useState } from 'react'
import { useLang } from '@/LangContext'

interface Props {
  onUnlock: () => void
  onBack: () => void
}

const PASSCODE = '0406'

const SPARKLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  top: (i * 8.3) % 100,
  left: (i * 13.7 + 5) % 100,
  dur: 2 + (i % 3),
  delay: (i * 0.4) % 2,
  size: 0.5 + (i % 2) * 0.3,
}))

export default function PagePasscode({ onUnlock, onBack }: Props) {
  const { t } = useLang()
  const p = t.passcode
  const [input, setInput] = useState('')
  const [shake, setShake] = useState(false)
  const [unlocking, setUnlocking] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const handleKey = (digit: string) => {
    if (input.length >= 4) return
    const next = input + digit
    setInput(next)
    if (next.length === 4) {
      if (next === PASSCODE) {
        setUnlocking(true)
        setTimeout(onUnlock, 1600)
      } else {
        setShake(true)
        setTimeout(() => {
          setShake(false)
          setInput('')
          setShowHint(true)
        }, 700)
      }
    }
  }

  const handleDelete = () => setInput(i => i.slice(0, -1))
  const keys = ['1','2','3','4','5','6','7','8','9','','0','⌫']

  return (
    <div className="page-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <button className="back-btn" onClick={onBack}>
        <span>←</span>
        <span>{t.back}</span>
      </button>

      {SPARKLES.map(s => (
        <div
          key={s.id}
          className="fixed pointer-events-none select-none"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
            color: '#f0b8c8',
            fontSize: `${s.size}rem`,
          }}
        >
          ✦
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-xs">
        {unlocking ? (
          <div className="animate-fade-in flex flex-col items-center gap-5">
            <div className="text-5xl animate-bloom">🌸</div>
            <p className="font-display italic text-2xl" style={{ color: '#3d1220' }}>
              {p.unlocking}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-2 text-3xl" style={{ color: '#f0b8c8' }}>♡</div>

            <p style={{ color: '#d4698a', fontSize: '0.85rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginBottom: '0.4rem' }}>
              {p.secret}
            </p>

            <h2 className="font-display mb-6" style={{ color: '#3d1220', fontSize: '2rem', fontWeight: 500 }}>
              {p.enter}
            </h2>

            <div
              className="flex gap-4 mb-3"
              style={{ animation: shake ? 'shake 0.5s ease-in-out' : undefined }}
            >
              {[0,1,2,3].map(i => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: '14px',
                    height: '14px',
                    background: i < input.length ? '#d4698a' : 'rgba(212,105,138,0.12)',
                    border: '1.5px solid rgba(212,105,138,0.35)',
                    transform: i < input.length ? 'scale(1.25)' : 'scale(1)',
                  }}
                />
              ))}
            </div>

            {showHint ? (
              <p className="font-script mb-4 animate-fade-in" style={{ color: '#d4698a', fontSize: '1.1rem' }}>
                {p.tryAgain}
              </p>
            ) : (
              <div className="mb-4" style={{ height: '1.8rem' }} />
            )}

            <div className="grid grid-cols-3 gap-2.5 w-full">
              {keys.map((k, i) => (
                <button
                  key={i}
                  onClick={() => { if (k === '⌫') handleDelete(); else if (k) handleKey(k) }}
                  disabled={!k || unlocking}
                  className="keypad-btn"
                  style={{
                    height: '60px',
                    borderRadius: '12px',
                    background: k ? 'rgba(255,255,255,0.85)' : 'transparent',
                    border: k ? '1px solid rgba(212,105,138,0.15)' : 'none',
                    color: '#3d1220',
                    fontSize: k === '⌫' ? '1.1rem' : '1.5rem',
                    fontFamily: 'Cormorant Garamond, serif',
                    cursor: k ? 'pointer' : 'default',
                    transition: 'background 0.15s',
                    boxShadow: k ? '0 2px 8px rgba(212,105,138,0.06)' : 'none',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  {k}
                </button>
              ))}
            </div>

            <p style={{ color: '#9a5068', fontSize: '0.88rem', fontFamily: 'Lato, sans-serif', marginTop: '1.5rem' }}>
              {p.hint}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
