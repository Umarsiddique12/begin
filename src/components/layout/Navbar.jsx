import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Container from '../ui/Container'
import { siteConfig } from '../../config/siteConfig'
import { hashHref } from '../../utils/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setScrolled(top > 24)
      setScrollProgress(docHeight > 0 ? Math.min((top / docHeight) * 100, 100) : 0)

      const sectionIds = siteConfig.navigation.map((item) =>
        item.href.replace(/^\/+/, ''),
      )
      let current = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160) {
            current = id
          }
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-charcoal/15 bg-bone/95 backdrop-blur-md'
          : 'border-b border-bone/15 bg-bottle'
      }`}
    >
      {/* Architectural scroll progress hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full bg-orange transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Container>
        <div className="flex h-[4.75rem] items-center justify-between gap-6">
          <a
            href={hashHref('/')}
            aria-label={`${siteConfig.brand.name} home`}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          >
            <Logo light={!scrolled} />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {siteConfig.navigation.map((item, idx) => {
              const id = item.href.replace(/^\/+/, '')
              const isActive = activeSection === id
              return (
                <a
                  key={item.href}
                  href={hashHref(item.href)}
                  className={`group relative inline-flex items-baseline gap-1.5 py-2 font-display text-[0.7rem] font-bold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? scrolled
                        ? 'text-charcoal'
                        : 'text-bone'
                      : scrolled
                        ? 'text-charcoal/60 hover:text-charcoal'
                        : 'text-bone/60 hover:text-bone'
                  }`}
                >
                  <span
                    className={`text-[0.55rem] tabular-nums transition-colors ${
                      isActive
                        ? 'text-vermilion'
                        : scrolled
                          ? 'text-charcoal/35 group-hover:text-vermilion'
                          : 'text-bone/35 group-hover:text-vermilion'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-orange transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={hashHref('/contact')}
              className="group hidden h-11 items-center gap-2.5 bg-vermilion px-5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-dark-text transition-colors duration-300 hover:bg-bone hover:text-bottle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion focus-visible:ring-offset-2 lg:inline-flex"
            >
              <span>Start a project</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <button
              type="button"
              aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className={`grid h-11 w-11 place-items-center border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion lg:hidden ${
                scrolled
                  ? 'border-charcoal/20 bg-transparent text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-bone'
                  : 'border-bone/30 bg-transparent text-bone hover:border-vermilion hover:bg-vermilion hover:text-dark-text'
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Bold full-screen editorial mobile drawer */}
      {isOpen && (
        <div className="fixed inset-x-0 top-[4.75rem] z-50 flex h-[calc(100dvh-4.75rem)] flex-col justify-between overflow-y-auto bg-charcoal px-6 py-10 text-ivory lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {siteConfig.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={hashHref(item.href)}
                onClick={() => setIsOpen(false)}
                className="group flex items-baseline justify-between border-b border-white/15 py-5 transition-colors hover:border-orange"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-xs font-bold tabular-nums text-orange">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl font-bold tracking-tight text-ivory transition-transform duration-300 group-hover:translate-x-2">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-ivory/40 transition-colors group-hover:text-orange"
                />
              </a>
            ))}
          </nav>

          <div className="mt-10 space-y-6">
            <a
              href={hashHref('/contact')}
              onClick={() => setIsOpen(false)}
              className="flex min-h-14 w-full items-center justify-between bg-orange px-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-charcoal"
            >
              <span>Start a project</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <div className="flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.18em] text-ivory/50">
              <span>{siteConfig.contact.email}</span>
              <span>{siteConfig.contact.location}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
