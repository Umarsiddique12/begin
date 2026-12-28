import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { customCapabilities } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

export default function CustomSolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-charcoal pt-20 text-ivory sm:pt-28 lg:pt-36"
    >
      <div className="swiss-grid-dark pointer-events-none absolute inset-0" />

      {/* Background outlined display word */}
      <span
        aria-hidden="true"
        className="text-stroke-ivory pointer-events-none absolute -right-12 bottom-28 select-none font-display text-[clamp(5rem,16vw,15rem)] font-bold uppercase leading-none tracking-[-0.06em] opacity-15"
      >
        TAILORED
      </span>

      <Container className="relative pb-20 sm:pb-24 lg:pb-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <div className="mb-6 flex items-center gap-4">
                <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-ivory">
                  [03]
                </span>
                <span className="h-px w-10 bg-orange" aria-hidden="true" />
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                  Custom Solutions
                </span>
              </div>

              <h2 className="font-display text-[clamp(2.35rem,4.9vw,4.4rem)] font-bold leading-[0.96] tracking-[-0.04em] text-ivory">
                Personalised AI &amp; software,{' '}
                <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
                  built around
                </span>{' '}
                the way you work.
              </h2>

              <p className="mt-7 max-w-lg text-base leading-7 text-ivory/75 sm:text-[1.0625rem]">
                We study your workflows, existing systems and users, then design
                a solution that fits the actual business requirement—not a
                generic template.
              </p>

              <div className="mt-9 border-l-2 border-orange pl-5">
                <p className="text-sm leading-6 text-ivory/70">
                  One connected solution can combine AI assistants, custom
                  applications, workflow automation, data and secure cloud
                  infrastructure.
                </p>
              </div>

              <div className="mt-10">
                <Button href={hashHref('/contact')} variant="ivory">
                  Discuss a custom solution
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Architectural Blueprint Composition */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="relative border border-white/15 bg-charcoal p-5 sm:p-8">
                {/* Schematic top bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 bg-orange" aria-hidden="true" />
                    <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory">
                      Architecture Stack / Interactive
                    </span>
                  </div>
                  <span className="font-display text-[0.625rem] font-bold uppercase tabular-nums tracking-[0.22em] text-ivory/50">
                    LAYER 0{activeIndex + 1} / 0{customCapabilities.length}
                  </span>
                </div>

                {/* Overlapping Interactive Layers */}
                <div className="relative mt-8 space-y-4">
                  {/* Continuous architectural vertical axis */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-6 left-[1.65rem] top-6 w-px bg-white/15 sm:left-[2.15rem]"
                  />

                  {customCapabilities.map((capability, index) => {
                    const isActive = activeIndex === index
                    const Icon = capability.icon
                    return (
                      <button
                        key={capability.title}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`group relative flex w-full items-start gap-5 border p-5 text-left transition-all duration-400 sm:gap-7 sm:p-7 ${
                          isActive
                            ? 'translate-x-0 border-orange bg-ivory text-charcoal sm:translate-x-3'
                            : 'border-white/15 bg-charcoal text-ivory hover:border-white/40'
                        }`}
                      >
                        {/* Index & Icon node */}
                        <div className="relative z-10 flex shrink-0 flex-col items-center gap-2">
                          <span
                            className={`grid h-11 w-11 place-items-center transition-colors duration-300 sm:h-12 sm:w-12 ${
                              isActive
                                ? 'bg-orange text-charcoal'
                                : 'border border-white/25 bg-charcoal text-orange group-hover:border-orange'
                            }`}
                          >
                            <Icon size={20} aria-hidden="true" />
                          </span>
                          <span
                            className={`font-display text-[0.625rem] font-bold tabular-nums tracking-[0.18em] ${
                              isActive ? 'text-charcoal/60' : 'text-ivory/40'
                            }`}
                          >
                            0{index + 1}
                          </span>
                        </div>

                        {/* Layer Copy */}
                        <div className="flex-1 pt-0.5">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-display text-xl font-bold leading-tight tracking-tight sm:text-2xl">
                              {capability.title}
                            </h3>
                            <span
                              className={`mt-1 hidden shrink-0 font-display text-[0.6rem] font-bold uppercase tracking-[0.2em] sm:inline-block ${
                                isActive ? 'text-orange' : 'text-ivory/35'
                              }`}
                            >
                              {isActive ? 'Active ●' : 'Inspect'}
                            </span>
                          </div>
                          <p
                            className={`mt-3 text-sm leading-6 sm:text-[0.9375rem] ${
                              isActive ? 'text-charcoal/80' : 'text-ivory/65'
                            }`}
                          >
                            {capability.description}
                          </p>
                        </div>

                        {/* Active edge indicator */}
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-0 left-0 top-0 w-1 transition-colors ${
                            isActive ? 'bg-orange' : 'bg-transparent'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>

                {/* Precision coordinate footer SVG diagram */}
                <div className="mt-8 flex items-center justify-between gap-6 border-t border-white/15 pt-6">
                  <svg
                    viewBox="0 0 220 28"
                    className="h-6 w-48 shrink-0"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="14"
                      x2="220"
                      y2="14"
                      stroke="#F3EEE9"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                    />
                    {[0, 1, 2, 3].map((dot) => (
                      <g key={dot}>
                        <circle
                          cx={22 + dot * 58}
                          cy="14"
                          r={activeIndex === dot ? '6' : '4'}
                          fill={activeIndex === dot ? '#F4770B' : '#171717'}
                          stroke={activeIndex === dot ? '#F4770B' : '#F3EEE9'}
                          strokeWidth="1.5"
                        />
                        {activeIndex === dot && (
                          <circle
                            cx={22 + dot * 58}
                            cy="14"
                            r="11"
                            fill="none"
                            stroke="#F4770B"
                            strokeOpacity="0.5"
                            strokeWidth="1"
                          />
                        )}
                      </g>
                    ))}
                  </svg>
                  <span className="font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-ivory/45">
                    Unified Architecture
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      {/* Full-width Vibrant Orange foundation strip */}
      <div className="relative bg-orange text-charcoal">
        <Container className="py-7 sm:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <CheckCircle2 size={22} className="shrink-0 text-charcoal" />
              <p className="font-display text-base font-bold tracking-tight sm:text-xl">
                Designed for your users, systems and day-to-day operational
                reality.
              </p>
            </div>
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-charcoal/70">
              End-to-End Delivery
            </span>
          </div>
        </Container>
      </div>
    </section>
  )
}
