import { useLang } from '@/LangContext'

interface Props {
  onContinue: () => void
  onBack: () => void
}

const memories = [
  {
    icon: '🌙',
    title: 'Bringing in my best friend',
    detail: "You didn't just let me in, you let the people who matter most to me in too. Sharing you with my best friend over FaceTime, knowing how much he means to me, and making that space for him... that told me everything about the size of your heart.",
  },
  {
    icon: '☕',
    title: 'Hours of little updates',
    detail: "We would talk for hours, not always about anything big. Just the small pieces of our days, and somehow those small pieces became my favorite part of every day.",
  },
  {
    icon: '🤍',
    title: 'The things that hurt you',
    detail: "The day you trusted me with the parts of your story that were painful, the things that had hurt you before, I felt the weight of that trust and I held it carefully. I always will.",
  },
  {
    icon: '😂',
    title: 'Laughing at everything',
    detail: "TikTok. Instagram Reels. YouTube rabbit holes at midnight. We have laughed so much through a screen. I love that we can be silly together from miles apart.",
  },
  {
    icon: '👩‍❤️‍👨',
    title: 'Meeting the person you love most',
    detail: "The day you let me spend time with your mom, the person you love most in this world, was one of the most meaningful moments we have shared. That was a door you chose to open for me, and I will never take that lightly.",
  },
  {
    icon: '🎮',
    title: 'Joining our friend nights',
    detail: "You would hop on calls just to be with me while we played with friends. You did not have to. You wanted to. That is the kind of presence that makes everything feel different.",
  },
  {
    icon: '💬',
    title: 'Connecting with my mom',
    detail: "The way you interact with my mom and make an effort to connect with her, that means the world to me in a way that is hard to put into words. She matters to me, and the fact that you see that means everything.",
  },
  {
    icon: '🌅',
    title: 'Sharing our future together',
    detail: "The conversations we have had about where we are going, our goals, our dreams, Maria Belen, those moments remind me that we are not just in the present. We are building something that reaches forward.",
  },
  {
    icon: '🌼',
    title: 'Your little updates',
    detail: "Something as simple as a small message or a quick call to tell me about your day makes me feel like I am there with you. Those moments remind me that you want me in your life, even in the quiet ones.",
  },
  {
    icon: '🌙',
    title: 'Sleeping together over the phone',
    detail: "Falling asleep with you on the other end of the line, hearing your voice go quiet, knowing you were there, is one of the most tender things I have ever experienced. Distance cannot take that away.",
  },
  {
    icon: '✨',
    title: 'That beautiful video call moment',
    detail: "You know the one. The moment that felt like more than a call, like something true and real passing through the screen between us. I think about it often.",
  },
  {
    icon: '🌷',
    title: 'The day you helped me heal',
    detail: "There was a moment I shared something with you that had been hurting me for a long time. Something heavy that I had been carrying quietly. And the way you showed up for me in that moment was unlike anything I had experienced before. You were not just supportive. You were real with me. You were compassionate without making me feel fragile. You helped me see my situation clearly, without judgment, and gently guided me back toward loving myself and choosing what was true over what was familiar. That conversation changed something in me. You did not just listen. You helped me heal.",
  },
]

const floatDots = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  top: (i * 13 + 7) % 90,
  left: (i * 11 + 4) % 92,
  dur: 5 + (i % 3),
  delay: (i * 0.6) % 4,
  size: 0.35 + (i % 2) * 0.2,
}))

export default function PageFacetime({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const f = t.facetime
  return (
    <div className="page-bg min-h-screen relative overflow-hidden">
      <button className="back-btn" onClick={onBack}>
        <span style={{ fontSize: '1.1rem' }}>←</span>
        <span>{t.back}</span>
      </button>

      {/* Ambient floating dots */}
      {floatDots.map(d => (
        <div
          key={d.id}
          className="fixed pointer-events-none"
          style={{
            top: `${d.top}%`,
            left: `${d.left}%`,
            width: `${d.size}rem`,
            height: `${d.size}rem`,
            borderRadius: '50%',
            background: 'rgba(212,105,138,0.18)',
            animation: `floatUp ${d.dur}s ${d.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      <div className="max-w-3xl mx-auto px-4 py-20 pb-16 relative z-10">

        {/* Header */}
        <div className="text-center mb-14 animate-fade-in-up">
          <span className="petal-ornament">🌸 🌸 🌸</span>
          <p style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
            {f.sectionLabel}
          </p>
          <h2 className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, marginBottom: '0.75rem' }}>
            {f.heading}
          </h2>
          <div className="rose-divider w-32 mx-auto mb-5" />
          <p style={{ color: '#4a1e2c', fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)', fontFamily: 'Lato, sans-serif', fontWeight: 400, lineHeight: 1.75, maxWidth: '44ch', margin: '0 auto' }}>
            {f.intro}
          </p>
        </div>

        {/* Memory cards, alternating layout */}
        <div className="flex flex-col gap-5">
          {memories.map((m, i) => (
            <div
              key={i}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 0.07}s`, opacity: 0 }}
            >
              <div
                className="flex gap-5 items-start rounded-2xl px-6 py-5"
                style={{
                  background: i % 2 === 0
                    ? 'rgba(255,255,255,0.78)'
                    : 'linear-gradient(135deg, #fff5f8 0%, #fce8f0 100%)',
                  border: '1.5px solid rgba(212,105,138,0.13)',
                  boxShadow: '0 3px 18px rgba(212,105,138,0.07)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {/* Icon bubble */}
                <div
                  className="flex-shrink-0 flex items-center justify-center"
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(212,105,138,0.12) 0%, rgba(232,143,170,0.18) 100%)',
                    border: '1.5px solid rgba(212,105,138,0.18)',
                    fontSize: '1.4rem',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  {m.icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="font-display"
                      style={{ color: 'rgba(212,105,138,0.4)', fontSize: '0.75rem', fontWeight: 400, letterSpacing: '0.12em', flexShrink: 0 }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="h-px flex-1" style={{ background: 'rgba(212,105,138,0.12)' }} />
                  </div>
                  <p
                    className="font-display mb-2"
                    style={{ color: '#3d1220', fontSize: '1.08rem', fontWeight: 400, fontStyle: 'italic', lineHeight: 1.3 }}
                  >
                    {m.title}
                  </p>
                  <p style={{ color: '#4a1e2c', fontSize: '0.95rem', fontFamily: 'Lato, sans-serif', fontWeight: 400, lineHeight: 1.75, margin: 0 }}>
                    {m.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing note */}
        <div className="text-center mt-14 mb-10 animate-fade-in-up" style={{ animationDelay: '0.8s', opacity: 0 }}>
          <div className="rose-divider w-24 mx-auto mb-6" />
          <p className="font-display" style={{ color: '#9a5068', fontSize: 'clamp(1.1rem, 3vw, 1.45rem)', fontWeight: 400, fontStyle: 'italic', lineHeight: 1.65, maxWidth: '40ch', margin: '0 auto' }}>
            {f.closing}
          </p>
        </div>

        {/* Continue */}
        <div className="flex justify-center">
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
              transition: 'all 0.3s',
              minHeight: '48px',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 28px rgba(212,105,138,0.45)' }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(212,105,138,0.3)' }}
          >
            {t.continue}
          </button>
        </div>
      </div>
    </div>
  )
}
