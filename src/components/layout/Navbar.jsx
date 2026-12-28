import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Container from '../ui/Container'
import { siteConfig } from '../../config/siteConfig'
import { hashHref } from '../../utils/navigation'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <a
            href={hashHref('/')}
            aria-label={`${siteConfig.brand.name} home`}
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <Logo />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={hashHref(item.href)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={hashHref('/contact')}
            className="hidden min-h-11 items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 lg:inline-flex"
          >
            Start a project
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-slate-800 transition hover:border-brand-200 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 lg:hidden"
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </Container>

      {isOpen && (
        <div className="fixed inset-x-0 top-20 h-[calc(100vh-5rem)] border-t border-slate-200 bg-white px-5 py-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={hashHref(item.href)}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href={hashHref('/contact')}
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Start a project
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
