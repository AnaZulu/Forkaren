import { useState, useRef } from 'react'
import { useLang } from '@/LangContext'

interface Props {
  onContinue: () => void
  onBack: () => void
}

interface Memory {
  id: number
  src: string
  date: string
  time: string
  location: string
  description: string
}

const TOTAL_SLOTS = 100

export default function PageMemories({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const m = t.memories
  const [memories, setMemories] = useState<Record<number, Memory>>({})
  const [selected, setSelected] = useState<number | null>(null)
  const [editing, setEditing] = useState<Partial<Memory>>({})
  const fileRef = useRef<HTMLInputElement>(null)

  const openSlot = (id: number) => {
    const mem = memories[id]
    setEditing(mem ?? { id, date: '', time: '', location: '', description: '', src: '' })
    setSelected(id)
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => { setEditing(prev => ({ ...prev, src: ev.target?.result as string })) }
    reader.readAsDataURL(file)
  }

  const save = () => {
    if (selected === null) return
    if (!editing.src && !editing.date && !editing.description) { closeModal(); return }
    setMemories(prev => ({
      ...prev,
      [selected]: { id: selected, src: editing.src || '', date: editing.date || '', time: editing.time || '', location: editing.location || '', description: editing.description || '' },
    }))
    closeModal()
  }

  const remove = () => {
    if (selected === null) return
    setMemories(prev => { const next = { ...prev }; delete next[selected]; return next })
    closeModal()
  }

  const closeModal = () => {
    setSelected(null)
    setEditing({})
    if (fileRef.current) fileRef.current.value = ''
  }

  const filledCount = Object.keys(memories).length

  const inputStyle = {
    background: '#fff5f8',
    border: '1px solid rgba(212,105,138,0.2)',
    borderRadius: '8px',
    color: '#3d1220',
    outline: 'none',
    fontFamily: 'Lato, sans-serif',
    fontSize: '0.9rem',
    padding: '0.6rem 0.85rem',
    width: '100%',
  }

  const labelStyle = {
    fontFamily: 'Cormorant Garamond, serif',
    color: 'rgba(154,80,104,0.7)',
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase' as const,
    display: 'block',
    marginBottom: '0.35rem',
  }

  return (
    <div className="page-bg min-h-screen relative">
      <button className="back-btn" onClick={onBack}>
        <span style={{ fontSize: '1.1rem' }}>←</span>
        <span>{t.back}</span>
      </button>

      <div className="max-w-5xl mx-auto px-4 py-20 pb-16">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="petal-ornament">🌸 🌸 🌸</span>
          <p style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
            {m.sectionLabel}
          </p>
          <h2 className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, marginBottom: '0.75rem' }}>
            {m.heading}
          </h2>
          <div className="rose-divider w-32 mx-auto mb-5" />
          <p style={{ color: '#4a1e2c', fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', fontFamily: 'Lato, sans-serif', fontWeight: 400, lineHeight: 1.7, maxWidth: '42ch', margin: '0 auto 0.75rem' }}>
            {m.intro}
          </p>
          <p style={{ color: '#9a5068', fontSize: '0.9rem', fontFamily: 'Lato, sans-serif' }}>
            {m.count(filledCount, TOTAL_SLOTS)}
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
          {Array.from({ length: TOTAL_SLOTS }, (_, i) => {
            const mem = memories[i]
            return (
              <button
                key={i}
                onClick={() => openSlot(i)}
                className="relative group overflow-hidden"
                style={{
                  aspectRatio: '1',
                  borderRadius: '8px',
                  background: mem?.src ? 'transparent' : '#fff5f8',
                  border: mem?.src ? 'none' : '1.5px dashed rgba(212,105,138,0.28)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: mem?.src ? '0 2px 12px rgba(212,105,138,0.12)' : '0 1px 4px rgba(212,105,138,0.05)',
                }}
              >
                {mem?.src ? (
                  <>
                    <img src={mem.src} alt={mem.description || `Memory ${i + 1}`} className="w-full h-full object-cover" style={{ display: 'block' }} />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1 p-1"
                      style={{ background: 'rgba(212,105,138,0.7)', borderRadius: '8px' }}
                    >
                      {mem.date && <span className="font-display text-xs text-white" style={{ letterSpacing: '0.04em' }}>{mem.date}</span>}
                      {mem.location && <span className="font-display italic text-xs" style={{ color: 'rgba(255,255,255,0.85)' }}>{mem.location}</span>}
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-0.5 opacity-25 group-hover:opacity-55 transition-opacity">
                    <span style={{ color: '#d4698a', fontSize: '0.9rem' }}>+</span>
                    <span className="font-display" style={{ color: '#d4698a', fontSize: '0.45rem', letterSpacing: '0.08em' }}>
                      {String(i + 1).padStart(3, '0')}
                    </span>
                  </div>
                )}
              </button>
            )
          })}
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
            {t.continue}
          </button>
        </div>
      </div>

      {/* Modal */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(61,18,32,0.35)', backdropFilter: 'blur(6px)' }}
          onClick={e => e.target === e.currentTarget && closeModal()}
        >
          <div
            className="w-full max-w-sm rounded-2xl p-6 relative animate-page-enter"
            style={{ background: '#fff', boxShadow: '0 8px 60px rgba(212,105,138,0.2)' }}
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 flex items-center justify-center"
              style={{ color: 'rgba(212,105,138,0.6)', background: 'rgba(212,105,138,0.08)', border: 'none', fontSize: '1rem', cursor: 'pointer', width: '36px', height: '36px', borderRadius: '50%', minWidth: '36px' }}
            >
              ✕
            </button>

            <p className="font-display italic mb-4" style={{ color: '#d4698a', fontSize: '0.78rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {m.modalLabel(String(selected + 1).padStart(3, '0'))}
            </p>

            <label
              className="w-full mb-4 rounded-xl overflow-hidden flex items-center justify-center relative"
              style={{ height: '180px', background: '#fff5f8', border: '1.5px dashed rgba(212,105,138,0.25)', cursor: 'pointer', display: 'flex' }}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                style={{ fontSize: 0 }}
                onChange={handleFile}
              />
              {editing.src ? (
                <img src={editing.src} alt="Memory" className="w-full h-full object-cover pointer-events-none" />
              ) : (
                <div className="flex flex-col items-center gap-2 opacity-40 pointer-events-none">
                  <span style={{ fontSize: '1.8rem' }}>📷</span>
                  <span className="font-display text-xs" style={{ color: '#d4698a', letterSpacing: '0.1em' }}>{m.addPhoto}</span>
                </div>
              )}
            </label>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label style={labelStyle}>{m.date}</label>
                <input type="date" value={editing.date || ''} onChange={e => setEditing(p => ({ ...p, date: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>{m.time}</label>
                <input type="time" value={editing.time || ''} onChange={e => setEditing(p => ({ ...p, time: e.target.value }))} style={inputStyle} />
              </div>
            </div>
            <div className="mb-3">
              <label style={labelStyle}>{m.location}</label>
              <input type="text" placeholder={m.locationPlaceholder} value={editing.location || ''} onChange={e => setEditing(p => ({ ...p, location: e.target.value }))} style={inputStyle} />
            </div>
            <div className="mb-5">
              <label style={labelStyle}>{m.description}</label>
              <textarea placeholder={m.descPlaceholder} rows={3} value={editing.description || ''} onChange={e => setEditing(p => ({ ...p, description: e.target.value }))} style={{ ...inputStyle, resize: 'none' }} />
            </div>

            <div className="flex gap-3">
              <button
                onClick={save}
                className="flex-1 rounded-xl text-sm"
                style={{ background: 'linear-gradient(135deg, #d4698a, #e88faa)', border: 'none', color: '#fff', cursor: 'pointer', fontFamily: 'Lato, sans-serif', letterSpacing: '0.1em', minHeight: '48px' }}
              >
                {m.save}
              </button>
              {memories[selected] && (
                <button
                  onClick={remove}
                  className="px-4 rounded-xl text-sm"
                  style={{ background: 'transparent', border: '1px solid rgba(212,105,138,0.2)', color: 'rgba(154,80,104,0.6)', cursor: 'pointer', fontFamily: 'Lato, sans-serif', minHeight: '48px' }}
                >
                  {m.remove}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
