'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Reveal from '@/common/components/elements/Reveal'
import Icon, { type IconName } from '@/common/components/elements/Icon'
import { useLanguage } from '@/common/i18n/LanguageProvider'
import { useStats } from '@/common/hooks/useStats'

const GOLD = '#f0ce32'
const NAVY = '#334155'
// High-resolution photo for the right side (swap for another if you like)
const IMAGE = '/assets/img/slider/slider (4).jpg'

/** Counts from 0 to `target` once it scrolls into view. */
const Counter = ({ target, ready }: { target: number; ready: boolean }) => {
    const ref = useRef<HTMLSpanElement>(null)
    const [value, setValue] = useState(0)
    const [started, setStarted] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(([e]) => e.isIntersecting && setStarted(true), { threshold: 0.4 })
        io.observe(el)
        return () => io.disconnect()
    }, [])

    useEffect(() => {
        if (!started || !ready) return
        const duration = 2200
        const start = performance.now()
        let raf = 0
        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration)
            setValue(Math.round(target * (1 - Math.pow(1 - p, 3)))) // ease-out
            if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [started, ready, target])

    return <span ref={ref}>{value.toLocaleString('en-US')}+</span>
}

const StatsSection = () => {
    const { t } = useLanguage()
    const s = t.home.stats
    const stats = useStats()

    const items: { icon: IconName; value: number; label: string }[] = [
        { icon: 'church', value: stats.churches, label: s.churches },
        { icon: 'users', value: stats.members, label: s.members },
    ]

    return (
        <section className={`relative overflow-hidden bg-white py-20 lg:py-28`}>
            <div className="container mx-auto px-6 md:px-16 grid lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-20 items-center">
                {/* ---------- Left: heading, text, outlined counter cards ---------- */}
                <div>
                    <Reveal>
                        <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: NAVY }}>
                            <span className="h-0.5 w-10" style={{ background: GOLD }} />
                            {s.eyebrow}
                        </p>
                    </Reveal>
                    <Reveal delay={100}>
                        <h2 className={`font-display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] tracking-[-0.02em]`} style={{ color: NAVY }}>
                            {s.titleLead} <span className="brand-mark">{s.titleHighlight}</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={200}>
                        <p className="mt-6 text-lg lg:text-[1.2rem] leading-[1.8] text-slate-500">{s.text}</p>
                    </Reveal>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
                        {items.map((it, i) => (
                            <Reveal key={it.label} delay={300 + i * 150} className="h-full">
                                <div className="group relative h-full rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_25px_60px_-20px_rgba(51,65,85,0.25)]">
                                    {/* live indicator */}
                                    <span className="absolute top-5 right-5 flex h-2.5 w-2.5" title="Live">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-yellow opacity-75" />
                                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-yellow" />
                                    </span>

                                    {/* gold blob icon */}
                                    <div
                                        className="blob mx-auto grid h-32 w-32 place-items-center transition-transform duration-500 group-hover:scale-105"
                                        style={{ background: GOLD, color: NAVY, animationDelay: `${i * -3}s` }}
                                    >
                                        <Icon name={it.icon} size={54} strokeWidth={2.2} />
                                    </div>

                                    <p className={`font-display mt-7 text-5xl font-extrabold tracking-tight`} style={{ color: NAVY }}>
                                        <Counter target={it.value} ready={stats.loaded} />
                                    </p>
                                    <p className="mt-3 text-lg text-slate-500">{it.label}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* ---------- Right: premium image ---------- */}
                <Reveal delay={200} className="relative">
                    {/* decorative gold frame + dot pattern */}
                    <div className="absolute -right-4 -bottom-4 h-full w-full rounded-3xl border-2" style={{ borderColor: GOLD }} />
                    <div
                        className="absolute -left-6 -top-6 h-28 w-28 opacity-60"
                        style={{ backgroundImage: `radial-gradient(${GOLD} 2px, transparent 2px)`, backgroundSize: '14px 14px' }}
                    />

                    <div className="group relative aspect-[4/5] lg:aspect-auto lg:h-[680px] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(51,65,85,0.5)]">
                        <Image
                            src={encodeURI(IMAGE)}
                            alt="KanisaSoft"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            quality={85}
                            className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#334155]/80 via-[#334155]/10 to-transparent" />

                        {/* slogan card */}
                        <div className="absolute inset-x-6 bottom-6 flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur-xl">
                            <span className="blob grid h-14 w-14 shrink-0 place-items-center" style={{ background: GOLD, color: NAVY }}>
                                <Icon name="church" size={26} strokeWidth={2.2} />
                            </span>
                            <div>
                                <p className={`font-display text-lg font-bold text-white`}>KanisaSoft</p>
                                <p className="text-sm text-white/80">{t.about.slogan}</p>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

export default StatsSection
