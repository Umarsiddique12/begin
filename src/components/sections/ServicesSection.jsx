import { ArrowUpRight, Check } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { services } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Four capabilities, connected around your needs."
              description="We bring AI, software, data and cloud together when that is what the problem requires."
            />
            <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end">
              You do not need to fit your business into a predefined package.
              We shape the right combination of capabilities around the outcome
              you want to create.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 border-t border-slate-200">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 60}>
              <a
                href={hashHref(`/service/${service.slug}`)}
                className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
              >
                <article className="group grid gap-6 border-b border-slate-200 py-8 transition sm:py-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-600">
                        <service.icon size={20} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-5 max-w-sm text-xl font-semibold tracking-tight text-slate-950 transition group-hover:text-brand-700 sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>

                  <div>
                    <p className="max-w-2xl text-base leading-7 text-slate-600">
                      {service.summary}
                    </p>
                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-brand-600"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition group-hover:text-brand-900">
                      Explore this service
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
