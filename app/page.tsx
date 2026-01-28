import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Services from '@/components/services'
import Portfolio from '@/components/portfolio'
import CTA from '@/components/cta'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <CTA />
      <Footer />
    </main>
  )
}
