// Server-side helper: live KanisaSoft statistics (used by pages and /api/stats).
// Cached for 5 minutes (matches the API's statistics_refresh_seconds).

export type LiveStats = { churches: number; members: number }

import { API_BASE_URL } from './api'

const STATS_API_URL = `${API_BASE_URL}/statistics`

export const STATS_REVALIDATE_SECONDS = 300

type ApiResponse = {
    statistics?: { churches_count?: number; registered_members_count?: number }
}

/** Returns live numbers, or null if the API can't be reached. */
export async function getLiveStats(): Promise<LiveStats | null> {
    try {
        const res = await fetch(STATS_API_URL, {
            headers: { Accept: 'application/json' },
            next: { revalidate: STATS_REVALIDATE_SECONDS },
        })
        if (!res.ok) throw new Error(`Upstream responded ${res.status}`)
        const data: ApiResponse = await res.json()
        const churches = Number(data.statistics?.churches_count)
        const members = Number(data.statistics?.registered_members_count)
        if (!Number.isFinite(churches) || !Number.isFinite(members)) throw new Error('Unexpected response shape')
        return { churches, members }
    } catch (err) {
        console.error('[stats]', err)
        return null
    }
}
