import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { processSteps } from '../../data/siteData'

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-charcoal/15 bg-white py-20 sm:py-28 lg:py-36"
    >
      <Container className="relative">
        {/* Editorial header */}
        <div className="grid gap-10 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <Reveal className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-charcoal">
                [05]
              </span>
              <span className="h-px w-10 bg-orange" aria-hidden="true" />
              <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                Development Process
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-bold leading-[0.95] tracking-[-0.04em] text-charcoal">
              A clear path from{' '}
              <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
                first conversation
              </span>{' '}
              to ongoing support.
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="border-t-2 border-charcoal pt-5 lg:ml-auto lg:max-w-md">
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-charcoal">
                Every stage has a purpose. Every decision stays visible.
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                We move in deliberate stages so the solution stays focused,
                risks are surfaced early and your team always understands what
                comes next.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Precision Swiss Ruler Bar */}
        <div
          aria-hidden="true"
          className="mb-12 hidden items-end justify-between border-b-2 border-charcoal pb-2 lg:flex"
        >
          {processSteps.map((step, idx) => (
            <div key={step.number} className="flex flex-1 items-end justify-between pr-4">
              <span className="flex flex-col items-start gap-2">
                <span className="font-display text-[0.625rem] font-bold tabular-nums tracking-[0.2em] text-charcoal/55">
                  PH.{step.number}
                </span>
                <span
                  className={`h-4 w-0.5 ${
                    idx === 0 || idx === 5 ? 'bg-orange' : 'bg-charcoal'
                  }`}
                />
              </span>
              <span className="h-2 w-px bg-charcoal/25" />
              <span className="h-2 w-px bg-charcoal/25" />
              <span className="h-2 w-px bg-charcoal/25" />
            </div>
          ))}
        </div>

        {/* Alternating Elevated Swiss Process Track (Desktop) / Ruled Spine (Mobile) */}
        <div className="relative">
          {/* Desktop connecting spine line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-charcoal/20 lg:block"
          />

          {/* Mobile vertical spine line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[1.35rem] top-0 w-px bg-charcoal/20 lg:hidden"
          />

          <div className="grid gap-6 lg:grid-cols-6 lg:gap-4">
            {processSteps.map((step, index) => {
              const isHigh = index % 2 === 0
              const Icon = step.icon
              return (
                <Reveal
                  key={step.number}
                  delay={index * 70}
                  className={`relative ${isHigh ? 'lg:pb-24' : 'lg:pt-24'}`}
                >
                  {/* Node marker on spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[1.06rem] top-8 z-10 h-2.5 w-2.5 border-2 transition-colors lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                      index === 0 || index === 5
                        ? 'border-orange bg-orange'
                        : 'border-charcoal bg-white'
                    }`}
                  />

                  <article
                    className={`group relative ml-12 flex min-h-[16rem] flex-col justify-between border p-6 transition-all duration-400 hover:-translate-y-1 hover:border-charcoal hover:bg-charcoal hover:text-ivory lg:ml-0 lg:min-h-[19.5rem] ${
                      index === 2
                        ? 'border-charcoal/20 bg-ivory'
                        : index === 5
                          ? 'border-orange bg-orange text-charcoal'
                          : 'border-charcoal/15 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`font-display text-4xl font-bold leading-none tabular-nums tracking-[-0.05em] transition-colors ${
                          index === 5
                            ? 'text-ivory group-hover:text-orange'
                            : 'text-orange'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`grid h-9 w-9 place-items-center border transition-colors ${
                          index === 5
                            ? 'border-charcoal/30 text-charcoal group-hover:border-orange group-hover:text-orange'
                            : 'border-charcoal/15 text-charcoal group-hover:border-orange group-hover:bg-orange group-hover:text-charcoal'
                        }`}
                      >
                        <Icon size={16} aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-10">
                      <h3 className="font-display text-xl font-bold tracking-tight">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-6 transition-colors ${
                          index === 5
                            ? 'text-charcoal/85 group-hover:text-ivory/75'
                            : 'text-muted group-hover:text-ivory/75'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
