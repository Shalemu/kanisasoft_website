import type { Metadata } from 'next'
import HeaderBottom from '@/common/components/layouts/HeaderBottom'
import HeaderTop from '@/common/components/layouts/HeaderTop'
import Footer from '@/common/components/layouts/Footer'
import AboutPage from '@/modules/about'
import { StatsProvider } from '@/common/hooks/useStats'
import { getLiveStats } from '@/common/lib/stats'

export const metadata: Metadata = {
    title: 'Kuhusu Sisi | KanisaSoft — Kanisa Lako, Kidijitali',
    description:
        'KanisaSoft Limited ni kampuni ya teknolojia ya Kitanzania inayosaidia makanisa kusimamia washirika, zaka, sadaka na mawasiliano kwa njia ya kisasa.',
}

// Static export: numbers are baked in at build time, then refreshed live in the browser (see useStats)
export default async function About() {
    const stats = await getLiveStats()

    return (
        <main className="bg-white">
            <StatsProvider initial={stats}>
                <HeaderTop />
                <HeaderBottom />
                <AboutPage />
                <Footer />
            </StatsProvider>
        </main>
    )
}
