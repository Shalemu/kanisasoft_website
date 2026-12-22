'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/common/components/elements/Reveal'
import MissionVisionCards from '@/common/components/elements/MissionVisionCards'
import { useLanguage } from '@/common/i18n/LanguageProvider'
import { CONTACT } from '@/common/constant/contact'
import StatsSection from '@/modules/homepage/components/StatsSection'

// TODO (Timu Yetu): ongeza wanatimu hapa — picha weka kwenye public/assets/img/team/
// Mfano: { name: 'Jina Kamili', role: 'Cheo', photo: '/assets/img/team/jina.jpg' }
// Sehemu ya timu inaonekana tu ikiwa kuna angalau mwanatimu mmoja.
const team: { name: string; role: string; photo: string }[] = []

const Check = ({ className = '' }: { className?: string }) => (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6L9 17l-5-5" /></svg>
)

// Icons for: Integrity, Simplicity, Transparency, Personal support
const valueIcons = [
    <path key="0" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4" />,
    <path key="1" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
    <path key="2" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
    <path key="3" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z" />,
]

const AboutPage = () => {
    const { t } = useLanguage()
    const a = t.about

    const contacts = [
        { label: a.contactPhone, value: CONTACT.phone, href: CONTACT.whatsappHref, icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.18 2 2 0 0 1 4.1 1h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.1-.45c.9.34 1.85.57 2.8.7A2 2 0 0 1 22 16.92z" /> },
        { label: a.contactEmail, value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6" /> },
        { label: a.contactWebsite, value: CONTACT.website, href: CONTACT.websiteHref, icon: <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20" /> },
        { label: a.contactOffice, value: CONTACT.office, href: undefined, icon: <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /> },
    ].filter((c) => c.value)

    return (
        <>
            {/* ---------- Page hero ---------- */}
            <section className="relative overflow-hidden bg-[#334155] text-white">
                <div className="absolute inset-0 hero-grid" />
                <div className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-brand-yellow/25 blur-[100px] hero-drift" />
                <div className="absolute -bottom-40 right-10 w-[24rem] h-[24rem] rounded-full bg-brand-yellow/15 blur-[110px] hero-drift" style={{ animationDelay: '-9s' }} />

                <div className="relative container mx-auto px-6 md:px-16 py-24 lg:py-32 text-center">
                    <nav aria-label="Breadcrumb" className="hero-fade-up flex justify-center items-center gap-2 text-sm text-white/60">
                        <Link href="/" className="hover:text-brand-yellow transition-colors">{a.breadcrumbHome}</Link>
                        <span>/</span>
                        <span className="text-brand-yellow font-semibold">{t.nav.about}</span>
                    </nav>
                    <h1 className="hero-fade-up font-display mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em]" style={{ animationDelay: '120ms' }}>
                        {a.title} <span className="hero-shine">{a.titleHighlight}</span>
                    </h1>
                    <p className="hero-fade-up mt-6 text-lg md:text-xl text-slate-300 font-display font-semibold" style={{ animationDelay: '260ms' }}>
                        {a.slogan}
                    </p>
                </div>
            </section>

            {/* ---------- Who we are ---------- */}
            <section className="py-20 lg:py-28 bg-white">
                <div className="container mx-auto px-6 md:px-16 grid lg:grid-cols-2 gap-14 items-center">
                    <Reveal className="relative">
                        <div className="absolute -bottom-5 -left-5 w-full h-full rounded-[2rem] bg-brand-yellow" />
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-black/5">
                            <Image src={encodeURI('/assets/img/slider/slider (2).jpg')} alt="KanisaSoft" fill sizes="(min-width: 1024px) 600px, 100vw" quality={85} className="object-cover" />
                        </div>
                    </Reveal>

                    <div>
                        <Reveal>
                            <span className="inline-flex items-center gap-2 rounded-full bg-brand-yellow/20 px-4 py-1.5 text-sm font-semibold text-brand">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                                {a.eyebrow}
                            </span>
                        </Reveal>
                        <Reveal delay={100}>
                            <h2 className="font-display mt-5 text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-900">
                                KanisaSoft <span className="brand-mark">Limited</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={200}>
                            <p className="mt-6 text-lg leading-[1.85] text-slate-600">{a.who}</p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ---------- Live counters (same as homepage) ---------- */}
            <div className="border-t border-slate-100">
                <StatsSection />
            </div>

            {/* ---------- Mission & Vision ---------- */}
            <section className="py-20 lg:py-24 bg-slate-50">
                <div className="container mx-auto px-6 md:px-16">
                    <MissionVisionCards />
                </div>
            </section>

            {/* ---------- Values ---------- */}
            <section className="py-20 lg:py-28 bg-white">
                <div className="container mx-auto px-6 md:px-16">
                    <Reveal className="text-center">
                        <h2 className="font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-900">{a.valuesTitle}</h2>
                        <span className="block mx-auto mt-4 h-1 w-14 rounded-full bg-brand-yellow" />
                    </Reveal>
                    <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {a.values.map((v, i) => (
                            <Reveal key={v} delay={i * 120} className="h-full">
                                <div className="group h-full rounded-3xl border border-slate-200 bg-white p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:bg-[#334155] hover:shadow-2xl">
                                    <div className="mx-auto grid place-items-center w-16 h-16 rounded-2xl bg-brand-yellow/20 text-brand transition-all duration-500 group-hover:bg-brand-yellow group-hover:text-[#334155] group-hover:rotate-[-6deg]">
                                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{valueIcons[i]}</svg>
                                    </div>
                                    <h3 className="font-display mt-6 text-xl font-extrabold text-slate-900 transition-colors duration-500 group-hover:text-white">{v}</h3>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Our promise ---------- */}
            <section className="relative overflow-hidden py-20 lg:py-28 bg-[#334155] text-white">
                <div className="absolute inset-0 hero-grid opacity-60" />
                <div className="relative container mx-auto px-6 md:px-16 grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
                    <Reveal>
                        <h2 className="font-display text-4xl lg:text-5xl font-extrabold leading-tight tracking-[-0.03em]">{a.promiseTitle}</h2>
                        <span className="block mt-5 h-1 w-14 rounded-full bg-brand-yellow" />
                    </Reveal>
                    <div role="list" className="grid sm:grid-cols-2 gap-5">
                        {a.promises.map((p, i) => (
                            <Reveal key={p} delay={i * 120} className="h-full">
                                <div role="listitem" className="flex h-full items-start gap-4 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur transition-colors duration-300 hover:bg-white/10">
                                    <span className="grid shrink-0 place-items-center w-9 h-9 rounded-full bg-brand-yellow text-[#334155]"><Check /></span>
                                    <span className="text-base lg:text-lg font-medium leading-relaxed">{p}</span>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Team (shown once members are added) ---------- */}
            {team.length > 0 && (
                <section className="py-20 lg:py-28 bg-white">
                    <div className="container mx-auto px-6 md:px-16">
                        <Reveal className="text-center">
                            <h2 className="font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-900">{a.teamTitle}</h2>
                            <span className="block mx-auto mt-4 h-1 w-14 rounded-full bg-brand-yellow" />
                        </Reveal>
                        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {team.map((m, i) => (
                                <Reveal key={m.name} delay={i * 120}>
                                    <div className="group text-center">
                                        <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100">
                                            <Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                        </div>
                                        <h3 className="font-display mt-5 text-lg font-extrabold text-slate-900">{m.name}</h3>
                                        <p className="text-sm font-semibold text-brand">{m.role}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ---------- Contact ---------- */}
            <section className="py-20 lg:py-28 bg-slate-50">
                <div className="container mx-auto px-6 md:px-16">
                    <Reveal className="text-center">
                        <h2 className="font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-900">{a.contactTitle}</h2>
                        <p className="mt-4 text-lg text-slate-600">{a.contactSubtitle}</p>
                    </Reveal>
                    <div className={`mt-14 grid sm:grid-cols-2 gap-6 ${contacts.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                        {contacts.map((c, i) => {
                            const inner = (
                                <>
                                    <div className="mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-[#334155] text-brand-yellow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{c.icon}</svg>
                                    </div>
                                    <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-slate-500">{c.label}</p>
                                    <p className="font-display mt-1 text-lg font-bold text-slate-900 break-words">{c.value}</p>
                                </>
                            )
                            const cls = 'group block h-full rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl'
                            return (
                                <Reveal key={c.label} delay={i * 120} className="h-full">
                                    {c.href ? (
                                        <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={cls}>{inner}</a>
                                    ) : (
                                        <div className={cls}>{inner}</div>
                                    )}
                                </Reveal>
                            )
                        })}
                    </div>

                    {/* CTA band */}
                    <Reveal delay={200}>
                        <div className="relative mt-20 overflow-hidden rounded-[2rem] bg-[#334155] px-8 py-14 lg:px-16 text-center text-white">
                            <div className="absolute inset-0 hero-grid" />
                            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[32rem] h-[20rem] rounded-full bg-brand-yellow/25 blur-[100px]" />
                            <div className="relative">
                                <h2 className="font-display text-3xl lg:text-4xl font-extrabold tracking-[-0.02em]">{a.ctaTitle}</h2>
                                <p className="mt-3 text-lg text-slate-300">
                                    KanisaSoft — <span className="hero-shine font-display font-bold">{a.slogan}</span>
                                </p>
                                <div className="mt-8 flex flex-wrap justify-center gap-4">
                                    <Link href="/register" className="rounded-full bg-brand-yellow px-8 py-4 font-display font-bold text-[#334155] shadow-[0_10px_40px_-10px_rgba(240,206,50,0.6)] transition-transform duration-300 hover:-translate-y-0.5">
                                        {a.ctaStart}
                                    </Link>
                                    <Link href="/demo" className="rounded-full border border-white/25 bg-white/5 px-8 py-4 font-display font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#334155]">
                                        {a.ctaDemo}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    )
}

export default AboutPage
