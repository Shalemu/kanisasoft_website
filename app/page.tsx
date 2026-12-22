import HeaderBottom from '@/common/components/layouts/HeaderBottom'
import HeaderTop from '@/common/components/layouts/HeaderTop'
import Footer from '@/common/components/layouts/Footer'
import Homepage from '@/modules/homepage'
import { StatsProvider } from '@/common/hooks/useStats'
import { getLiveStats } from '@/common/lib/stats'
import { getPackages } from '@/common/lib/packages'

// Static export: numbers are baked in at build time, then refreshed live in the browser (see useStats)
export default async function Home() {
  const [stats, packages] = await Promise.all([getLiveStats(), getPackages()])

  return (
    <main className="bg-white">
      <StatsProvider initial={stats}>
        <HeaderTop />
        <HeaderBottom />
        <Homepage packages={packages} />
        <Footer />
      </StatsProvider>
    </main>
  )
}
