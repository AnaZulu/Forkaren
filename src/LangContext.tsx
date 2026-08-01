import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { translations } from './i18n'
import type { Lang } from './i18n'

interface LangCtx {
  lang: Lang
  t: typeof translations['en']
  toggle: () => void
}

const LangContext = createContext<LangCtx>({
  lang: 'en',
  t: translations.en,
  toggle: () => {},
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const toggle = () => setLang(l => l === 'en' ? 'es' : 'en')
  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
