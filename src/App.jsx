import { useEffect, useState } from 'react'
import PageShell from './components/layout/PageShell'
import HeroSection from './components/sections/HeroSection'
import IntroductionSection from './components/sections/IntroductionSection'
import ServicesSection from './components/sections/ServicesSection'
import CustomSolutionsSection from './components/sections/CustomSolutionsSection'
import IndustriesSection from './components/sections/IndustriesSection'
import ProcessSection from './components/sections/ProcessSection'
import PortfolioSection from './components/sections/PortfolioSection'
import WhyChooseUsSection from './components/sections/WhyChooseUsSection'
import ContactSection from './components/sections/ContactSection'
import ServiceDetailPage from './components/pages/ServiceDetailPage'
import { services } from './data/siteData'
import { getServiceSlug } from './utils/navigation'

export default function App() {
  const [hash, setHash] = useState(window.location.hash || '#home')
  const serviceSlug = getServiceSlug(hash)
  const service = services.find((item) => item.slug === serviceSlug)

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash || '#home')
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (service) {
      document.title = `${service.title} | YOUR BRAND`
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    document.title = 'YOUR BRAND | AI & Software Solutions'

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        'content',
        'Intelligent software and personalised AI solutions that simplify business operations and accelerate growth.',
      )
    }

    const sectionId = hash.replace(/^#/, '') || 'home'
    const section = document.getElementById(sectionId)

    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [hash, service])

  if (service) {
    return (
      <PageShell>
        <ServiceDetailPage service={service} />
      </PageShell>
    )
  }

  return (
    <PageShell>
      <HeroSection />
      <IntroductionSection />
      <ServicesSection />
      <CustomSolutionsSection />
      <IndustriesSection />
      <ProcessSection />
      <PortfolioSection />
      <WhyChooseUsSection />
      <ContactSection />
    </PageShell>
  )
}
