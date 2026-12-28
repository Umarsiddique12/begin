import { useEffect, useState } from 'react'
import PageShell from './components/layout/PageShell'
import KairosPage from './components/rebuild/KairosPage'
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
      document.title = `${service.title} | KAIROS LABS`
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    document.title = 'KAIROS LABS | The future, at the right time.'

    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute(
        'content',
        'The future, at the right time. Intelligent software and personalised AI solutions.',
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
    <KairosPage />
  )
}
