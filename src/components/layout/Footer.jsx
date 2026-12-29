import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import { siteConfig } from '../../config/siteConfig'
import { hashHref } from '../../utils/navigation'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bottle text-bone">
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-50" />

      <Container className="relative pt-20 pb-8 sm:pt-24 lg:pt-28">
        <div className="grid gap-14 border-b border-white/15 pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a
              href={hashHref('/')}
              aria-label={`${siteConfig.brand.name} home`}
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
            >
              <Logo light />
            </a>
            <p className="mt-8 max-w-md text-base leading-7 text-ivory/70">
              Intelligent software and personalised AI solutions that simplify
              business operations and accelerate growth.
            </p>
            <a
              href={hashHref('/contact')}
              className="editorial-link mt-8 font-display text-xs font-bold uppercase tracking-[0.2em] text-orange"
            >
              Discuss a project
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <h2 className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory/45">
              Index / Explore
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-6 flex flex-col divide-y divide-white/10 border-t border-white/10"
            >
              {siteConfig.navigation.map((item, idx) => (
                <a
                  key={item.href}
                  href={hashHref(item.href)}
                  className="group flex items-center justify-between py-3 text-sm text-ivory/75 transition-colors hover:text-orange"
                >
                  <span className="inline-flex items-center gap-3">
                    <span className="font-display text-[0.625rem] tabular-nums text-ivory/35 group-hover:text-orange">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory/45">
              Direct / Contact
            </h2>
            <div className="mt-6 space-y-5 text-sm text-ivory/75">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-start gap-3 transition-colors hover:text-orange"
              >
                <Mail size={16} className="mt-1 shrink-0 text-orange" />
                <span>{siteConfig.contact.email}</span>
              </a>
              {siteConfig.contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="group flex items-start gap-3 transition-colors hover:text-orange"
                >
                  <Phone size={16} className="mt-1 shrink-0 text-orange" />
                  <span>{phone}</span>
                </a>
              ))}
              <p className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-orange" />
                <span>{siteConfig.contact.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Monumental editorial brand sign-off */}
        <div className="relative select-none pt-10 pb-6" aria-hidden="true">
          <p className="font-display text-[clamp(3.2rem,13.5vw,13rem)] font-bold uppercase leading-[0.82] tracking-[-0.05em] text-ivory/[0.06]">
            {siteConfig.brand.name}
            <span className="text-orange">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.6875rem] uppercase tracking-[0.16em] text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>{siteConfig.brand.tagline}</p>
        </div>
      </Container>
    </footer>
  )
}
