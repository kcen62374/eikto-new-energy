import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SolutionsSection } from './components/SolutionsSection'
import { TechnologySection } from './components/TechnologySection'
import { ProductsSection } from './components/ProductsSection'
import { GlobalSection } from './components/GlobalSection'
import { TrustSection } from './components/TrustSection'
import { HeritageSection } from './components/HeritageSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  const [quoteTopic, setQuoteTopic] = useState('')

  const handleRequestQuote = (topic: string) => {
    setQuoteTopic(topic)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#070B0E]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SolutionsSection onRequestQuote={handleRequestQuote} />
        <TechnologySection />
        <ProductsSection onRequestQuote={handleRequestQuote} />
        <GlobalSection />
        <TrustSection />
        <HeritageSection />
        <ContactSection prefilledTopic={quoteTopic} />
      </main>
      <Footer />
    </div>
  )
}
