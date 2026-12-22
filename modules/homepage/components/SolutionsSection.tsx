'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/common/components/elements/Reveal'
import Icon, { type IconName } from '@/common/components/elements/Icon'
import FeatureMockup from './FeatureMockups'
import { useLanguage } from '@/common/i18n/LanguageProvider'

// Icon, link and screenshot per feature — same order as home.features.items.
// Features without a screenshot show an illustrative mock screen instead.
const SHOT = '/assets/img/screenshot/'
const featureMedia: { icon: IconName; href: string; screenshot?: string; url: string }[] = [
    { icon: 'users', href: '/features/members', screenshot: `${SHOT}washirika.png`, url: 'washirika' },
    { icon: 'wallet', href: '/features/contributions', screenshot: `${SHOT}mapato (2).png`, url: 'fedha/mapato' },
    { icon: 'calculator', href: '/features/finance', screenshot: `${SHOT}mapato (1).png`, url: 'fedha/ripoti' },
    { icon: 'message', href: '/features/sms', screenshot: `${SHOT}sms.png`, url: 'sms' },
    { icon: 'chart', href: '/features/reports', url: 'ripoti' }, // TODO: add a dashboard/reports screenshot
    { icon: 'portal', href: '/features/member-portal', screenshot: `${SHOT}sadaka.png`, url: 'michango-yangu' },
]

const INK = '#334155'

/** Minimal outlined browser frame around a screenshot (or mock). */
const BrowserFrame = ({ index, alt, reverse }: { index: number; alt: string; reverse: boolean }) => {
    const m = featureMedia[index]
    return (
        <div className="group relative">
            {/* offset outline behind the frame */}
            <div
                className={`absolute inset-0 rounded-[1.4rem] border border-slate-300 transition-transform duration-700 ${reverse ? '-translate-x-4 translate-y-4 group-hover:-translate-x-6 group-hover:translate-y-6' : 'translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6'}`}
            />
            <div className="relative rounded-[1.4rem] border border-slate-200 bg-white p-2.5 shadow-[0_30px_70px_-35px_rgba(15,23,42,0.35)] transition-transform duration-700 group-hover:-translate-y-1">
                {/* window bar */}
                <div className="flex items-center gap-1.5 px-2.5 pb-2.5 pt-1">
                    <span className="h-2.5 w-2.5 rounded-full border border-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full border border-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full border border-slate-300" />
                    <span className="ml-3 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-full border border-slate-200 px-3 py-1 text-[11px] text-slate-400">
                        <Icon name="lock" size={10} strokeWidth={2.2} />
                        kanisalenu.kanisasoft.co.tz/{m.url}
                    </span>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    {m.screenshot ? (
                        <Image
                            src={encodeURI(m.screenshot)}
                            alt={alt}
                            width={1882}
                            height={880}
                            sizes="(min-width: 1024px) 720px, 100vw"
                            quality={90}
                            className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                        />
                    ) : (
                        <div className="p-4 sm:p-6">
                            <FeatureMockup index={index} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

const SolutionsSection = () => {
    const { t } = useLanguage()
    const f = t.home.features

    return (
        <section id="features" className={`bg-white py-20 lg:py-28`}>
            <div className="container mx-auto px-6 md:px-16">
                {/* ---------- Heading ---------- */}
                <div className="mx-auto max-w-3xl text-center">
                    <Reveal>
                        <p className={`font-display inline-flex items-center gap-3 text-lg uppercase tracking-[0.2em] text-slate-500`} style={{ fontWeight: 400 }}>
                            <span className="h-px w-8 bg-slate-400" />
                            {f.eyebrow}
                            <span className="h-px w-8 bg-slate-400" />
                        </p>
                    </Reveal>
                    <Reveal delay={100}>
                        <h2 className={`font-display mt-4 text-4xl sm:text-5xl lg:text-[3.1rem] font-extrabold uppercase leading-[1.15]`} style={{ color: INK }}>
                            {f.title}
                        </h2>
                    </Reveal>
                    <Reveal delay={200}>
                        <p className="mt-5 text-lg lg:text-xl leading-[1.75] text-[#555]">{f.subtitle}</p>
                    </Reveal>
                </div>

                {/* ---------- Zig-zag feature rows ---------- */}
                <div className="mt-20 space-y-24 lg:space-y-32">
                    {f.items.map((item, i) => {
                        const reverse = i % 2 === 1
                        const m = featureMedia[i]
                        return (
                            <div key={item.tag} className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                                {/* Text */}
                                <div className={reverse ? 'lg:order-2' : ''}>
                                    <Reveal>
                                        <div className="flex items-center gap-4">
                                            <span className={`font-display grid h-14 w-14 place-items-center rounded-full border border-slate-300 text-lg font-bold`} style={{ color: INK }}>
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className="h-px w-10 bg-slate-300" />
                                            <span className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-slate-700">
                                                <Icon name={m.icon} size={20} strokeWidth={1.8} />
                                            </span>
                                        </div>
                                    </Reveal>
                                    <Reveal delay={80}>
                                        <p className={`font-display mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500`}>{item.tag}</p>
                                    </Reveal>
                                    <Reveal delay={160}>
                                        <h3 className={`font-display mt-3 text-3xl lg:text-[2.6rem] font-extrabold leading-[1.15]`} style={{ color: INK }}>
                                            {item.title}
                                        </h3>
                                    </Reveal>
                                    <Reveal delay={240}>
                                        <p className="mt-5 text-lg lg:text-[1.2rem] leading-[1.8] text-[#555]">{item.text}</p>
                                    </Reveal>
                                    <Reveal delay={320}>
                                        <Link
                                            href={m.href}
                                            className={`font-display group/btn mt-8 inline-flex items-center gap-4 rounded-full border border-brand py-3 pl-7 pr-3 text-sm font-bold uppercase tracking-wider text-brand transition-colors duration-300 hover:bg-brand hover:text-white`}
                                        >
                                            {f.learnMore}
                                            <span className="grid h-8 w-8 place-items-center rounded-full border border-current transition-transform duration-300 group-hover/btn:rotate-[-45deg]">
                                                <Icon name="arrow" size={14} strokeWidth={2.4} />
                                            </span>
                                        </Link>
                                    </Reveal>
                                </div>

                                {/* Screenshot */}
                                <Reveal delay={150} className={reverse ? 'lg:order-1' : ''}>
                                    <BrowserFrame index={i} alt={`${item.tag} — KanisaSoft`} reverse={reverse} />
                                </Reveal>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default SolutionsSection
