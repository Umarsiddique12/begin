import { ArrowUpRight, Plus } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { services } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-charcoal/15 bg-ivory py-20 sm:py-28 lg:py-36"
    >
      <div className="swiss-grid-light pointer-events-none absolute inset-0 opacity-70" />

      {/* Giant decorative poster typography across top background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-0 right-0 select-none overflow-hidden whitespace-nowrap font-display text-[clamp(5.5rem,17vw,17rem)] font-bold uppercase leading-none tracking-[-0.06em] text-charcoal/[0.045]"
      >
        CAPABILITIES / SERVICES
      </div>

      <Container className="relative">
        {/* Asymmetric header band */}
        <div className="grid gap-10 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <Reveal className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-charcoal">
                [02]
              </span>
              <span className="h-px w-10 bg-orange" aria-hidden="true" />
              <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                Services Index
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.8vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.045em] text-charcoal">
              Four capabilities,{' '}
              <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
                connected
              </span>
              <br />
              around your needs.
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-4">
            <div className="border-l-2 border-orange pl-6">
              <p className="text-sm leading-7 text-charcoal/75 sm:text-[0.9375rem]">
                We bring AI, software, data and cloud together when that is what
                the problem requires. You do not need to fit your business into
                a predefined package.
              </p>
              <p className="mt-4 font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-charcoal/50">
                Select any discipline for full scope ↘
              </p>
            </div>
          </Reveal>
        </div>

        {/* Monumental editorial index rows with varied alignments & sweeping hover wash */}
        <div className="border-t-2 border-charcoal">
          {services.map((service, index) => {
            const isEven = index % 2 === 1
            return (
              <Reveal key={service.number} delay={index * 60}>
                <a
                  href={hashHref(`/service/${service.slug}`)}
                  className="group relative block overflow-hidden border-b border-charcoal/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-inset"
                >
                  {/* Sweeping hover colour curtain */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 ${
                      isEven ? 'bg-orange' : 'bg-charcoal'
                    }`}
                  />

                  <article className="relative z-10 grid gap-8 px-1 py-10 transition-colors duration-300 sm:px-4 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-6 lg:py-14">
                    {/* Oversized Numeral */}
                    <div
                      className={`flex items-start justify-between lg:col-span-2 lg:block ${
                        isEven ? 'lg:order-1' : ''
                      }`}
                    >
                      <span
                        className={`font-display text-6xl font-bold leading-none tracking-[-0.06em] tabular-nums transition-all duration-500 group-hover:translate-x-2 sm:text-7xl lg:text-[5.5rem] ${
                          isEven
                            ? 'text-stroke-charcoal group-hover:text-charcoal'
                            : 'text-orange group-hover:text-orange'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span
                        className={`grid h-11 w-11 place-items-center border transition-colors lg:mt-4 ${
                          isEven
                            ? 'border-charcoal/25 text-charcoal group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-orange'
                            : 'border-charcoal/25 text-charcoal group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal'
                        }`}
                      >
                        <service.icon size={19} aria-hidden="true" />
                      </span>
                    </div>

                    {/* Title & Summary */}
                    <div
                      className={`lg:col-span-5 ${
                        isEven ? 'lg:order-3 lg:pl-4' : 'lg:order-2'
                      }`}
                    >
                      <h3
                        className={`font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-charcoal transition-colors duration-300 sm:text-4xl ${
                          isEven ? 'group-hover:text-charcoal' : 'group-hover:text-ivory'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-4 max-w-md text-sm leading-6 text-charcoal/75 transition-colors duration-300 sm:text-[0.9375rem] ${
                          isEven ? 'group-hover:text-charcoal/90' : 'group-hover:text-ivory/75'
                        }`}
                      >
                        {service.summary}
                      </p>
                    </div>

                    {/* Deliverables Editorial List */}
                    <div
                      className={`lg:col-span-4 ${
                        isEven ? 'lg:order-2' : 'lg:order-3'
                      }`}
                    >
                      <ul className="grid gap-y-2.5 border-l border-charcoal/20 pl-5 transition-colors duration-300 group-hover:border-current/25">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className={`flex items-center gap-2.5 text-sm font-semibold text-charcoal transition-colors duration-300 ${
                              isEven
                                ? 'group-hover:text-charcoal'
                                : 'group-hover:text-ivory/90'
                            }`}
                          >
                            <Plus
                              size={13}
                              aria-hidden="true"
                              className={`shrink-0 transition-colors ${
                                isEven
                                  ? 'text-orange group-hover:text-ivory'
                                  : 'text-orange'
                              }`}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Arrow */}
                    <div className="flex items-center justify-between lg:order-4 lg:col-span-1 lg:justify-end">
                      <span
                        className={`font-display text-[0.6875rem] font-bold uppercase tracking-[0.2em] lg:hidden ${
                          isEven
                            ? 'text-charcoal'
                            : 'text-charcoal group-hover:text-ivory'
                        }`}
                      >
                        Explore service
                      </span>
                      <span
                        className={`grid h-14 w-14 place-items-center border transition-all duration-300 group-hover:rotate-12 ${
                          isEven
                            ? 'border-charcoal text-charcoal group-hover:bg-charcoal group-hover:text-ivory'
                            : 'border-charcoal text-charcoal group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal'
                        }`}
                      >
                        <ArrowUpRight size={22} aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </a>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
