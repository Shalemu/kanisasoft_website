'use client'

import React from 'react'
import { LANGUAGES, type Lang, useLanguage } from '@/common/i18n/LanguageProvider'

const LanguageSwitcher = () => {
    const { lang, setLang, t } = useLanguage()
    const options = Object.keys(LANGUAGES) as Lang[]

    return (
        <div
            role="radiogroup"
            aria-label={t.header.language}
            className="relative flex items-center rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur"
        >
            <svg className="relative ml-2 mr-1 text-white/70" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <div className="relative grid grid-cols-2">
                {/* sliding highlight */}
                <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-[#f0ce32] shadow transition-transform duration-300 ease-out"
                    style={{ transform: lang === 'sw' ? 'translateX(100%)' : 'translateX(0)' }}
                />
                {options.map((code) => {
                    const active = code === lang
                    return (
                        <button
                            key={code}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            title={LANGUAGES[code].label}
                            onClick={() => setLang(code)}
                            className={`relative z-10 w-11 py-1.5 text-xs font-bold tracking-wide rounded-full transition-colors duration-300 ${active ? 'text-slate-900' : 'text-white/80 hover:text-white'}`}
                        >
                            {LANGUAGES[code].short}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default LanguageSwitcher
