'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { API_BASE_URL } from '@/common/lib/api'

export type Stats = { churches: number; members: number; loaded: boolean }

// Used only if the live API can't be reached at all
export const FALLBACK_STATS: Stats = { churches: 20, members: 1482, loaded: true }

/* ------------------------------------------------------------------
 * The site is a static export: pages fetch the numbers at BUILD time and
 * pass them in through <StatsProvider initial={...}>, so real numbers are
 * in the HTML from the first paint. The browser then fetches the live
 * numbers so they stay current without rebuilding.
 * ------------------------------------------------------------------ */
const StatsContext = createContext<Stats | null>(null)

export const StatsProvider = ({
    initial,
    children,
}: {
    initial: { churches: number; members: number } | null
    children: React.ReactNode
}) => {
    const [stats, setStats] = useState<Stats | null>(initial ? { ...initial, loaded: true } : null)

    // Refresh from the live API in the browser (keep build-time numbers if it fails)
    useEffect(() => {
        let alive = true
        loadStats().then((s) => {
            if (!alive) return
            setStats((prev) => (s === FALLBACK_STATS && prev ? prev : s))
        })
        return () => {
            alive = false
        }
    }, [])

    return React.createElement(StatsContext.Provider, { value: stats ?? { ...FALLBACK_STATS, loaded: false } }, children)
}

let cache: Promise<Stats> | null = null

// Called straight from the browser (static hosting has no API routes).
// The backend allows CORS from kanisasoft.co.tz and www.kanisasoft.co.tz.
const STATS_API_URL = `${API_BASE_URL}/statistics`

/** Browser fetch of the live numbers from the KanisaSoft backend. */
const loadStats = (): Promise<Stats> => {
    if (!cache) {
        cache = fetch(STATS_API_URL, { headers: { Accept: 'application/json' } })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((d) => {
                const churches = Number(d?.statistics?.churches_count)
                const members = Number(d?.statistics?.registered_members_count)
                if (!Number.isFinite(churches) || !Number.isFinite(members)) throw new Error('bad shape')
                return { churches, members, loaded: true }
            })
            .catch(() => {
                cache = null // allow a retry later
                return FALLBACK_STATS
            })
    }
    return cache
}

/**
 * Returns { churches, members, loaded }.
 * Inside a <StatsProvider> it uses the server-provided numbers;
 * otherwise it fetches them in the browser.
 */
export const useStats = (): Stats => {
    const fromProvider = useContext(StatsContext)
    const [stats, setStats] = useState<Stats>({ ...FALLBACK_STATS, loaded: false })

    useEffect(() => {
        if (fromProvider) return
        let alive = true
        loadStats().then((s) => alive && setStats(s))
        return () => {
            alive = false
        }
    }, [fromProvider])

    return fromProvider ?? stats
}
