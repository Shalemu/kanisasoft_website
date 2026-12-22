'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Reveal from '@/common/components/elements/Reveal'
import SectionHeading from '@/common/components/elements/SectionHeading'
import Icon from '@/common/components/elements/Icon'
import { useLanguage } from '@/common/i18n/LanguageProvider'
import { FALLBACK_PACKAGES, type Package, type PackageFeatures } from '@/common/lib/packages'

const REGISTER_HREF = '/register'
const POPULAR_CODE = 'connect' // highlighted package (marketing choice)

// Order in which features are listed on cards and in the comparison table
const FEATURE_ORDER: (keyof PackageFeatures)[] = [
    'subdomain',
    'member_portal',
    'custom_sender_id',
    'custom_domain',
    'online_contributions',
    'payment_api',
    'whatsapp',
]

const fill = (tpl: string, vars: Record<string, string | number>) =>
    tpl.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`))

const money = (n: number, currency = 'TZS') => `${currency} ${Math.round(n).toLocaleString('en-US')}`

const GRID_COLS: Record<number, string> = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }
const SM_COLS: Record<number, string> = { 1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-4' }

const Yes = () => (
    <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-brand-yellow/20 text-brand" aria-label="✓">
        <Icon name="check" size={15} strokeWidth={3} />
    </span>
)
const No = () => (
    <span className="mx-auto grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-slate-400" aria-label="✗">
        <Icon name="x" size={14} strokeWidth={3} />
    </span>
)

const PricingSection = ({ packages }: { packages?: Package[] }) => {
    const { t, lang } = useLanguage()
    const p = t.home.pricing
    const pkgs = packages && packages.length ? packages : FALLBACK_PACKAGES
    const [members, setMembers] = useState(400)
    const [leaders, setLeaders] = useState(4)

    // ---------- Derive everything from the API data ----------
    const plans = pkgs.map((pkg) => {
        const perLeader = pkg.pricing_model === 'per_leader'
        const unit = perLeader ? p.unitLeader : p.unitMember
        const units = perLeader ? p.unitLeaders : p.unitMembers
        const minLabel = lang === 'sw' ? `${units} ${pkg.minimum_units}` : `${pkg.minimum_units} ${units}`

        const bullets = [
            pkg.minimum_units > 0
                ? fill(p.minimum, { n: pkg.minimum_units, units, total: money(pkg.minimum_units * pkg.unit_price, pkg.currency) })
                : p.noMinimum,
            fill(p.freeSmsLine, { n: pkg.free_sms_per_unit, unit }),
            ...FEATURE_ORDER.filter((k) => pkg.features[k]).map((k) => p.featureLabels[k]),
        ]

        // Calculator: leaders for per-leader plans, members for per-member plans
        const billed = Math.max(perLeader ? leaders : members, pkg.minimum_units)

        return {
            ...pkg,
            short: pkg.name.replace(/^KanisaSoft\s+/i, ''),
            perLeader,
            unit,
            units,
            minLabel,
            popular: pkg.code === POPULAR_CODE,
            desc: p.plansDesc[pkg.code] ?? pkg.description,
            bullets,
            cost: billed * pkg.unit_price,
            sms: billed * pkg.free_sms_per_unit,
        }
    })

    // Calculator notes (e.g. "Leader: minimum is 4 leaders.")
    const minNotes = plans
        .filter((pl) => pl.minimum_units > 0)
        .map((pl) => fill(p.calcNoteLeader, { plan: pl.short, n: pl.minimum_units, units: pl.units }))
    const hasPerMember = plans.some((pl) => !pl.perLeader)

    // "Think of it this way" — computed from the highlighted per-member package
    const thinkPlan = plans.find((pl) => pl.popular && !pl.perLeader) ?? plans.find((pl) => !pl.perLeader)
    const think = thinkPlan
        ? fill(p.think, {
              plan: thinkPlan.short,
              price: money(thinkPlan.unit_price, thinkPlan.currency),
              perDay: money(thinkPlan.unit_price / 30, thinkPlan.currency),
              sms: thinkPlan.free_sms_per_unit,
              value: money(thinkPlan.free_sms_per_unit * thinkPlan.extra_sms_price, thinkPlan.currency),
              pct: Math.round(((thinkPlan.free_sms_per_unit * thinkPlan.extra_sms_price) / thinkPlan.unit_price) * 100),
          })
        : null

    // Comparison table: string = text, true = ✓, false = ✗
    const rows: [string, (string | boolean)[]][] = [
        [p.rows.price, plans.map((pl) => `${money(pl.unit_price, pl.currency)} / ${pl.unit}`)],
        [p.rows.minimum, plans.map((pl) => (pl.minimum_units > 0 ? pl.minLabel : p.none))],
        [p.rows.freeSms, plans.map((pl) => `${pl.free_sms_per_unit} / ${pl.unit}`)],
        [p.rows.extraSms, plans.map((pl) => fill(p.each, { price: money(pl.extra_sms_price, pl.currency) }))],
        ...FEATURE_ORDER.map((k) => [p.rows[k], plans.map((pl) => pl.features[k])] as [string, boolean[]]),
    ]

    const numberInput = (label: string, value: number, set: (n: number) => void) => (
        <label className="block">
            <span className="text-sm font-semibold text-slate-300">{label}</span>
            <input
                type="number"
                inputMode="numeric"
                min={0}
                value={value}
                onChange={(e) => set(Math.max(0, Math.floor(Number(e.target.value) || 0)))}
                className="font-display mt-2 w-full rounded-2xl border-0 bg-white/10 px-5 py-4 text-2xl font-extrabold text-white ring-1 ring-white/15 focus:bg-white/15 focus:ring-2 focus:ring-brand-yellow"
            />
        </label>
    )

    return (
        <section id="pricing" className="bg-slate-50 py-20 lg:py-28">
            <div className="container mx-auto px-6 md:px-16">
                <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

                {/* ---------- Plan cards ---------- */}
                <div className={`mt-16 grid items-stretch gap-6 lg:gap-8 ${GRID_COLS[plans.length] ?? 'lg:grid-cols-3'}`}>
                    {plans.map((plan, i) => {
                        const dark = plan.popular
                        return (
                            <Reveal key={plan.code} delay={i * 120} className="h-full">
                                <div
                                    className={`relative flex h-full flex-col rounded-[2rem] p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2 ${dark
                                        ? 'bg-brand text-white shadow-2xl shadow-slate-900/40 ring-2 ring-brand-yellow lg:-my-4 lg:py-14'
                                        : 'bg-white text-slate-900 ring-1 ring-slate-200 hover:shadow-xl'
                                        }`}
                                >
                                    {plan.popular && (
                                        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-yellow px-5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand shadow-lg">
                                            {p.popular}
                                        </span>
                                    )}
                                    <p className={`text-sm font-bold uppercase tracking-[0.2em] ${dark ? 'text-brand-yellow' : 'text-brand'}`}>KanisaSoft</p>
                                    <h3 className="font-display mt-1 text-3xl font-extrabold">{plan.short}</h3>

                                    <div className="mt-6 flex items-end gap-2">
                                        <span className={`pb-1.5 text-lg font-bold ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{plan.currency}</span>
                                        <span className="font-display text-5xl font-extrabold tracking-tight">{plan.unit_price.toLocaleString('en-US')}</span>
                                    </div>
                                    <p className={`mt-1 text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{plan.perLeader ? p.perLeader : p.perMember}</p>

                                    <p className={`mt-6 text-[15px] leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{plan.desc}</p>

                                    <Link
                                        href={REGISTER_HREF}
                                        className={`font-display mt-8 rounded-full py-4 text-center font-bold transition-all duration-300 hover:-translate-y-0.5 ${dark
                                            ? 'bg-brand-yellow text-brand shadow-[0_10px_40px_-10px_rgba(240,206,50,0.6)]'
                                            : 'bg-brand text-white hover:bg-brand-yellow hover:text-brand'
                                            }`}
                                    >
                                        {p.choose}
                                    </Link>

                                    <div className={`my-8 h-px ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />

                                    <ul className="space-y-4">
                                        {plan.bullets.map((f) => (
                                            <li key={f} className="flex items-start gap-3">
                                                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${dark ? 'bg-brand-yellow text-brand' : 'bg-brand-yellow/20 text-brand'}`}>
                                                    <Icon name="check" size={13} strokeWidth={3} />
                                                </span>
                                                <span className={`text-[15px] leading-relaxed ${dark ? 'text-slate-200' : 'text-slate-700'}`}>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>

                {/* ---------- Calculator ---------- */}
                <Reveal>
                    <div className="relative mt-20 overflow-hidden rounded-[2rem] bg-brand p-8 lg:p-12">
                        <div className="absolute inset-0 hero-grid" />
                        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-yellow/20 blur-[90px]" />

                        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
                            <div>
                                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-yellow text-brand">
                                    <Icon name="calculator" size={26} strokeWidth={2} />
                                </span>
                                <h3 className="font-display mt-6 text-3xl font-extrabold text-white">{p.calcTitle}</h3>
                                <p className="mt-3 text-slate-300">{p.calcSubtitle}</p>
                                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                                    {numberInput(p.calcMembers, members, setMembers)}
                                    {numberInput(p.calcLeaders, leaders, setLeaders)}
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <div className={`grid flex-1 gap-4 ${SM_COLS[plans.length] ?? 'sm:grid-cols-3'}`}>
                                    {plans.map((c) => (
                                        <div
                                            key={c.code}
                                            className={`flex flex-col justify-between rounded-3xl p-6 ${c.popular ? 'bg-brand-yellow text-brand' : 'bg-white/5 text-white ring-1 ring-white/10'}`}
                                        >
                                            <p className="font-display text-lg font-extrabold">{c.short}</p>
                                            <div className="mt-6">
                                                <p className="font-display text-2xl xl:text-3xl font-extrabold tracking-tight break-words">{money(c.cost, c.currency)}</p>
                                                <p className={`text-sm font-medium ${c.popular ? 'text-brand/70' : 'text-slate-400'}`}>{p.perMonth}</p>
                                            </div>
                                            <p className={`mt-5 flex items-center gap-2 border-t pt-4 text-sm font-semibold ${c.popular ? 'border-black/15' : 'border-white/10 text-slate-300'}`}>
                                                <Icon name="message" size={16} />
                                                {c.sms.toLocaleString('en-US')} {p.freeSms}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-5 text-sm text-slate-400">
                                    * {minNotes.join(' ')} {hasPerMember ? p.calcNoteMembers : ''}
                                </p>
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* ---------- "Think of it this way" ---------- */}
                {think && (
                    <Reveal>
                        <div className="mt-8 flex items-start gap-5 rounded-3xl bg-brand-yellow/10 p-7 ring-1 ring-brand-yellow/40">
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-yellow text-brand">
                                <Icon name="wallet" size={22} strokeWidth={2} />
                            </span>
                            <p className="text-base lg:text-lg leading-relaxed text-slate-700">
                                <strong className="font-display text-slate-900">{p.thinkStrong}</strong> {think}
                            </p>
                        </div>
                    </Reveal>
                )}

                {/* ---------- Comparison table ---------- */}
                <Reveal>
                    <h3 className="font-display mt-20 text-center text-2xl lg:text-3xl font-extrabold text-slate-900">{p.compareTitle}</h3>
                    <div className="mt-8 overflow-x-auto rounded-3xl bg-white ring-1 ring-slate-200">
                        <table className="w-full min-w-[640px] text-left">
                            <thead>
                                <tr className="bg-brand text-white">
                                    <th className="px-6 py-5 font-display text-sm font-bold uppercase tracking-wider">{p.feature}</th>
                                    {plans.map((pl) => (
                                        <th key={pl.code} className={`px-6 py-5 text-center font-display text-lg font-extrabold ${pl.popular ? 'bg-brand-yellow text-brand' : ''}`}>
                                            {pl.short}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map(([label, values]) => (
                                    <tr key={label} className="border-t border-slate-100 transition-colors hover:bg-slate-50">
                                        <td className="px-6 py-4 font-semibold text-slate-800">{label}</td>
                                        {values.map((v, i) => (
                                            <td key={i} className={`px-6 py-4 text-center text-sm font-medium text-slate-700 ${plans[i].popular ? 'bg-brand-yellow/10' : ''}`}>
                                                {v === true ? <Yes /> : v === false ? <No /> : v}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

export default PricingSection
