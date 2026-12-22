'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/common/i18n/LanguageProvider'

// Images + links per slide. The TEXT for each slide lives in
// common/i18n/dictionaries/en.ts & sw.ts (slider.slides — same order as here).
// TODO: replace slide 1 image with the real KanisaSoft dashboard screenshot (laptop + phone)
const slides = [
    { image: '/assets/img/slider/slider (2).jpg', href: '/register' },
    { image: '/assets/img/slider/slider (1).jpg', href: '/features/members' },
    { image: '/assets/img/slider/slider (4).jpg', href: '/features/reports' },
    { image: '/assets/img/slider/slider (3).jpg', href: '/features/contributions' },
]
const DEMO_HREF = '/demo'

const AUTOPLAY_MS = 7000
const pad = (n: number) => String(n).padStart(2, '0')
const delay = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` })

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
)
const SparkIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" /></svg>
)

const Slider = () => {
    const [current, setCurrent] = useState(0)
    const [paused, setPaused] = useState(false)
    const sectionRef = useRef<HTMLElement>(null)

    const goTo = useCallback((i: number) => setCurrent((i + slides.length) % slides.length), [])
    const next = useCallback(() => goTo(current + 1), [current, goTo])
    const prev = useCallback(() => goTo(current - 1), [current, goTo])

    useEffect(() => {
        if (paused) return
        const id = setTimeout(next, AUTOPLAY_MS)
        return () => clearTimeout(id)
    }, [current, paused, next])

    // Subtle mouse parallax (CSS variables, no re-render)
    const onMouseMove = (e: React.MouseEvent) => {
        const el = sectionRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', String((e.clientX - r.left) / r.width - 0.5))
        el.style.setProperty('--my', String((e.clientY - r.top) / r.height - 0.5))
    }
    const parallax = (strength: number): React.CSSProperties => ({
        transform: `translate3d(calc(var(--mx, 0) * ${strength}px), calc(var(--my, 0) * ${strength}px), 0)`,
        transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
    })

    const { t, lang } = useLanguage()
    const slide = { ...t.slider.slides[current], ...slides[current] }
    // Build the headline word-by-word; "\n" in the title = line break
    const multiLine = slide.title.includes('\n')
    const headline: { word: string; hl: boolean; br: boolean }[] = []
    slide.title.split('\n').forEach((line, li) =>
        line.split(' ').filter(Boolean).forEach((word, wi) => headline.push({ word, hl: false, br: li > 0 && wi === 0 }))
    )
    slide.highlight.split(' ').filter(Boolean).forEach((word, wi) => headline.push({ word, hl: true, br: multiLine && wi === 0 }))

    return (
        <section
            ref={sectionRef}
            className="relative w-full min-h-[680px] md:h-[680px] overflow-hidden bg-[#334155]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onMouseMove={onMouseMove}
            aria-roledescription="carousel"
        >
            {/* ---------- Background layers (cross-fade) ---------- */}
            {slides.map((s, i) => (
                <div
                    key={s.image}
                    className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${i === current ? 'opacity-100' : 'opacity-0'}`}
                    aria-hidden
                >
                    <Image
                        src={encodeURI(s.image)}
                        alt=""
                        fill
                        sizes="100vw"
                        quality={60}
                        priority={i === 0}
                        className="hidden md:block object-cover scale-125 blur-3xl opacity-40"
                    />
                    {/* Mobile: the photo itself, faint, behind the text */}
                    <Image
                        src={encodeURI(s.image)}
                        alt=""
                        fill
                        sizes="100vw"
                        quality={80}
                        priority={i === 0}
                        className="md:hidden object-cover opacity-35"
                    />
                </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-[#334155] via-[#334155]/90 to-[#334155]/50" />
            <div className="absolute inset-0 hero-grid" />
            {/* Drifting glow orbs */}
            <div className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-brand-yellow/25 blur-[100px] hero-drift" />
            <div className="absolute -bottom-40 right-1/4 w-[26rem] h-[26rem] rounded-full bg-brand-yellow/20 blur-[110px] hero-drift" style={{ animationDelay: '-9s' }} />
            {/* Bottom fade into page */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#334155] to-transparent" />

            {/* ---------- Content (re-mounted per slide so animations replay) ---------- */}
            <div className="relative z-10 h-full container mx-auto px-6 md:px-16 grid md:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center pt-12 pb-28 md:pt-0 md:pb-16 min-h-[680px] md:min-h-0">
                {/* Text */}
                <div key={`text-${current}-${lang}`} className="text-white">
                    <span
                        className="hero-fade-up inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 backdrop-blur-md pl-2 pr-4 py-1.5 text-xs md:text-sm font-semibold tracking-wide text-amber-200"
                        style={delay(100)}
                    >
                        <span className="grid place-items-center w-6 h-6 rounded-full bg-brand-yellow text-[#334155]"><SparkIcon /></span>
                        {slide.eyebrow}
                    </span>

                    <h2 className={`font-display mt-6 leading-[1.08] font-extrabold tracking-[-0.035em] ${multiLine ? 'text-[2.2rem] sm:text-5xl lg:text-[3.6rem]' : 'text-[2.6rem] sm:text-6xl lg:text-7xl'}`}>
                        {headline.map(({ word, hl, br }, i) => (
                            <React.Fragment key={i}>
                                {br && <br />}
                                <span className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.25em]">
                                    <span
                                        className={`inline-block ${hl ? 'hero-shine' : 'hero-reveal-up'}`}
                                        style={
                                            hl
                                                ? { animation: `hero-reveal-up 1s cubic-bezier(0.22,1,0.36,1) ${250 + i * 90}ms both, hero-shine 6s linear infinite` }
                                                : delay(250 + i * 90)
                                        }
                                    >
                                        {word}
                                    </span>
                                </span>
                            </React.Fragment>
                        ))}
                    </h2>

                    <p className="hero-fade-up mt-6 max-w-xl text-base md:text-lg leading-relaxed text-slate-300/90" style={delay(250 + headline.length * 90)}>
                        {slide.description}
                    </p>

                    <div className="hero-fade-up mt-8 flex flex-wrap items-center gap-4" style={delay(400 + headline.length * 90)}>
                        <Link
                            href={slide.href}
                            className="group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-brand-yellow pl-7 pr-2 py-2 font-display font-bold text-[#334155] shadow-[0_10px_40px_-10px_rgba(240,206,50,0.6)] transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            {/* sheen sweep on hover */}
                            <span className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                            <span className="relative">{slide.cta}</span>
                            <span className="relative grid place-items-center w-10 h-10 rounded-full bg-[#334155] text-brand-yellow transition-transform duration-300 group-hover/btn:rotate-[-45deg]">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                            </span>
                        </Link>
                        <Link
                            href={DEMO_HREF}
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md px-7 py-4 font-display font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#334155] hover:-translate-y-0.5"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                            {t.slider.requestDemo}
                        </Link>
                    </div>

                    {/* Trust line */}
                    <ul className="hero-fade-up mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300" style={delay(550 + headline.length * 90)}>
                        {t.slider.trust.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                                <span className="grid place-items-center w-5 h-5 rounded-full bg-brand-yellow/15 text-brand-yellow">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Image composition */}
                <div key={`img-${current}`} className="relative hidden md:block" style={parallax(-18)}>
                    {/* rotating dashed ring + offset frame */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full border-2 border-dashed border-brand-yellow/40 hero-spin" />
                    <div className="hero-fade-up absolute -bottom-5 -right-5 w-full max-w-[560px] h-full rounded-[2rem] bg-brand-yellow opacity-90" style={delay(300)} />

                    <div className="hero-clip-reveal relative aspect-[4/3] w-full max-w-[560px] ml-auto overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15" style={delay(150)}>
                        <Image
                            src={encodeURI(slide.image)}
                            alt={`${slide.title} ${slide.highlight}`}
                            fill
                            sizes="(min-width: 768px) 560px, 100vw"
                            quality={90}
                            priority
                            className="object-cover hero-kenburns"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>

                    {/* Floating glass badges */}
                    <div className="absolute -left-8 top-10" style={parallax(14)}>
                        <div className="hero-pop-in" style={delay(900)}>
                            <div className="hero-float flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl px-4 py-3 shadow-2xl">
                                <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-yellow text-[#334155]"><CheckIcon /></span>
                                <span className="font-display text-sm font-semibold text-white whitespace-nowrap">{slide.badges[0]}</span>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -left-4 -bottom-8" style={parallax(22)}>
                        <div className="hero-pop-in" style={delay(1100)}>
                            <div className="hero-float flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-2xl" style={{ animationDelay: '-2.5s' }}>
                                <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-yellow text-white"><SparkIcon /></span>
                                <span className="font-display text-sm font-bold text-[#334155] whitespace-nowrap">{slide.badges[1]}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ---------- Controls ---------- */}
            <div className="absolute bottom-8 left-0 right-0 z-20">
                <div className="container mx-auto px-6 md:px-16 flex items-center justify-between">
                    <div className="flex items-center gap-5">
                        <span className="font-display text-white flex items-baseline gap-1">
                            <span key={current} className="hero-fade-up text-2xl font-extrabold">{pad(current + 1)}</span>
                            <span className="text-sm text-white/40 font-semibold">/ {pad(slides.length)}</span>
                        </span>
                        <div className="flex items-center gap-2">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    aria-label={`${t.slider.goTo} ${i + 1}`}
                                    className={`relative h-1 overflow-hidden rounded-full transition-all duration-500 ${i === current ? 'w-16 bg-white/20' : 'w-6 bg-white/20 hover:bg-white/50'}`}
                                >
                                    {i === current && (
                                        <span
                                            key={current}
                                            className="absolute inset-y-0 left-0 bg-brand-yellow animate-progress"
                                            style={{
                                                animationDuration: `${AUTOPLAY_MS}ms`,
                                                animationPlayState: paused ? 'paused' : 'running',
                                            }}
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={prev}
                            aria-label={t.slider.prev}
                            className="group/arrow w-12 h-12 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 hover:bg-white hover:text-[#334155] hover:scale-105"
                        >
                            <svg className="transition-transform group-hover/arrow:-translate-x-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                        </button>
                        <button
                            onClick={next}
                            aria-label={t.slider.next}
                            className="group/arrow w-12 h-12 rounded-full bg-brand-yellow text-[#334155] flex items-center justify-center shadow-[0_8px_30px_-8px_rgba(240,206,50,0.6)] transition-all duration-300 hover:scale-105"
                        >
                            <svg className="transition-transform group-hover/arrow:translate-x-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Slider
