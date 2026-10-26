import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { strings } from './strings.js'

export const LANGS = ['ar', 'en']
const DEFAULT_LANG = 'ar'
const STORAGE_KEY = 'caesar-lang'

/** Language priority: ?lang= in the URL → the visitor's last choice → Arabic. */
function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (LANGS.includes(fromUrl)) return fromUrl
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (LANGS.includes(saved)) return saved
  } catch {
    /* storage can be unavailable (private mode) — fall back to the default */
  }
  return DEFAULT_LANG
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  // Keep <html>, the page title, the description and the URL in sync with the language
  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    document.title = strings[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', strings[lang].meta.description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'ar' ? 'ar_EG' : 'en_US')

    const url = new URL(window.location.href)
    if (lang === DEFAULT_LANG) url.searchParams.delete('lang')
    else url.searchParams.set('lang', lang)
    window.history.replaceState(null, '', url)
  }, [lang, dir])

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRtl: dir === 'rtl',
      t: strings[lang],
      setLang,
      toggle: () => setLang(lang === 'ar' ? 'en' : 'ar'),
      /** Pick the current language from a { ar, en } value; plain strings pass through. */
      L: (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] ?? v[DEFAULT_LANG] : v),
    }),
    [lang, dir, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  return useContext(LanguageContext)
}
