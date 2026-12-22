'use client'

import React from 'react'
import Image from 'next/image'
import Reveal from '@/common/components/elements/Reveal'
import Icon, { type IconName } from '@/common/components/elements/Icon'
import { useLanguage } from '@/common/i18n/LanguageProvider'

const icons: IconName[] = ['flag', 'language', 'phone', 'shield', 'lock', 'support']
const INK = '#334155'
const IMAGE = '/assets/img/slider/slider (2).jpg'

const WhySection = () => {
    const { t } = useLanguage()
    const w = t.home.why

    return (
        <section className={`bg-[#f7f7f7] py-20 lg:py-28`}>
            <div className="container mx-auto grid gap-14 px-6 md:px-16 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20 items-start">
                {/* ---------- Left: sticky heading + framed photo ---------- */}
                <div className="lg:sticky lg:top-40">
                    <Reveal>
                        <p className={`font-display flex items-center gap-3 text-lg uppercase tracking-[0.2em] text-slate-500`} style={{ fontWeight: 400 }}>
                            <span className="h-px w-8 bg-slate-400" />
                            {w.eyebrow}
                        </p>
                    </Reveal>
                    <Reveal delay={100}>
                        <h2 className={`font-display mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold uppercase leading-[1.08]`} style={{ color: INK }}>
                            {w.title}?
                        </h2>
                    </Reveal>
                    <Reveal delay={200}>
                        <p className="mt-6 max-w-md text-lg lg:text-[1.2rem] leading-[1.8] text-[#555]">{w.intro}</p>
                    </Reveal>

                    <Reveal delay={300} className="mt-12 hidden lg:block">
                        <div className="group relative mr-4">
                            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.4rem] border border-slate-300 transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-6" />
                            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-slate-200 bg-white p-2.5">
                                <div className="relative h-full w-full overflow-hidden rounded-xl">
                                    <Image
                                        src={encodeURI(IMAGE)}
                                        alt="KanisaSoft"
                                        fill
                                        sizes="(min-width: 1024px) 520px, 100vw"
                                        quality={85}
                                        className="object-cover grayscale-[35%] transition-all duration-[1200ms] ease-out group-hover:scale-105 group-hover:grayscale-0"
                                    />
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* ---------- Right: numbered reasons ---------- */}
                <ol className="grid gap-x-12 sm:grid-cols-2">
                    {w.items.map((item, i) => (
                        <li key={item.title}>
                            <Reveal delay={(i % 2) * 120} className="h-full">
                                <div className="group relative h-full py-10">
                                    {/* top rule that fills on hover */}
                                    <span className="absolute inset-x-0 top-0 h-px bg-slate-300" />
                                    <span className="absolute left-0 top-0 h-[2px] w-0 bg-brand transition-all duration-700 group-hover:w-full" />

                                    <div className="flex items-center justify-between">
                                        <span className="grid h-14 w-14 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                                            <Icon name={icons[i]} size={22} strokeWidth={1.7} />
                                        </span>
                                        <span className={`text-4xl font-light text-slate-300 transition-colors duration-500 group-hover:text-slate-500`}>
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <h3 className={`font-display mt-7 text-xl lg:text-[1.45rem] font-bold leading-snug`} style={{ color: INK }}>
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-base lg:text-[1.05rem] leading-[1.8] text-[#555]">{item.text}</p>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default WhySection
