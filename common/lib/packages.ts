// Server-side helper: KanisaSoft packages & pricing from the backend.
// Cached for 5 minutes. Falls back to the last known packages if the API is down.

import { API_BASE_URL } from './api'

export type PackageFeatures = {
    member_portal: boolean
    custom_sender_id: boolean
    subdomain: boolean
    custom_domain: boolean
    payment_api: boolean
    online_contributions: boolean
    whatsapp: boolean
}

export type Package = {
    code: string
    name: string // e.g. "KanisaSoft Connect"
    description: string // Swahili, from the backend
    currency: string
    billing_cycle: string
    pricing_model: 'per_leader' | 'per_member' | string
    unit_price: number
    minimum_units: number
    free_sms_per_unit: number
    extra_sms_price: number
    features: PackageFeatures
}

const PACKAGES_API_URL = `${API_BASE_URL}/packages`

export const FALLBACK_PACKAGES: Package[] = [
    {
        code: 'leader', name: 'KanisaSoft Leader', description: '', currency: 'TZS', billing_cycle: 'monthly',
        pricing_model: 'per_leader', unit_price: 10000, minimum_units: 4, free_sms_per_unit: 5, extra_sms_price: 15,
        features: { member_portal: false, custom_sender_id: false, subdomain: true, custom_domain: false, payment_api: false, online_contributions: false, whatsapp: false },
    },
    {
        code: 'connect', name: 'KanisaSoft Connect', description: '', currency: 'TZS', billing_cycle: 'monthly',
        pricing_model: 'per_member', unit_price: 300, minimum_units: 0, free_sms_per_unit: 5, extra_sms_price: 15,
        features: { member_portal: true, custom_sender_id: true, subdomain: true, custom_domain: false, payment_api: false, online_contributions: false, whatsapp: false },
    },
    {
        code: 'enterprise', name: 'KanisaSoft Enterprise', description: '', currency: 'TZS', billing_cycle: 'monthly',
        pricing_model: 'per_member', unit_price: 500, minimum_units: 0, free_sms_per_unit: 10, extra_sms_price: 15,
        features: { member_portal: true, custom_sender_id: true, subdomain: true, custom_domain: true, payment_api: true, online_contributions: true, whatsapp: true },
    },
]

const num = (v: unknown, d = 0) => {
    const n = Number(v)
    return Number.isFinite(n) ? n : d
}

/** Returns the live packages, or the fallback list if the API can't be reached. */
export async function getPackages(): Promise<Package[]> {
    try {
        const res = await fetch(PACKAGES_API_URL, {
            headers: { Accept: 'application/json' },
            next: { revalidate: 300 },
        })
        if (!res.ok) throw new Error(`Upstream responded ${res.status}`)
        const data = await res.json()
        const list: unknown[] = Array.isArray(data?.packages) ? data.packages : []
        if (!list.length) throw new Error('No packages in response')

        return list.map((raw) => {
            const p = raw as Record<string, any>
            const f = (p.features ?? {}) as Record<string, unknown>
            return {
                code: String(p.code),
                name: String(p.name ?? p.code),
                description: String(p.description ?? ''),
                currency: String(p.currency ?? 'TZS'),
                billing_cycle: String(p.billing_cycle ?? 'monthly'),
                pricing_model: String(p.pricing_model ?? 'per_member'),
                unit_price: num(p.unit_price),
                minimum_units: num(p.minimum_units),
                free_sms_per_unit: num(p.free_sms_per_unit),
                extra_sms_price: num(p.extra_sms_price),
                features: {
                    member_portal: !!f.member_portal,
                    custom_sender_id: !!f.custom_sender_id,
                    subdomain: !!f.subdomain,
                    custom_domain: !!f.custom_domain,
                    payment_api: !!f.payment_api,
                    online_contributions: !!f.online_contributions,
                    whatsapp: !!f.whatsapp,
                },
            }
        })
    } catch (err) {
        console.error('[packages]', err)
        return FALLBACK_PACKAGES
    }
}
