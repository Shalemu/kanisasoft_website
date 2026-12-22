'use client'

import React from 'react'
import Icon from '@/common/components/elements/Icon'

/*
 * Illustrative, skeleton-style "app screens" shown in the feature showcase
 * until real screenshots are added. No real data — shapes only.
 */

const d = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` })
const Bar = ({ w, className = 'bg-slate-200' }: { w: string; className?: string }) => <span className={`block h-2.5 rounded-full ${className}`} style={{ width: w }} />

const AVATARS = ['bg-brand-yellow', 'bg-brand-yellow', 'bg-brand-yellow', 'bg-brand-yellow', 'bg-brand-yellow']

const Members = () => (
    <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-4 py-3 text-slate-400">
            <Icon name="users" size={16} />
            <Bar w="40%" />
        </div>
        {AVATARS.map((c, i) => (
            <div key={c} className="hero-fade-up flex items-center gap-4 rounded-xl border border-slate-100 bg-white px-4 py-3" style={d(i * 110)}>
                <span className={`h-9 w-9 shrink-0 rounded-full ${c}`} />
                <div className="flex-1 space-y-2">
                    <Bar w={`${55 - i * 5}%`} className="bg-slate-300" />
                    <Bar w={`${35 + i * 4}%`} />
                </div>
                <span className="hidden sm:block rounded-full bg-brand-yellow/20 px-3 py-1"><Bar w="2.5rem" className="bg-brand-yellow" /></span>
                <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow" />
            </div>
        ))}
    </div>
)

const Contributions = () => {
    const bars = [45, 62, 38, 80, 55, 92, 70]
    return (
        <div>
            <div className="grid grid-cols-3 gap-3">
                {['bg-brand-yellow', 'bg-brand-yellow', 'bg-brand-yellow'].map((c, i) => (
                    <div key={c} className="hero-fade-up rounded-xl border border-slate-100 bg-white p-4" style={d(i * 120)}>
                        <Bar w="60%" />
                        <span className={`mt-3 block h-4 w-3/4 rounded ${c}`} />
                    </div>
                ))}
            </div>
            <div className="mt-4 flex h-40 items-end gap-3 rounded-xl border border-slate-100 bg-white px-5 pb-4 pt-6">
                {bars.map((h, i) => (
                    <span
                        key={i}
                        className={`hero-grow-y flex-1 rounded-t-md ${i === 5 ? 'bg-brand-yellow' : 'bg-[#334155]/80'}`}
                        style={{ height: `${h}%`, ...d(200 + i * 90) }}
                    />
                ))}
            </div>
        </div>
    )
}

const Finance = () => (
    <div>
        <div className="grid grid-cols-2 gap-3">
            <div className="hero-fade-up rounded-xl bg-brand-yellow/20 p-4 ring-1 ring-brand-yellow/20">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-yellow text-white"><Icon name="chart" size={16} strokeWidth={2.4} /></span>
                <span className="mt-3 block h-4 w-2/3 rounded bg-brand-yellow" />
            </div>
            <div className="hero-fade-up rounded-xl bg-brand-yellow p-4 ring-1 ring-brand-yellow" style={d(120)}>
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-yellow text-white rotate-180"><Icon name="chart" size={16} strokeWidth={2.4} /></span>
                <span className="mt-3 block h-4 w-1/2 rounded bg-brand-yellow" />
            </div>
        </div>
        <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-white">
            {[true, false, true, true, false].map((income, i) => (
                <div key={i} className="hero-fade-up flex items-center gap-4 px-4 py-3" style={d(250 + i * 90)}>
                    <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold text-white ${income ? 'bg-brand-yellow' : 'bg-brand-yellow'}`}>{income ? '+' : '−'}</span>
                    <div className="flex-1"><Bar w={`${60 - i * 6}%`} className="bg-slate-300" /></div>
                    <Bar w="3.5rem" className={income ? 'bg-slate-300' : 'bg-brand-yellow'} />
                </div>
            ))}
        </div>
        <div className="mt-4 flex justify-end">
            <span className="hero-fade-up inline-flex items-center gap-2 rounded-lg bg-[#334155] px-4 py-2 text-xs font-bold text-white" style={d(700)}>
                <Icon name="calculator" size={14} /> PDF
            </span>
        </div>
    </div>
)

const Sms = () => (
    <div className="grid gap-4 sm:grid-cols-[1fr_0.8fr]">
        <div className="rounded-xl border border-slate-100 bg-white p-4">
            <div className="flex flex-wrap gap-2">
                {['bg-brand-yellow/20', 'bg-brand-yellow', 'bg-brand-yellow/20'].map((c, i) => (
                    <span key={c} className={`hero-fade-up rounded-full px-3 py-1.5 ${c}`} style={d(i * 100)}><Bar w="3rem" className="bg-slate-400/50" /></span>
                ))}
            </div>
            <div className="mt-4 space-y-2.5 rounded-lg bg-slate-50 p-4">
                <Bar w="95%" /><Bar w="88%" /><Bar w="70%" />
            </div>
            <span className="hero-fade-up mt-4 flex items-center justify-center gap-2 rounded-lg bg-brand-yellow py-2.5 text-sm font-bold text-[#334155]" style={d(400)}>
                <Icon name="message" size={16} strokeWidth={2.2} /> SMS
            </span>
        </div>
        <div className="space-y-3">
            {[0, 1, 2].map((i) => (
                <div key={i} className="hero-fade-up rounded-2xl rounded-tl-sm bg-[#334155] p-3.5" style={d(500 + i * 220)}>
                    <Bar w="90%" className="bg-white/40" />
                    <span className="mt-2 block"><Bar w="60%" className="bg-white/25" /></span>
                    <span className="mt-2 block text-right text-[10px] font-bold text-brand-yellow">✓✓</span>
                </div>
            ))}
        </div>
    </div>
)

const Reports = () => (
    <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <div className="rounded-xl border border-slate-100 bg-white p-4">
            <Bar w="35%" className="bg-slate-300" />
            <svg viewBox="0 0 300 140" className="mt-3 w-full" aria-hidden>
                <defs>
                    <linearGradient id="fm-area" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#334155" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#334155" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {[35, 70, 105].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#eef2f7" />)}
                <path className="hero-fade-up" style={d(600)} d="M0 120 L50 95 L100 102 L150 70 L200 62 L250 38 L300 25 L300 140 L0 140Z" fill="url(#fm-area)" />
                <path className="hero-draw" d="M0 120 L50 95 L100 102 L150 70 L200 62 L250 38 L300 25" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <path className="hero-draw" style={d(300)} d="M0 128 L50 118 L100 112 L150 104 L200 92 L250 86 L300 70" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            </svg>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-white p-4">
            <svg viewBox="0 0 42 42" className="h-28 w-28 -rotate-90" aria-hidden>
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#eef2f7" strokeWidth="6" />
                <circle className="hero-fade-up" cx="21" cy="21" r="15.9" fill="none" stroke="#334155" strokeWidth="6" strokeDasharray="62 38" pathLength={100} />
                <circle className="hero-fade-up" style={d(400)} cx="21" cy="21" r="15.9" fill="none" stroke="#94a3b8" strokeWidth="6" strokeDasharray="24 76" strokeDashoffset={-62} pathLength={100} />
            </svg>
            <div className="mt-3 w-full space-y-2"><Bar w="80%" /><Bar w="60%" /></div>
        </div>
    </div>
)

const Portal = () => (
    <div className="flex justify-center">
        <div className="hero-fade-up w-56 rounded-[2rem] bg-[#334155] p-2.5 shadow-2xl">
            <div className="overflow-hidden rounded-[1.6rem] bg-white">
                <div className="bg-brand-yellow px-4 pb-10 pt-6 text-center">
                    <span className="mx-auto block h-1 w-12 rounded-full bg-black/20" />
                </div>
                <div className="-mt-8 px-4 pb-5 text-center">
                    <span className="mx-auto block h-16 w-16 rounded-full bg-brand-yellow ring-4 ring-white" />
                    <span className="mt-3 flex justify-center"><Bar w="60%" className="bg-slate-300" /></span>
                    <span className="mt-2 flex justify-center"><Bar w="40%" /></span>
                    <div className="mt-4 space-y-2">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i} className="hero-fade-up flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2" style={d(300 + i * 120)}>
                                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-yellow text-white"><Icon name="check" size={11} strokeWidth={3.5} /></span>
                                <div className="flex-1"><Bar w="70%" /></div>
                                <Bar w="1.8rem" className="bg-brand-yellow" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
)

const SCREENS = [Members, Contributions, Finance, Sms, Reports, Portal]

/** Browser-window frame with the mock screen for feature `index`. */
const FeatureMockup = ({ index }: { index: number }) => {
    const Screen = SCREENS[index] ?? Members
    return (
        <div className="overflow-hidden rounded-2xl bg-slate-50 shadow-2xl ring-1 ring-black/5">
            <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-brand-yellow" />
                <span className="h-3 w-3 rounded-full bg-brand-yellow" />
                <span className="h-3 w-3 rounded-full bg-brand-yellow" />
                <span className="ml-3 flex-1 truncate rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-500">kanisalenu.kanisasoft.co.tz</span>
            </div>
            <div className="p-4 sm:p-5">
                <Screen />
            </div>
        </div>
    )
}

export default FeatureMockup
