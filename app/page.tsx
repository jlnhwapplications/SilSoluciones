import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import Hero from '@/src/components/sections/Hero'
import Services from '@/src/components/sections/Services'
import Problems from '@/src/components/sections/Problems'
import About from '@/src/components/sections/About'
import HowWeWork from '@/src/components/sections/HowWeWork'
import Stats from '@/src/components/sections/Stats'
import CTABand from '@/src/components/sections/CTABand'
import BlogPreview from '@/src/components/sections/BlogPreview'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Problems />
        <About />
        <HowWeWork />
        <Stats />
        <CTABand />
        <BlogPreview />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
