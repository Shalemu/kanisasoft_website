'use client'

import React, { useState } from 'react'
import Reveal from '@/common/components/elements/Reveal'
import SectionHeading from '@/common/components/elements/SectionHeading'
import Icon from '@/common/components/elements/Icon'
import { useLanguage } from '@/common/i18n/LanguageProvider'

// TODO (FAQ): add once confirmed —
//  • "Tunalipaje?" (payment methods, e.g. M-Pesa, Airtel Money, Mixx by Yas, HaloPesa, bank)
//  • "Tukiamua kuacha, tunapata taarifa zetu?" (e.g. export to Excel)
//  • Support days & hours in "Msaada unapatikanaje?"
// Add them to home.faq.items in BOTH en.ts and sw.ts.

const FaqSection = () => {
    const { t } = useLanguage()
    const f = t.home.faq
    const [open, setOpen] = useState<number | null>(0)

    return (
        <section id="faq" className="bg-slate-50 py-20 lg:py-28">
            <div className="container mx-auto px-6 md:px-16 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20 items-start">
                <div className="lg:sticky lg:top-40">
                    <SectionHeading eyebrow={f.eyebrow} title={f.title} align="left" />
                </div>

                <div className="space-y-4">
                    {f.items.map((item, i) => {
                        const isOpen = open === i
                        return (
                            <Reveal key={item.q} delay={i * 60}>
                                <div className={`rounded-2xl bg-white ring-1 transition-all duration-300 ${isOpen ? 'shadow-lg ring-brand-yellow' : 'ring-slate-200'}`}>
                                    <button
                                        type="button"
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                                    >
                                        <span className="font-display text-base lg:text-lg font-bold text-slate-900">{item.q}</span>
                                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-brand-yellow text-[#334155]' : 'bg-slate-100 text-slate-600'}`}>
                                            <Icon name="plus" size={18} strokeWidth={2.5} />
                                        </span>
                                    </button>
                                    {/* smooth height animation via grid rows */}
                                    <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                        <div className="overflow-hidden">
                                            <p className="px-6 pb-6 text-base leading-relaxed text-slate-600">{item.a}</p>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default FaqSection
