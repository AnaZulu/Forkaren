import { useState } from 'react'
import { useLang } from '@/LangContext'
import horusImg from '../imports/image-4.png'
import ashImg from '../imports/image.png'
import ninoImg from '../imports/image-1.png'

interface Props {
  onContinue: () => void
  onBack: () => void
}

interface MediaItem {
  id: number
  src: string
  type: 'image' | 'video'
}

const GALLERY_SLOTS = 50

const pets = [
  { key: 'horus', name: 'Horus', img: horusImg, color: '#b86b7a' },
  { key: 'ash',   name: 'Ash',   img: ashImg,   color: '#c9849a' },
  { key: 'nino',  name: 'Nino Papitas', img: ninoImg, color: '#d4698a' },
]

export default function PageFamily({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const f = t.family
  const [media, setMedia] = useState<Record<number, MediaItem>>({})
  const [lightbox, setLightbox] = useState<MediaItem | null>(null)

  const handleFile = (slotId: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const isVideo = file.type.startsWith('video/')
    const reader = new FileReader()
    reader.onload = ev => {
      setMedia(prev => ({
        ...prev,
        [slotId]: { id: slotId, src: ev.target?.result as string, type: isVideo ? 'video' : 'image' },
      }))
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const removeItem = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setMedia(prev => { const next = { ...prev }; delete next[id]; return next })
  }

  const filled = Object.keys(media).length

  return (
    <div className="page-bg min-h-screen relative">
      <button className="back-btn" onClick={onBack}>
        <span style={{ fontSize: '1.1rem' }}>←</span>
        <span>{t.back}</span>
      </button>

      <div className="max-w-3xl mx-auto px-4 py-20 pb-16">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="petal-ornament">🌸 🌸 🌸</span>
          <p style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
            {f.sectionLabel}
          </p>
          <h2 className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400 }}>
            {f.heading}
          </h2>
          <div className="rose-divider w-32 mx-auto mt-5 mb-4" />
          <p style={{ color: '#7a3050', fontSize: '1rem', fontFamily: 'Lato, sans-serif', fontWeight: 400 }}>
            {f.sub}
          </p>
        </div>

        {/* Pet portraits — photo + name only */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-12">
          {pets.map((pet, i) => (
            <div
              key={pet.key}
              className="flex flex-col items-center gap-3 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}
            >
              <div
                className="overflow-hidden w-full"
                style={{
                  aspectRatio: '3/4',
                  borderRadius: '16px',
                  border: `1.5px solid ${pet.color}28`,
                  boxShadow: `0 6px 28px ${pet.color}18`,
                }}
              >
                <img
                  src={pet.img}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  style={{ display: 'block' }}
                />
              </div>
              <div className="text-center px-1">
                <span className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(0.9rem, 3vw, 1.25rem)', fontWeight: 400 }}>
                  {pet.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Shared gallery section */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.5s', opacity: 0 }}>
          <div className="text-center mb-6">
            <div className="flex items-center gap-4 justify-center mb-2">
              <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,105,138,0.35))' }} />
              <span className="font-display italic" style={{ color: '#d4698a', fontSize: '0.85rem', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
                {f.galleryLabel}
              </span>
              <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, rgba(212,105,138,0.35), transparent)' }} />
            </div>
            <p style={{ color: '#7a3050', fontSize: '0.92rem', fontFamily: 'Lato, sans-serif' }}>
              {f.count(filled, GALLERY_SLOTS)}
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {Array.from({ length: GALLERY_SLOTS }, (_, i) => {
              const item = media[i]
              const sharedStyle = {
                aspectRatio: '1' as const,
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.25s',
              }
              return item ? (
                <div
                  key={i}
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightbox(item)}
                  onKeyDown={e => e.key === 'Enter' && setLightbox(item)}
                  className="relative group overflow-hidden"
                  style={{ ...sharedStyle, boxShadow: '0 2px 10px rgba(212,105,138,0.1)' }}
                >
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      className="w-full h-full object-cover"
                      style={{ display: 'block', borderRadius: '8px' }}
                      muted
                      loop
                      playsInline
                      onMouseEnter={e => (e.currentTarget as HTMLVideoElement).play()}
                      onMouseLeave={e => (e.currentTarget as HTMLVideoElement).pause()}
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={`Family moment ${i + 1}`}
                      className="w-full h-full object-cover"
                      style={{ display: 'block', borderRadius: '8px' }}
                    />
                  )}
                  {item.type === 'video' && (
                    <div
                      className="absolute bottom-1 left-1 pointer-events-none"
                      style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.85)', borderRadius: '4px', padding: '1px 4px', color: '#d4698a' }}
                    >
                      ▶
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity rounded-lg pointer-events-none" />
                  <button
                    onClick={e => { e.stopPropagation(); removeItem(i, e) }}
                    className="absolute top-1 right-1 transition-opacity"
                    style={{
                      width: '26px', height: '26px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.92)', border: 'none',
                      color: '#d4698a', fontSize: '11px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      opacity: 0.85,
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label
                  key={i}
                  className="relative group overflow-hidden"
                  style={{ ...sharedStyle, background: 'rgba(255,255,255,0.7)', border: '1px dashed rgba(212,105,138,0.22)', display: 'block' }}
                >
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{ fontSize: 0 }}
                    onChange={e => handleFile(i, e)}
                  />
                  <div className="w-full h-full flex flex-col items-center justify-center opacity-22 group-hover:opacity-55 transition-opacity gap-0.5 pointer-events-none">
                    <span style={{ color: '#d4698a', fontSize: '0.85rem' }}>+</span>
                    <span className="font-display" style={{ color: '#d4698a', fontSize: '0.42rem', letterSpacing: '0.06em' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </label>
              )
            })}
          </div>

        </div>

        <div className="text-center mt-12">
          <p className="font-script mb-7" style={{ color: '#d4698a', fontSize: '1.8rem' }}>
            {f.closing}
          </p>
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
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 28px rgba(212,105,138,0.45)' }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(212,105,138,0.3)' }}
          >
            {t.continue}
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(20,4,12,0.88)', backdropFilter: 'blur(10px)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', top: '1rem', right: '1rem',
              width: '40px', height: '40px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)',
              color: '#fff', fontSize: '1.1rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>
          <div
            className="relative max-w-full max-h-full animate-page-enter"
            style={{ maxWidth: 'min(90vw, 700px)', maxHeight: '88vh' }}
            onClick={e => e.stopPropagation()}
          >
            {lightbox.type === 'video' ? (
              <video
                src={lightbox.src}
                controls
                autoPlay
                playsInline
                style={{ width: '100%', height: '100%', maxHeight: '88vh', borderRadius: '16px', objectFit: 'contain', display: 'block' }}
              />
            ) : (
              <img
                src={lightbox.src}
                alt="Full size"
                style={{ width: '100%', height: '100%', maxHeight: '88vh', borderRadius: '16px', objectFit: 'contain', display: 'block' }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
