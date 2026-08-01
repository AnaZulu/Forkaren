import { useLang } from '@/LangContext'

interface Props {
  onContinue: () => void
  onBack: () => void
}

const PETALS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: 5 + (i * 12) % 90,
  dur: 7 + (i % 4),
  delay: (i * 0.8) % 5,
  size: 0.8 + (i % 2) * 0.4,
}))

export default function PageMeeting({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const m = t.meeting
  return (
    <div className="page-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      <button className="back-btn" onClick={onBack}>
        <span>←</span>
        <span>{t.back}</span>
      </button>

      {PETALS.map(p => (
        <div
          key={p.id}
          className="fixed pointer-events-none select-none"
          style={{
            left: `${p.left}%`,
            top: '-5%',
            fontSize: `${p.size}rem`,
            animation: `petalFall ${p.dur}s ${p.delay}s ease-in-out infinite`,
            opacity: 0.45,
          }}
        >
          🌸
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center text-center max-w-sm w-full animate-page-enter">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,105,138,0.4))' }} />
          <span style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.15em', fontFamily: 'Lato, sans-serif', fontWeight: 700 }}>
            {m.label}
          </span>
          <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, rgba(212,105,138,0.4), transparent)' }} />
        </div>

        <div
          className="mb-8 flex flex-col items-center justify-center animate-rose-pulse"
          style={{
            width: '160px',
            height: '160px',
            borderRadius: '50%',
            border: '1.5px solid rgba(212,105,138,0.3)',
            background: 'linear-gradient(135deg, #fff5f8 0%, #fce8f0 100%)',
            boxShadow: '0 4px 24px rgba(212,105,138,0.12)',
            flexShrink: 0,
          }}
        >
          <span className="font-display" style={{ color: '#d4698a', fontSize: '0.7rem', letterSpacing: '0.28em', textTransform: 'uppercase', marginBottom: '2px' }}>{m.month}</span>
          <span className="font-display" style={{ color: '#3d1220', fontSize: '4.5rem', fontWeight: 300, lineHeight: 0.95 }}>6</span>
          <span style={{ color: '#7a3050', fontSize: '0.78rem', marginTop: '4px', fontFamily: 'Lato, sans-serif', fontWeight: 400 }}>{m.sub}</span>
        </div>

        <h2
          className="font-display mb-5"
          style={{ color: '#3d1220', fontSize: 'clamp(1.8rem, 6vw, 3rem)', fontWeight: 400, lineHeight: 1.2 }}
        >
          {m.heading}
        </h2>

        <div className="rose-divider w-24 mb-10" />

        <button
          onClick={onContinue}
          style={{
            background: 'linear-gradient(135deg, #d4698a 0%, #e88faa 100%)',
            border: 'none',
            color: '#fff',
            padding: '0.9rem 3rem',
            borderRadius: '999px',
            fontFamily: 'Lato, sans-serif',
            fontSize: '0.9rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'box-shadow 0.3s',
            boxShadow: '0 4px 20px rgba(212,105,138,0.3)',
            WebkitTapHighlightColor: 'transparent',
            minHeight: '48px',
          }}
        >
          {t.continueStory}
        </button>
      </div>
    </div>
  )
}
