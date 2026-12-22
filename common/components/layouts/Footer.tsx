'use client'

import React from 'react'
import Link from 'next/link'
import Icon, { type IconName } from '@/common/components/elements/Icon'
import LanguageSwitcher from './LanguageSwitcher'
import { useLanguage } from '@/common/i18n/LanguageProvider'
import { CONTACT } from '@/common/constant/contact'

const Footer = () => {
    const { t } = useLanguage()
    const f = t.nav.featureList
    const year = new Date().getFullYear()

    const companyLinks = [
        { label: t.nav.home, href: '/' },
        { label: t.nav.about, href: '/about' },
        { label: t.nav.pricing, href: '/#pricing' },
        { label: t.nav.churches, href: '/churches' },
        { label: t.footer.faq, href: '/#faq' },
        { label: t.nav.contact, href: '/contact' },
    ]

    const featureLinks = [
        { label: f.members, href: '/features/members' },
        { label: f.contributions, href: '/features/contributions' },
        { label: f.finance, href: '/features/finance' },
        { label: f.sms, href: '/features/sms' },
        { label: f.reports, href: '/features/reports' },
        { label: f.memberPortal, href: '/features/member-portal' },
    ]

    const contacts: { icon: IconName; label: string; href?: string; external?: boolean }[] = [
        { icon: 'phone', label: CONTACT.phone, href: CONTACT.phoneHref },
        { icon: 'whatsapp', label: t.footer.whatsapp, href: CONTACT.whatsappHref, external: true },
        { icon: 'message', label: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { icon: 'portal', label: CONTACT.website, href: CONTACT.websiteHref, external: true },
        ...(CONTACT.office ? [{ icon: 'pin' as IconName, label: CONTACT.office }] : []),
    ]

    const heading = 'font-display text-sm font-bold uppercase tracking-[0.18em] text-white'
    const link = 'group inline-flex items-center gap-2 text-[15px] text-slate-300 transition-colors duration-300 hover:text-brand-yellow'

    return (
        <footer className="relative overflow-hidden bg-brand text-white">
            <div className="absolute inset-0 hero-grid opacity-40" />

            <div className="relative container mx-auto px-6 md:px-16">
                {/* ---------- Main ---------- */}
                <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr] lg:gap-10 lg:py-20">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-block">
                            <img src="/assets/img/logo/logo.png" alt="KanisaSoft" className="h-11 w-auto" />
                        </Link>
                        <p className="font-display mt-5 text-lg font-bold text-brand-yellow">{t.about.slogan}</p>
                        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-slate-300">{t.slider.slides[0].description}</p>
                        <Link
                            href="/register"
                            className="font-display mt-7 inline-flex items-center gap-3 rounded-full bg-brand-yellow py-2 pl-6 pr-2 text-sm font-bold text-brand transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            {t.nav.freeTrial}
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-brand-yellow">
                                <Icon name="arrow" size={14} strokeWidth={2.5} />
                            </span>
                        </Link>
                    </div>

                    {/* Company */}
                    <nav aria-label={t.footer.company}>
                        <h3 className={heading}>{t.footer.company}</h3>
                        <span className="mt-3 block h-0.5 w-8 bg-brand-yellow" />
                        <ul className="mt-6 space-y-3.5">
                            {companyLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className={link}>
                                        <span className="h-px w-0 bg-brand-yellow transition-all duration-300 group-hover:w-3" />
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Features */}
                    <nav aria-label={t.nav.features}>
                        <h3 className={heading}>{t.nav.features}</h3>
                        <span className="mt-3 block h-0.5 w-8 bg-brand-yellow" />
                        <ul className="mt-6 space-y-3.5">
                            {featureLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className={link}>
                                        <span className="h-px w-0 bg-brand-yellow transition-all duration-300 group-hover:w-3" />
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div>
                        <h3 className={heading}>{t.footer.contact}</h3>
                        <span className="mt-3 block h-0.5 w-8 bg-brand-yellow" />
                        <ul className="mt-6 space-y-4">
                            {contacts.map((c) => {
                                const inner = (
                                    <>
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-brand-yellow transition-colors duration-300 group-hover:border-brand-yellow">
                                            <Icon name={c.icon} size={16} strokeWidth={1.8} />
                                        </span>
                                        <span className="break-all">{c.label}</span>
                                    </>
                                )
                                return (
                                    <li key={c.label}>
                                        {c.href ? (
                                            <a
                                                href={c.href}
                                                target={c.external ? '_blank' : undefined}
                                                rel={c.external ? 'noopener noreferrer' : undefined}
                                                className="group flex items-center gap-3 text-[15px] text-slate-300 transition-colors duration-300 hover:text-white"
                                            >
                                                {inner}
                                            </a>
                                        ) : (
                                            <span className="group flex items-center gap-3 text-[15px] text-slate-300">{inner}</span>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                        <div className="mt-7">
                            <LanguageSwitcher />
                        </div>
                    </div>
                </div>

                {/* ---------- Bottom bar ---------- */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-slate-400 sm:flex-row">
                    <p>
                        © {year} KanisaSoft Limited. {t.footer.rights}
                    </p>
                    <p className="font-display font-semibold">
                        KanisaSoft — <span className="text-brand-yellow">{t.about.slogan}</span>
                    </p>
                    <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="group inline-flex items-center gap-2 transition-colors hover:text-white">
                        {t.footer.backToTop}
                        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-brand-yellow group-hover:text-brand-yellow">
                            <Icon name="arrow" size={14} strokeWidth={2.5} className="-rotate-90" />
                        </span>
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
