'use client'

import React from 'react'
import Reveal from './Reveal'
import { useLanguage } from '@/common/i18n/LanguageProvider'

// Solid white icons (flat style)
const MissionIcon = () => (
    <svg viewBox="0 0 128 104" className="h-[100px] w-auto" fill="currentColor" aria-hidden>
        {/* board */}
        <path d="M44 0h76a8 8 0 0 1 8 8v64a8 8 0 0 1-8 8H76V64h36V16H60v14H44V8a8 8 0 0 1 8-8z" />
        <rect x="76" y="50" width="26" height="14" rx="3" />
        {/* person */}
        <circle cx="30" cy="44" r="18" />
        <path d="M0 96c0-15.5 12.5-28 28-28h6c15.5 0 28 12.5 28 28v0a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z" />
    </svg>
)
const VisionIcon = () => (
    <svg viewBox="0 0 88 104" className="h-[100px] w-auto" fill="currentColor" aria-hidden>
        <rect x="16" y="0" width="12" height="20" rx="3" />
        <rect x="60" y="0" width="12" height="20" rx="3" />
        <path fillRule="evenodd" d="M8 10h72a8 8 0 0 1 8 8v78a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8zm2 28v56h68V38z" />
        <path d="M24 66l14 14 26-26" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square" />
    </svg>
)

/** "Our Mission" + "Our Vision" — flat square cards, used on the homepage and the About page. */
const MissionVisionCards = ({ className = '' }: { className?: string }) => {
    const { t } = useLanguage()
    const cards = [
        { icon: <MissionIcon />, title: t.about.missionTitle, text: t.about.mission, bg: 'bg-brand text-white' },
        { icon: <VisionIcon />, title: t.about.visionTitle, text: t.about.vision, bg: 'bg-brand-yellow text-brand' },
    ]

    return (
        <div className={`grid sm:grid-cols-2 gap-8 lg:gap-11 ${className}`}>
            {cards.map((c, i) => (
                <Reveal key={c.title} delay={150 + i * 150} className="h-full">
                    <article className={`h-full lg:min-h-[512px] ${c.bg} px-8 py-10 lg:px-11 lg:pt-11 lg:pb-12`}>
                        {c.icon}
                        <h3 className="font-display mt-8 text-[28px] lg:text-[31px] font-bold leading-tight">{c.title}</h3>
                        <p className="mt-6 text-lg lg:text-[22px] leading-[1.9] font-normal">{c.text}</p>
                    </article>
                </Reveal>
            ))}
        </div>
    )
}

export default MissionVisionCards
