'use client'

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import en, { type Dictionary } from './dictionaries/en'
import sw from './dictionaries/sw'

export const LANGUAGES = {
    en: { label: 'English', short: 'EN' },
    sw: { label: 'Kiswahili', short: 'SW' },
} as const

export type Lang = keyof typeof LANGUAGES

const dictionaries: Record<Lang, Dictionary> = { en, sw }
const STORAGE_KEY = 'kanisasoft-lang'

type LanguageContextValue = {
    lang: Lang
    setLang: (lang: Lang) => void
    t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [lang, setLangState] = useState<Lang>('en')

    // Restore the saved choice on first load
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === 'en' || saved === 'sw') setLangState(saved)
    }, [])

    // Keep <html lang=".."> in sync (accessibility + SEO)
    useEffect(() => {
        document.documentElement.lang = lang
    }, [lang])

    const setLang = useCallback((next: Lang) => {
        setLangState(next)
        localStorage.setItem(STORAGE_KEY, next)
    }, [])

    return (
        <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
            {children}
        </LanguageContext.Provider>
    )
}

/** Usage: const { t, lang, setLang } = useLanguage();  <p>{t.nav.home}</p> */
export const useLanguage = () => {
    const ctx = useContext(LanguageContext)
    if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
    return ctx
}
