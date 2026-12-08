import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'
import WhatsAppFAB from '@/src/components/layout/WhatsAppFAB'
import Hero from '@/src/components/sections/Hero'
import Services from '@/src/components/sections/Services'
import Problems from '@/src/components/sections/Problems'
import About from '@/src/components/sections/About'
import HowWeWork from '@/src/components/sections/HowWeWork'
import FAQ from '@/src/components/sections/FAQ'
import CTABand from '@/src/components/sections/CTABand'
import { faqJsonLd } from '@/src/lib/faq-data'
import BlogPreview from '@/src/components/sections/BlogPreview'

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Problems />
        <About />
        <HowWeWork />
        <FAQ />
        <CTABand />
        <BlogPreview />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
