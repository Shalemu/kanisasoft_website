import React from 'react'
import Reveal from './Reveal'

type Props = {
    eyebrow?: string
    title: string
    subtitle?: string
    light?: boolean // for dark backgrounds
    align?: 'center' | 'left'
}

const SectionHeading = ({ eyebrow, title, subtitle, light = false, align = 'center' }: Props) => {
    const center = align === 'center'
    return (
        <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
            {eyebrow && (
                <Reveal>
                    <span
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${light ? 'bg-white/10 text-brand-yellow ring-1 ring-white/15' : 'bg-brand-yellow/20 text-brand'}`}
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                        {eyebrow}
                    </span>
                </Reveal>
            )}
            <Reveal delay={100}>
                <h2
                    className={`font-display mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-[-0.03em] ${light ? 'text-white' : 'text-slate-900'}`}
                >
                    {title}
                </h2>
            </Reveal>
            {subtitle && (
                <Reveal delay={200}>
                    <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>
                </Reveal>
            )}
        </div>
    )
}

export default SectionHeading
