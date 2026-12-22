'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/common/i18n/LanguageProvider'

const HeaderTop = () => {
    const { t } = useLanguage()
    return (
        <div className="hidden lg:flex h-12 items-center justify-between mx-16">

            {/* Left: Support Information */}
            <div className="flex items-center gap-6">

                <a
                    href="tel:+255XXXXXXXXX"
                    className="flex items-center gap-2 text-slate-600 text-sm hover:text-amber-600 transition"
                >
                    <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
                    </svg>
                    {t.header.needHelp} +255 760 900 500
                </a>

                <span className="text-gray-300">|</span>

                <a
                    href="mailto:info@kanisasoft.co.tz"
                    className="text-slate-600 text-sm hover:text-amber-600 transition"
                >
                    info@kanisasoft.co.tz
                </a>

            </div>

            {/* Right: Quick Links */}
            <div className="flex items-center gap-6">

                <Link
                    href="/help"
                    className="text-slate-600 text-sm hover:text-amber-600 transition"
                >
                    {t.header.helpCenter}
                </Link>

                <a
                    href="https://wa.me/+255 760 900 500"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-600 text-sm hover:text-amber-600 transition"
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    >
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                    </svg>
                    {t.header.whatsapp}
                </a>

            </div>

        </div>
    )
}

export default HeaderTop
