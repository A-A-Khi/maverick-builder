import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import ar from './ar'
import en from './en'
import type { Locale, TranslationTree } from './types'

const STORAGE_KEY = 'maverick-locale'

const dictionaries: Record<Locale, TranslationTree> = { en, ar }

type LanguageContextValue = {
  locale: Locale
  dir: 'ltr' | 'rtl'
  t: TranslationTree
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'ar') return saved
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'ar' : 'en')
  }, [locale, setLocale])

  const dir: 'ltr' | 'rtl' = locale === 'ar' ? 'rtl' : 'ltr'
  const t = dictionaries[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    document.title = `${t.meta.siteName} | ${t.meta.tagline}`
  }, [locale, dir, t.meta.siteName, t.meta.tagline])

  const value = useMemo(
    () => ({ locale, dir, t, setLocale, toggleLocale }),
    [locale, dir, t, setLocale, toggleLocale],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
