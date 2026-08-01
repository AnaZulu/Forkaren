import { useState } from 'react'
import { useLang } from './LangContext'
import PageQuestion from './components/PageQuestion'
import PagePasscode from './components/PagePasscode'
import PageMeeting from './components/PageMeeting'
import PageFacetime from './components/PageFacetime'
import PageReasons from './components/PageReasons'
import PageMemories from './components/PageMemories'
import PageQuotes from './components/PageQuotes'
import PageFamily from './components/PageFamily'
import PageSongs from './components/PageSongs'
import PageFinal from './components/PageFinal'

type Page =
  | 'question'
  | 'passcode'
  | 'meeting'
  | 'facetime'
  | 'reasons'
  | 'memories'
  | 'quotes'
  | 'family'
  | 'songs'
  | 'final'

const pageOrder: Page[] = [
  'question',
  'passcode',
  'meeting',
  'facetime',
  'reasons',
  'memories',
  'quotes',
  'family',
  'songs',
  'final',
]

const pageLabels: Record<Page, string> = {
  question: '💗',
  passcode: '🔒',
  meeting: '✦',
  facetime: '📱',
  reasons: '❤️',
  memories: '📸',
  quotes: '✨',
  family: '🐾',
  songs: '🎵',
  final: '🌸',
}

export default function App() {
  const [page, setPage] = useState<Page>('question')
  const { lang, toggle } = useLang()

  const goTo = (p: Page) => { setPage(p); window.scrollTo({ top: 0 }) }
  const currentIndex = pageOrder.indexOf(page)
  const goBack = () => {
    if (currentIndex > 0) { setPage(pageOrder[currentIndex - 1]); window.scrollTo({ top: 0 }) }
  }

  return (
    <div className="relative min-h-screen" style={{ fontFamily: 'Lato, sans-serif' }}>
      {/* Language toggle */}
      <button
        onClick={toggle}
        style={{
          position: 'fixed', bottom: '1.2rem', right: '1rem', zIndex: 50,
          background: 'rgba(255,255,255,0.88)', border: '1.5px solid rgba(212,105,138,0.25)',
          borderRadius: '999px', padding: '0.4rem 0.9rem', cursor: 'pointer',
          fontFamily: 'Lato, sans-serif', fontSize: '0.75rem', fontWeight: 700,
          letterSpacing: '0.12em', color: '#d4698a',
          boxShadow: '0 2px 12px rgba(212,105,138,0.15)',
          backdropFilter: 'blur(8px)',
          minHeight: '36px',
        }}
      >
        {lang === 'en' ? 'ES' : 'EN'}
      </button>

      {/* Navigation dots */}
      {page !== 'question' && (
        <div className="fixed top-4 left-0 right-0 z-40 flex justify-center gap-2 pointer-events-none">
          {pageOrder.slice(1).map((p, i) => {
            const idx = i + 1
            const isActive = page === p
            const isPast = currentIndex > idx
            return (
              <div
                key={p}
                className="rounded-full transition-all duration-300"
                style={{
                  width: '6px',
                  height: '6px',
                  background: isActive
                    ? '#d4698a'
                    : isPast
                    ? 'rgba(212,105,138,0.4)'
                    : 'rgba(212,105,138,0.15)',
                  transform: isActive ? 'scale(1.5)' : 'scale(1)',
                }}
                title={pageLabels[p]}
              />
            )
          })}
        </div>
      )}

      {page === 'question' && (
        <PageQuestion onYes={() => goTo('passcode')} />
      )}
      {page === 'passcode' && (
        <PagePasscode onUnlock={() => goTo('meeting')} onBack={goBack} />
      )}
      {page === 'meeting' && (
        <PageMeeting onContinue={() => goTo('facetime')} onBack={goBack} />
      )}
      {page === 'facetime' && (
        <PageFacetime onContinue={() => goTo('reasons')} onBack={goBack} />
      )}
      {page === 'reasons' && (
        <PageReasons onContinue={() => goTo('memories')} onBack={goBack} />
      )}
      {page === 'memories' && (
        <PageMemories onContinue={() => goTo('quotes')} onBack={goBack} />
      )}
      {page === 'quotes' && (
        <PageQuotes onContinue={() => goTo('family')} onBack={goBack} />
      )}
      {page === 'family' && (
        <PageFamily onContinue={() => goTo('songs')} onBack={goBack} />
      )}
      {page === 'songs' && (
        <PageSongs onContinue={() => goTo('final')} onBack={goBack} />
      )}
      {page === 'final' && (
        <PageFinal onRestart={() => goTo('question')} />
      )}
    </div>
  )
}
