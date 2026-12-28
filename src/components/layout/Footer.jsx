import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import { siteConfig } from '../../config/siteConfig'
import { hashHref } from '../../utils/navigation'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <a
              href={hashHref('/')}
              aria-label={`${siteConfig.brand.name} home`}
              className="inline-flex rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <Logo light />
            </a>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              Intelligent software and personalised AI solutions that simplify
              business operations and accelerate growth.
            </p>
            <a
              href={hashHref('/contact')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-brand-300"
            >
              Discuss a project
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={hashHref(item.href)}
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Mail size={17} className="mt-0.5 shrink-0" />
                {siteConfig.contact.email}
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Phone size={17} className="mt-0.5 shrink-0" />
                {siteConfig.contact.phone}
              </a>
              <p className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0" />
                {siteConfig.contact.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>Temporary brand configuration — replace with real company details.</p>
        </div>
      </Container>
    </footer>
  )
}
