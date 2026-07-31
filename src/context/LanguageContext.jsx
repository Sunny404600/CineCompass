import React, { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../i18n/translations.js'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('cinecompass-lang')
    return saved || 'en'
  })

  useEffect(() => {
    localStorage.setItem('cinecompass-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (key) => translations[lang][key] || key
  const toggleLang = () => setLang(prev => prev === 'en' ? 'zh' : 'en')

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
