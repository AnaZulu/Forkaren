import { useLang } from '@/LangContext'

interface Props {
  onContinue: () => void
  onBack: () => void
}

const songIds = ['22seP38foydqUMp5Fvkcjm', '2in1gSZtv2lRbcZUmN9aAl', '0JcNysfWVWaMS7R6vzGB2k', '6AN5AFLDuiEqaCYBqhat55', '2MnKininlD8bY9ggRNSJ37']

export default function PageSongs({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const s = t.songs
  const songs = songIds.map((id, i) => ({ id, note: s.notes[i] }))
  return (
    <div className="page-bg min-h-screen relative">
      <button className="back-btn" onClick={onBack}>
        <span style={{ fontSize: '1.1rem' }}>←</span>
        <span>{t.back}</span>
      </button>

      <div className="max-w-xl mx-auto px-4 py-20 pb-16">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="petal-ornament">🌸 🌸 🌸</span>
          <p style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
            {s.sectionLabel}
          </p>
          <h2 className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400 }}>
            {s.heading}
          </h2>
          <div className="rose-divider w-32 mx-auto mt-5 mb-4" />
          <p style={{ color: '#9a5068', fontSize: '0.95rem', fontFamily: 'Lato, sans-serif' }}>
            {s.sub}
          </p>
        </div>

        <div className="flex flex-col gap-7">
          {songs.map((song, i) => (
            <div key={song.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.12}s`, opacity: 0 }}>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="font-display" style={{ color: 'rgba(212,105,138,0.5)', fontSize: '1.2rem', fontWeight: 400, lineHeight: 1, flexShrink: 0 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="h-px flex-1 min-w-4" style={{ background: 'rgba(212,105,138,0.15)' }} />
                <p style={{ color: '#7a3050', fontSize: '0.88rem', fontFamily: 'Lato, sans-serif', fontWeight: 400 }}>
                  {song.note}
                </p>
              </div>

              <div className="overflow-hidden rounded-xl" style={{ border: '1.5px solid rgba(212,105,138,0.14)', boxShadow: '0 3px 16px rgba(212,105,138,0.08)' }}>
                <iframe
                  src={`https://open.spotify.com/embed/track/${song.id}?utm_source=generator`}
                  width="100%"
                  height="80"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  style={{ display: 'block', border: 'none' }}
                  title={`Song ${i + 1}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button
            onClick={onContinue}
            style={{
              background: 'linear-gradient(135deg, #d4698a 0%, #e88faa 100%)',
              border: 'none',
              color: '#fff',
              padding: '0.9rem 3rem',
              borderRadius: '999px',
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.82rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(212,105,138,0.3)',
              minHeight: '48px',
            }}
          >
            {s.finalChapter}
          </button>
        </div>
      </div>
    </div>
  )
}
