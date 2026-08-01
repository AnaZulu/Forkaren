import { useState } from 'react'
import { useLang } from '@/LangContext'

interface Props {
  onContinue: () => void
  onBack: () => void
}

const reasons = [
  { title: 'Your devotion to family', detail: 'The way you love your family is one of the most beautiful things about you. You show up for them with everything you have, always present, always caring, always there. That kind of devotion is rare and it speaks volumes about the woman you are.' },
  { title: 'How you welcomed yourself into my world', detail: 'You made an effort to connect with my mom and the people who matter most to me. That gesture, quiet and genuine, meant more than you will ever know.' },
  { title: 'Your desire to understand and grow together', detail: 'You do not walk away when things get difficult. You choose to communicate, to understand, and to find a way forward. That strength keeps us stronger.' },
  { title: 'Your brilliant mind', detail: 'You catch what most people walk right past. You understand that people are imperfect, that they carry things, that their worst moments are rarely the whole story. The way you hold space for human complexity, lead with compassion before judgment, and still find practical, clear-headed ways to move forward in life, that kind of intelligence is rare. It moves me every time I see it in you.' },
  { title: 'Your gift for perspective', detail: 'You see situations from angles others miss. You have taught me to be more compassionate and to look beyond my own point of view.' },
  { title: 'Teaching me the power of forgiveness', detail: 'You helped me understand that people carry stories, struggles, and reasons behind who they are. That lesson changed me in the most profound way.' },
  { title: 'Your wisdom', detail: 'Knowing you has changed the way I see relationships entirely. The lessons you carry, about effort, about showing up, about what it actually means to value someone, have become part of who I am becoming. Because of you, I understand more deeply what it takes to build something real, and I want to bring that into everything we are.' },
  { title: 'Your joy and silliness', detail: 'The way you make me laugh, the way you bring lightness into my days, is something I cherish more than words can say.' },
  { title: 'Your relentless work ethic', detail: 'You do not quit. Not because things are always easy, but because you are the kind of person who knows exactly what she is working toward and refuses to lose sight of it. Your goals are not wishes, they are commitments. Watching you pursue your life with that kind of focus and discipline inspires me to show up better in everything I do.' },
  { title: 'Your boundless care for the people you love', detail: 'You pour yourself into the people around you with such warmth and attentiveness. The way you show up for your family and those you love reflects the depth of your heart in the most extraordinary way.' },
  { title: 'Your strength', detail: 'Even when life is challenging, you continue forward with courage. Watching you move through difficulty with grace is one of the most powerful things I have ever witnessed.' },
  { title: 'Your loyalty', detail: 'When you care about someone, you truly show up and invest in that relationship. Your loyalty is a rare and precious gift.' },
  { title: 'Your curiosity about life', detail: 'Your desire to understand life at a deeper level, to question and explore, is endlessly fascinating to me.' },
  { title: 'How you inspire me to grow', detail: 'You make me want to become a better version of myself. You encourage me to reflect, learn, and reach higher.' },
  { title: 'How safe I feel being myself with you', detail: 'You make space for my thoughts, my feelings, and my experiences without judgment. With you, I have never had to be anything other than exactly who I am.' },
  { title: 'The way you truly listen', detail: 'You do not just hear words. You seek to understand before reacting. That kind of presence is a gift most people never receive.' },
  { title: 'Your beautiful balance', detail: 'You can sit with me in a deep conversation and then make me laugh like a child moments later. That balance between depth and lightness is one of your most captivating qualities.' },
  { title: 'The effort you give to what you love', detail: 'Your actions show how meaningful love is to you. The way you invest in the people and things you care about tells the whole story of your character.' },
  { title: 'How meeting you changed everything', detail: 'You showed me that love can arrive unexpectedly and teach us things about ourselves we never knew were there. Meeting you rearranged something inside me.' },
  { title: 'Simply who you are', detail: 'You are someone who is actively choosing to grow. The way you seek to draw closer to God, to heal from the things that have hurt you, and to move forward with intention rather than carrying the weight of the past, that takes real courage. You want peace, real peace, and you are willing to do the inner work to get there. Watching you walk toward the life you deserve, spiritually, emotionally, and in every way, is one of the most beautiful things I have ever had the privilege of witnessing.' },
]

export default function PageReasons({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const tr = t.reasons
  const [flipped, setFlipped] = useState<Set<number>>(new Set())
  const allOpened = flipped.size === reasons.length

  const toggle = (i: number) => {
    const next = new Set(flipped)
    if (next.has(i)) next.delete(i)
    else next.add(i)
    setFlipped(next)
  }

  return (
    <div className="page-bg min-h-screen relative">
      <button className="back-btn" onClick={onBack}>
        <span style={{ fontSize: '1.1rem' }}>←</span>
        <span>{t.back}</span>
      </button>

      <div className="max-w-4xl mx-auto px-4 py-20 pb-16">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="petal-ornament">🌸 🌸 🌸</span>
          <p style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
            {tr.sectionLabel}
          </p>
          <h2 className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400 }}>
            {tr.heading}
          </h2>
          <div className="rose-divider w-32 mx-auto mt-5 mb-4" />
          <p style={{ color: '#7a3050', fontSize: '0.95rem', fontFamily: 'Lato, sans-serif' }}>
            {tr.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const isFlipped = flipped.has(i)
            return (
              <div
                key={i}
                className="card-3d"
                style={{ minHeight: '200px', cursor: 'pointer' }}
                onClick={() => toggle(i)}
              >
                <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
                  {/* Front */}
                  <div
                    className="card-front flex flex-col items-center justify-center p-6 rounded-2xl"
                    style={{
                      background: 'linear-gradient(145deg, #fff5f8 0%, #fce8f0 100%)',
                      border: '1.5px solid rgba(212,105,138,0.18)',
                      boxShadow: '0 4px 20px rgba(212,105,138,0.08)',
                    }}
                  >
                    <span className="font-display mb-2" style={{ color: 'rgba(212,105,138,0.5)', fontSize: '1.5rem', fontWeight: 400 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="font-display text-center leading-snug italic" style={{ color: '#3d1220', fontSize: '1.05rem', fontWeight: 500 }}>
                      {r.title}
                    </p>
                    <span className="mt-3" style={{ color: 'rgba(212,105,138,0.55)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif' }}>
                      {tr.tapHint}
                    </span>
                  </div>

                  {/* Back */}
                  <div
                    className="card-back flex flex-col justify-center p-6 rounded-2xl overflow-auto"
                    style={{
                      background: 'linear-gradient(145deg, #d4698a 0%, #e88faa 100%)',
                      border: 'none',
                      boxShadow: '0 4px 20px rgba(212,105,138,0.25)',
                    }}
                  >
                    <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', display: 'block', marginBottom: '0.5rem' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p style={{ color: '#fff', fontSize: '0.96rem', fontWeight: 400, lineHeight: 1.65, fontFamily: 'Lato, sans-serif', margin: 0 }}>
                      {r.detail}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col items-center mt-10 gap-4">
          <p style={{ color: '#9a5068', fontSize: '0.95rem', fontFamily: 'Lato, sans-serif' }}>
            {tr.opened(flipped.size, reasons.length)}
          </p>
          <div className="h-1 w-56 rounded-full overflow-hidden" style={{ background: 'rgba(212,105,138,0.12)' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${(flipped.size / reasons.length) * 100}%`, background: 'linear-gradient(90deg, #d4698a, #e88faa)' }}
            />
          </div>

          <button
            onClick={onContinue}
            disabled={!allOpened}
            style={{
              background: allOpened ? 'linear-gradient(135deg, #d4698a 0%, #e88faa 100%)' : 'rgba(212,105,138,0.12)',
              border: 'none',
              color: allOpened ? '#fff' : 'rgba(212,105,138,0.4)',
              padding: '0.9rem 3rem',
              borderRadius: '999px',
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.82rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: allOpened ? 'pointer' : 'not-allowed',
              transition: 'all 0.4s',
              boxShadow: allOpened ? '0 4px 20px rgba(212,105,138,0.3)' : 'none',
              marginTop: '0.5rem',
              minHeight: '48px',
            }}
          >
            {t.continueStory}
          </button>
          {!allOpened && (
            <p style={{ color: '#9a5068', fontSize: '0.88rem', fontFamily: 'Lato, sans-serif' }}>
              {tr.openAll}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
