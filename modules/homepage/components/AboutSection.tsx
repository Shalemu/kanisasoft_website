'use client'

import React from 'react'
import Link from 'next/link'
import Reveal from '@/common/components/elements/Reveal'
import MissionVisionCards from '@/common/components/elements/MissionVisionCards'
import { useLanguage } from '@/common/i18n/LanguageProvider'

const AboutSection = () => {
    const { t } = useLanguage()

    return (
        <section id="about" className={`bg-[#f7f7f7] py-16 lg:py-20`}>
            <div className="max-w-[1860px] mx-auto px-6 lg:px-[52px] grid lg:grid-cols-[1.45fr_2fr] gap-x-24 gap-y-12 items-start">
                {/* Left: heading, text, Read More */}
                <div>
                    <Reveal>
                        <h2 className="font-display text-5xl sm:text-6xl lg:text-[84px] font-normal leading-none tracking-tight text-[#334155]">
                            {t.nav.about}
                        </h2>
                    </Reveal>

                    <Reveal delay={100}>
                        <p className="mt-12 lg:mt-[72px] text-lg lg:text-[22px] leading-[1.64] text-[#1a1a1a]">
                            {t.about.who}
                        </p>
                    </Reveal>

                    <Reveal delay={200}>
                        <Link
                            href="/about"
                            className="group mt-14 lg:mt-[66px] font-display inline-flex items-center border border-[#334155] px-11 py-6 text-[19px] font-bold text-[#334155] transition-colors duration-300 hover:bg-[#334155] hover:text-white"
                        >
                            {t.about.readMore}
                            <span className="mx-6 h-7 w-[2px] bg-current" />
                            <svg className="transition-transform duration-300 group-hover:translate-x-1" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                <path d="M8 4l8 8-8 8" />
                            </svg>
                        </Link>
                    </Reveal>
                </div>

                {/* Right: Mission & Vision */}
                <MissionVisionCards className="lg:mt-[60px]" />
            </div>
        </section>
    )
}

export default AboutSection
