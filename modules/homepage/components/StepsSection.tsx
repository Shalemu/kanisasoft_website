'use client'

import React from 'react'
import Reveal from '@/common/components/elements/Reveal'
import SectionHeading from '@/common/components/elements/SectionHeading'
import { useLanguage } from '@/common/i18n/LanguageProvider'

const StepsSection = () => {
    const { t } = useLanguage()
    const s = t.home.steps

    return (
        <section className="bg-white py-20 lg:py-28">
            <div className="container mx-auto px-6 md:px-16">
                <SectionHeading eyebrow={s.eyebrow} title={s.title} />

                <div className="relative mt-16">
                    {/* connecting line (desktop) */}
                    <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-gradient-to-r from-brand-yellow/40 via-brand-yellow to-brand-yellow/40 lg:block" />

                    <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                        {s.items.map((step, i) => (
                            <li key={step.title}>
                                <Reveal delay={i * 150} className="text-center">
                                    <div className="group">
                                        <span className="font-display relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#334155] text-2xl font-extrabold text-brand-yellow ring-8 ring-white transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-yellow group-hover:text-[#334155]">
                                            {i + 1}
                                        </span>
                                        <h3 className="font-display mt-6 text-xl font-extrabold text-slate-900">{step.title}</h3>
                                        <p className="mx-auto mt-3 max-w-xs text-base leading-relaxed text-slate-600">{step.text}</p>
                                    </div>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}

export default StepsSection
