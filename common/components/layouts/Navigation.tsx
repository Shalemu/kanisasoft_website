
'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { useLanguage } from '@/common/i18n/LanguageProvider'

const Navigation = () => {
    const [featuresOpen, setFeaturesOpen] = useState(false)
    const { t } = useLanguage()
    const f = t.nav.featureList

    const features = [
        { name: f.members, href: '/features/members' },
        { name: f.contributions, href: '/features/contributions' },
        { name: f.finance, href: '/features/finance' },
        { name: f.sms, href: '/features/sms' },
        { name: f.reports, href: '/features/reports' },
        { name: f.memberPortal, href: '/features/member-portal' },
    ]

    const navLink =
        "h-16 px-4 flex items-center text-slate-600 font-semibold text-sm hover:text-amber-600 transition-colors"

    return (
        <nav className="w-full h-16 bg-white sticky top-16 z-50 hidden lg:block border-b border-gray-100">
            <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">

                {/* Main Navigation */}
                <div className="flex items-center h-full">

                    {/* Home */}
                    <Link href="/" className={navLink}>
                        {t.nav.home}
                    </Link>
                    
                        {/* About */}
                    <Link href="/about" className={navLink}>
                        {t.nav.about}
                    </Link>

                    {/* Features Dropdown */}
                    <div
                        className="relative h-full"
                        onMouseEnter={() => setFeaturesOpen(true)}
                        onMouseLeave={() => setFeaturesOpen(false)}
                    >
                        <button
                            type="button"
                            onClick={() => setFeaturesOpen(!featuresOpen)}
                            aria-expanded={featuresOpen}
                            className={`${navLink} gap-2`}
                        >
                            {t.nav.features}

                            <svg
                                className={`w-4 h-4 transition-transform ${
                                    featuresOpen ? 'rotate-180' : ''
                                }`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </button>

                        {featuresOpen && (
                            <div className="absolute top-full left-0 w-72 bg-white shadow-xl border border-gray-100 rounded-b-lg py-2">
                                {features.map((feature) => (
                                    <Link
                                        key={feature.href}
                                        href={feature.href}
                                        onClick={() => setFeaturesOpen(false)}
                                        className="block px-5 py-3 text-sm text-slate-600 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                                    >
                                        {feature.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Pricing */}
                    <Link href="/#pricing" className={navLink}>
                        {t.nav.pricing}
                    </Link>

                    {/* Churches */}
                    <Link href="/churches" className={navLink}>
                        {t.nav.churches}
                    </Link>

                

                    {/* Contact */}
                    <Link href="/contact" className={navLink}>
                        {t.nav.contact}
                    </Link>

                </div>

                {/* Right Navigation Actions */}
                <div className="flex items-center gap-6">

                    <Link
                        href="/login"
                        className="text-sm font-semibold text-slate-600 hover:text-amber-600 transition-colors"
                    >
                        {t.nav.login}
                    </Link>

                    <Link
                        href="/register"
                        className="px-6 py-3 bg-[#f0ce32] hover:bg-amber-600 text-white text-sm font-semibold rounded-md transition-colors shadow-sm"
                    >
                        {t.nav.freeTrial}
                    </Link>

                </div>
            </div>
        </nav>
    )
}

export default Navigation
