import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { expertise, qualityPoints, reasons } from '../../data/siteData'

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden border-b border-charcoal/15 bg-ivory py-20 sm:py-28 lg:py-36"
    >
      <div className="swiss-grid-light pointer-events-none absolute inset-0 opacity-65" />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <div className="mb-6 flex items-center gap-4">
                <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-charcoal">
                  [07]
                </span>
                <span className="h-px w-10 bg-orange" aria-hidden="true" />
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                  Why Work With Us
                </span>
              </div>

              <h2 className="font-display text-[clamp(2.35rem,4.9vw,4.35rem)] font-bold leading-[0.96] tracking-[-0.04em] text-charcoal">
                A focused partner for{' '}
                <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
                  useful, lasting
                </span>{' '}
                technology.
              </h2>

              <p className="mt-6 max-w-md text-base leading-7 text-charcoal/75">
                The best software is not simply delivered. It is understood,
                adopted and improved over time.
              </p>

              {/* Editorial Quality Stamps */}
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {qualityPoints.map((point) => {
                  const Icon = point.icon
                  return (
                    <div
                      key={point.title}
                      className="flex items-start gap-4 border border-charcoal/20 bg-white p-5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center bg-charcoal text-orange">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-charcoal">
                          {point.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>

          {/* Right Oversized Editorial Ledger */}
          <div className="border-t-2 border-charcoal lg:col-span-7">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <Reveal key={reason.title} delay={index * 70}>
                  <article className="group grid gap-5 border-b border-charcoal/20 py-9 transition-colors duration-300 hover:bg-white/70 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:px-5 sm:py-11">
                    <span className="font-display text-5xl font-bold leading-none tabular-nums tracking-[-0.05em] text-stroke-charcoal transition-all duration-300 group-hover:text-orange group-hover:[-webkit-text-stroke:0px]">
                      0{index + 1}
                    </span>

                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                        {reason.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-base leading-7 text-charcoal/75">
                        {reason.description}
                      </p>
                    </div>

                    <span className="grid h-11 w-11 place-items-center border border-charcoal/20 text-charcoal transition-colors duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Core Expertise Architectural Index Bar */}
        <Reveal delay={120} className="mt-20 lg:mt-24">
          <div className="border-y-2 border-charcoal py-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-charcoal">
                Core Disciplines Index
              </span>
              <span className="font-display text-[0.6875rem] font-bold uppercase tabular-nums tracking-[0.2em] text-orange">
                01 — 06
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
              {expertise.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="group flex items-center gap-2.5 text-sm font-bold text-charcoal"
                  >
                    <Icon
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-orange transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="font-display text-xs uppercase tracking-[0.12em]">
                      {item.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
