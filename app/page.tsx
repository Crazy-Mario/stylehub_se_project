import Header from '@/components/header'
import Hero from '@/components/hero'
import QuickAccessButtons from '@/components/quick-access-buttons'
import FeaturedProducts from '@/components/featured-products'
import TrendingSection from '@/components/trending-section'
import Footer from '@/components/footer'

export const metadata = {
  title: 'StyleHub - Modern Clothing Shopping',
  description: 'Discover trendy clothing and accessories for every style',
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <QuickAccessButtons />
        <FeaturedProducts />
        <TrendingSection />
      </main>
      <Footer />
    </div>
  )
}
