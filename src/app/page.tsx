import { HeroSection } from '@/components/layout/HeroSection'
import { FeaturedShows } from '@/components/layout/FeaturedShows'
import { LatestArticles } from '@/components/layout/LatestArticles'
import { SponsorsSection } from '@/components/layout/SponsorsSection'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-muoroto-green/10 via-white to-muoroto-teal/10 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navigation />

      <main className="pt-16">
        <HeroSection />
        <FeaturedShows />
        <LatestArticles />
        <SponsorsSection />
      </main>

      <Footer />
    </div>
  )
}