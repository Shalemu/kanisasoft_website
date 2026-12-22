'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/common/components/elements/Reveal'
import Icon from '@/common/components/elements/Icon'
import { useLanguage } from '@/common/i18n/LanguageProvider'
import { useStats } from '@/common/hooks/useStats'

const BLUE = '#334155' // brand slate

// Featured churches — one outlined card each
const churches = [
    { prefix: 'FPCT', name: 'Kurasini', place: 'Dar es Salaam' },
    { prefix: 'FPCT', name: 'Kasulu Mjini', place: 'Kigoma' },
    { prefix: 'FPCT', name: 'Majengo', place: 'Moshi' },
]

// TODO (Shuhuda): add 3 real testimonials — the "What they say" block appears once this has entries.
// Example: { quote: 'Ripoti ya zaka tunaipata kwa dakika badala ya wiki mbili.', name: 'Jina', role: 'Mchungaji', church: 'FPCT Kurasini', photo: '/assets/img/testimonials/jina.jpg' }
const testimonials: { quote: string; name: string; role: string; church: string; photo?: string }[] = []

const ChurchesSection = () => {
    const { t } = useLanguage()
    const c = t.home.churches
    const { churches: n } = useStats()
    const others = Math.max(0, n - churches.length)

    return (
        <section className={`overflow-hidden bg-white pt-16 lg:pt-20`}>
            <div className="container mx-auto px-6 md:px-16">
                {/* ---------- Heading row ---------- */}
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-4xl">
                        <Reveal>
                            <h2 className="font-display text-5xl sm:text-6xl lg:text-[84px] font-normal leading-none tracking-tight" style={{ color: BLUE }}>
                                {c.heading}
                            </h2>
                        </Reveal>
                        <Reveal delay={100}>
                            <p className="mt-6 text-lg lg:text-[22px] leading-[1.75] text-brand">{c.intro.replace('{n}', String(n))}</p>
                        </Reveal>
                    </div>
                    <Reveal delay={200} className="shrink-0 lg:mb-3">
                        <Link
                            href="/register"
                            className="font-display group inline-flex items-center px-11 py-6 text-[19px] font-bold text-white transition-opacity duration-300 hover:opacity-90"
                            style={{ background: BLUE }}
                        >
                            {c.join}
                            <span className="mx-6 h-7 w-px bg-white/70" />
                            <svg className="transition-transform duration-300 group-hover:translate-x-1" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                <path d="M8 4l8 8-8 8" />
                            </svg>
                        </Link>
                    </Reveal>
                </div>

                {/* ---------- Church cards ---------- */}
                <div className="mt-14 grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:pb-28">
                    {churches.map((ch, i) => (
                        <Reveal key={ch.name} delay={i * 120} className="h-full">
                            <article className="group relative flex h-full flex-col overflow-hidden border border-slate-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#334155] hover:shadow-[0_30px_60px_-30px_rgba(51,65,85,0.45)]">
                                {/* top accent line that grows on hover */}
                                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: BLUE }} />

                                <div className="flex items-start justify-between">
                                    <span className="grid h-16 w-16 place-items-center rounded-full border border-slate-300 transition-colors duration-500 group-hover:border-[#334155]" style={{ color: BLUE }}>
                                        <Icon name="church" size={28} strokeWidth={1.6} />
                                    </span>
                                    <span className={`text-5xl font-light leading-none text-slate-200 transition-colors duration-500 group-hover:text-[#f0ce32]`}>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <p className="font-display mt-10 text-sm font-semibold tracking-[0.3em]" style={{ color: BLUE }}>{ch.prefix}</p>
                                <h3 className="font-display mt-1 text-[2rem] font-bold leading-tight tracking-tight" style={{ color: BLUE }}>{ch.name}</h3>

                                <div className="mt-auto pt-8">
                                    <div className="h-px w-full bg-slate-200" />
                                    <p className={`mt-5 flex items-center gap-2 text-lg font-light text-[#555]`}>
                                        <Icon name="pin" size={18} strokeWidth={1.6} className="text-slate-400" />
                                        {ch.place}
                                    </p>
                                </div>
                            </article>
                        </Reveal>
                    ))}

                    {/* "+N more churches" card */}
                    <Reveal delay={churches.length * 120} className="h-full">
                        <Link
                            href="/register"
                            className="group relative flex h-full min-h-[300px] flex-col overflow-hidden p-8 text-white transition-transform duration-500 hover:-translate-y-2"
                            style={{ background: BLUE }}
                        >
                            {/* subtle outline rings */}
                            <span className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-110" />
                            <span className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-125" />

                            <p className="font-display relative text-6xl font-bold leading-none tracking-tight">+{others}</p>
                            <p className={`relative mt-3 text-xl font-light text-white/85`}>{c.others}</p>

                            <span className="relative mt-auto inline-flex items-center gap-4 pt-10 text-base font-bold">
                                {c.join}
                                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/50 transition-all duration-300 group-hover:bg-white group-hover:text-[#334155]">
                                    <Icon name="arrow" size={16} strokeWidth={2.4} />
                                </span>
                            </span>
                        </Link>
                    </Reveal>
                </div>

                {/* ---------- Testimonials (shown once added) ---------- */}
                {testimonials.length > 0 && (
                    <div className="pb-20">
                        <Reveal>
                            <h3 className="font-display mt-16 text-center text-3xl lg:text-4xl font-normal" style={{ color: BLUE }}>{c.testimonialsTitle}</h3>
                        </Reveal>
                        <div className="mt-10 grid gap-6 lg:grid-cols-3">
                            {testimonials.map((q, i) => (
                                <Reveal key={q.name} delay={i * 120} className="h-full">
                                    <figure className="flex h-full flex-col border border-slate-200 bg-white p-8">
                                        <span className="text-6xl leading-none" style={{ color: BLUE }}>“</span>
                                        <blockquote className={`mt-2 flex-1 text-lg font-light leading-relaxed text-[#333]`}>{q.quote}</blockquote>
                                        <figcaption className="mt-6 flex items-center gap-4">
                                            {q.photo && (
                                                <span className="relative h-12 w-12 overflow-hidden rounded-full">
                                                    <Image src={q.photo} alt={q.name} fill sizes="48px" className="object-cover" />
                                                </span>
                                            )}
                                            <span>
                                                <span className="block font-bold" style={{ color: BLUE }}>{q.name}</span>
                                                <span className="block text-sm text-[#555]">{q.role}, {q.church}</span>
                                            </span>
                                        </figcaption>
                                    </figure>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default ChurchesSection
