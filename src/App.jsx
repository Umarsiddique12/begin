import { useEffect } from 'react'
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

export default function App() {
  useEffect(() => {
    document.title = 'YOUR BRAND | AI & Software Solutions'

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        'content',
        'Intelligent software and personalised AI solutions that simplify business operations and accelerate growth.',
      )
    }
  }, [])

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
