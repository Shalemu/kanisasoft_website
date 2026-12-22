'use client'

import React from 'react'
import Link from 'next/link'
import Reveal from '@/common/components/elements/Reveal'
import Icon from '@/common/components/elements/Icon'
import { useLanguage } from '@/common/i18n/LanguageProvider'
import { useStats } from '@/common/hooks/useStats'
import { CONTACT } from '@/common/constant/contact'

const CtaSection = () => {
    const { t } = useLanguage()
    const c = t.home.cta
    const { churches } = useStats()

    return (
        <section className="bg-white px-4 py-20 lg:py-24">
            <Reveal>
                <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#334155] px-8 py-16 text-center text-white lg:px-20 lg:py-24">
                    <div className="absolute inset-0 hero-grid" />
                    <div className="absolute -top-32 left-1/2 h-[22rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-yellow/25 blur-[110px] hero-drift" />
                    <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border-2 border-dashed border-brand-yellow/30 hero-spin" />

                    <div className="relative">
                        <h2 className="font-display mx-auto max-w-3xl text-4xl lg:text-6xl font-extrabold leading-[1.08] tracking-[-0.03em]">
                            {c.title}
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-lg lg:text-xl leading-relaxed text-slate-300">
                            {c.text.replace('{n}', String(churches))}
                        </p>
                        <div className="mt-10 flex flex-wrap justify-center gap-4">
                            <Link
                                href="/register"
                                className="group/btn inline-flex items-center gap-3 rounded-full bg-brand-yellow pl-8 pr-2 py-2 font-display font-bold text-[#334155] shadow-[0_10px_40px_-10px_rgba(240,206,50,0.6)] transition-transform duration-300 hover:-translate-y-0.5"
                            >
                                {c.start}
                                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#334155] text-brand-yellow transition-transform duration-300 group-hover/btn:rotate-[-45deg]">
                                    <Icon name="arrow" size={18} strokeWidth={2.5} />
                                </span>
                            </Link>
                            <a
                                href={CONTACT.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-8 py-4 font-display font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-brand"
                            >
                                <Icon name="whatsapp" size={22} strokeWidth={2} />
                                {c.whatsapp}
                            </a>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    )
}

export default CtaSection
