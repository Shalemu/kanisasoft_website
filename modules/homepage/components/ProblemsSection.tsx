'use client'

import React, { useState } from 'react'
import Reveal from '@/common/components/elements/Reveal'
import { useLanguage } from '@/common/i18n/LanguageProvider'

const BRAND = '#334155'
const YELLOW = '#f0ce32'

const Chevron = ({ up }: { up: boolean }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${up ? 'rotate-180' : ''}`} aria-hidden>
        <path d="M6 9l6 6 6-6" />
    </svg>
)

const ProblemsSection = () => {
    const { t } = useLanguage()
    const p = t.home.problems
    const [open, setOpen] = useState<number | null>(0)

    return (
        <section className={`bg-white py-16 lg:py-24`}>
            <div className="container mx-auto px-6 md:px-16 grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">
                {/* ---------- Left ---------- */}
                <div>
                    <Reveal>
                        <p className={`font-display text-2xl font-normal uppercase tracking-tight text-brand`} style={{ fontWeight: 400 }}>
                            {p.eyebrow}
                        </p>
                    </Reveal>
                    <Reveal delay={100}>
                        <h2 className={`font-display mt-4 text-4xl sm:text-5xl lg:text-[3.1rem] font-extrabold uppercase leading-[1.18] text-brand`}>
                            {p.title}
                        </h2>
                    </Reveal>
                    <Reveal delay={200}>
                        <p className="mt-6 text-lg lg:text-[1.3rem] leading-[1.75] text-[#555]">{p.intro}</p>
                    </Reveal>
                    <Reveal delay={300}>
                        <p className="mt-6 text-lg lg:text-[1.3rem] leading-[1.75] text-[#555]">
                            <strong className="font-semibold text-brand">{p.closingStrong}</strong> {p.closing}
                        </p>
                    </Reveal>
                </div>

                {/* ---------- Right: accordion ---------- */}
                <div className="lg:pt-5">
                    <Reveal>
                        <h3 className={`font-display text-4xl lg:text-[3.1rem] font-extrabold uppercase leading-tight text-brand`}>
                            {p.listTitle}
                        </h3>
                    </Reveal>
                    <Reveal delay={100}>
                        <p className="mt-5 text-lg lg:text-[1.3rem] leading-[1.75] text-[#555]">{p.listIntro}</p>
                    </Reveal>

                    <div className="mt-7 space-y-4">
                        {p.items.map((item, i) => {
                            const isOpen = open === i
                            return (
                                <Reveal key={item.title} delay={150 + i * 80}>
                                    <div className="border border-[#e3e3e3] bg-white">
                                        <button
                                            type="button"
                                            onClick={() => setOpen(isOpen ? null : i)}
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                                        >
                                            <span
                                                className={`font-display text-lg lg:text-[1.4rem] font-bold uppercase transition-colors duration-300`}
                                                style={{ color: BRAND }}
                                            >
                                                {item.title}
                                            </span>
                                            <span
                                                className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] transition-colors duration-300"
                                                style={{ background: isOpen ? YELLOW : BRAND, color: isOpen ? BRAND : '#fff' }}
                                            >
                                                <Chevron up={isOpen} />
                                            </span>
                                        </button>

                                        {/* smooth open/close */}
                                        <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                            <div className="overflow-hidden">
                                                <p className="border-t border-[#e3e3e3] px-8 py-6 text-lg lg:text-[1.3rem] leading-[1.8] text-[#555]">
                                                    {item.text}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProblemsSection
