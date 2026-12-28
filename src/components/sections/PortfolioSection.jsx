import { ArrowUpRight, Check } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

function ExperienceHubArtwork() {
  return (
    <div className="relative flex min-h-[24rem] flex-col justify-between overflow-hidden bg-orange p-7 text-charcoal sm:min-h-[28rem] sm:p-10">
      {/* Subtle geometric circle motif */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 opacity-20"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="170" fill="none" stroke="#171A18" strokeWidth="2" />
        <circle cx="200" cy="200" r="115" fill="none" stroke="#171A18" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="200" cy="200" r="52" fill="#171A18" />
      </svg>

      <div className="relative z-10 flex items-center justify-between border-b border-charcoal/25 pb-4">
        <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em]">
          Routing Architecture
        </span>
        <span className="font-display text-xs font-bold tabular-nums">
          CASE // 01
        </span>
      </div>

      {/* Swiss typographic routing diagram */}
      <div className="relative z-10 my-8 space-y-4">
        <div className="flex items-center gap-4">
          <span className="w-16 shrink-0 font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] opacity-70">
            Input
          </span>
          <div className="flex-1 bg-ivory px-4 py-3 font-display text-sm font-bold text-charcoal">
            Incoming Customer Request
          </div>
        </div>

        <div className="flex items-center gap-4 pl-6 sm:pl-12">
          <span className="h-6 w-px bg-charcoal" aria-hidden="true" />
          <span className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em]">
            Intent Classification + Knowledge Retrieval
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="w-16 shrink-0 font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] opacity-70">
            Engine
          </span>
          <div className="flex-1 bg-charcoal px-4 py-3 font-display text-sm font-bold text-ivory">
            Contextual AI Assistant
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 sm:pl-20">
          <div className="border border-charcoal/35 bg-orange/50 px-3 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em]">
            Instant Resolve
          </div>
          <div className="bg-ivory px-3 py-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-charcoal">
            Human Handoff →
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-charcoal/25 pt-4 font-display text-[0.625rem] font-bold uppercase tracking-[0.22em]">
        <span>Unified Knowledge Layer</span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-charcoal" />
          Live Concept
        </span>
      </div>
    </div>
  )
}

function OperationsSuiteArtwork() {
  const metrics = [
    { label: 'Fulfillment Sync', value: 68, barColor: 'bg-charcoal' },
    { label: 'Queue Exceptions', value: 42, barColor: 'bg-orange' },
    { label: 'SLA Readiness', value: 84, barColor: 'bg-charcoal' },
  ]

  return (
    <div className="relative flex min-h-[24rem] flex-col justify-between overflow-hidden bg-ivory p-7 text-charcoal sm:min-h-[28rem] sm:p-10">
      <div className="flex items-center justify-between border-b border-charcoal/20 pb-4">
        <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em]">
          Operations Index
        </span>
        <span className="font-display text-xs font-bold tabular-nums text-orange">
          CASE // 02
        </span>
      </div>

      {/* Monumental typographic metric pillars */}
      <div className="my-8 grid grid-cols-3 gap-4 sm:gap-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col justify-end">
            <span className="font-display text-4xl font-bold leading-none tabular-nums tracking-[-0.05em] sm:text-5xl">
              {metric.value}
              <span className="text-xl text-orange">%</span>
            </span>
            <div className="mt-4 flex h-28 items-end border-b border-charcoal/25 sm:h-32">
              <div
                className={`w-full transition-all duration-700 ${metric.barColor}`}
                style={{ height: `${metric.value}%` }}
              />
            </div>
            <span className="mt-3 font-display text-[0.625rem] font-bold uppercase tracking-[0.16em] text-charcoal/65">
              {metric.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-charcoal/20 pt-4 font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-charcoal/60">
        <span>Orders / Tasks / Exceptions</span>
        <span className="text-charcoal">Single Pane</span>
      </div>
    </div>
  )
}

function PredictivePlatformArtwork() {
  const series = [38, 52, 46, 66, 58, 78, 70, 86, 92, 81, 95, 88]

  return (
    <div className="relative overflow-hidden border border-white/15 bg-charcoal p-6 sm:p-10 lg:p-12">
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
        <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory">
          Forecast Horizon / 12-Period Signal Matrix
        </span>
        <span className="inline-flex items-center gap-2 bg-orange px-3 py-1 font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-charcoal">
          CASE // 03
        </span>
      </div>

      {/* Geometric SVG vector signal visualization */}
      <div className="relative z-10 mt-8">
        <div className="grid h-44 grid-cols-12 items-end gap-2 border-b border-white/25 pb-1 sm:h-60 sm:gap-3 lg:h-64">
          {series.map((height, index) => (
            <div
              key={index}
              className="group relative flex h-full flex-col justify-end"
            >
              <div
                className={`w-full transition-all duration-500 ${
                  index >= 8
                    ? 'bg-orange'
                    : index % 2 === 0
                      ? 'bg-ivory'
                      : 'bg-ivory/35'
                }`}
                style={{ height: `${height}%` }}
              />
              <span className="mt-2 hidden text-center font-display text-[0.5625rem] font-bold tabular-nums text-ivory/40 sm:block">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-ivory/55">
          <span>Historical Baseline (01—08)</span>
          <span className="text-orange">Projected Demand Window (09—12) →</span>
        </div>
      </div>
    </div>
  )
}

export default function PortfolioSection() {
  const [first, second, third] = projects

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-charcoal py-20 text-ivory sm:py-28 lg:py-36"
    >
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-60" />

      <Container className="relative">
        {/* Header */}
        <div className="grid gap-10 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-end lg:pb-16">
          <Reveal className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-ivory">
                [06]
              </span>
              <span className="h-px w-10 bg-orange" aria-hidden="true" />
              <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                Selected Concept Work
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.6vw,5rem)] font-bold leading-[0.94] tracking-[-0.045em] text-ivory">
              How complex needs become{' '}
              <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
                clear, useful
              </span>{' '}
              products.
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-4">
            <p className="text-sm leading-7 text-ivory/70">
              These concepts are illustrative. They show the kind of
              experience, automation and engineering we can create.
            </p>
            <a
              href={hashHref('/contact')}
              className="editorial-link mt-5 font-display text-xs font-bold uppercase tracking-[0.2em] text-orange"
            >
              Discuss a similar project
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* PROJECT 01 — Featured Split Poster (Visual Left, Typography Right) */}
        <Reveal className="mt-16 lg:mt-20">
          <article className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
            <div className="lg:col-span-7">
              <ExperienceHubArtwork />
            </div>

            <div className="relative z-10 lg:col-span-5 lg:-ml-12 lg:border lg:border-white/15 lg:bg-charcoal lg:p-12">
              <div className="flex items-center justify-between">
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-orange">
                  {first.category}
                </span>
                <span className="font-display text-4xl font-bold leading-none tabular-nums text-ivory/20">
                  01
                </span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-ivory sm:text-4xl">
                {first.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-ivory/75">
                {first.description}
              </p>
              <ul className="mt-7 space-y-2.5 border-t border-white/15 pt-6">
                {first.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-center gap-3 text-sm font-semibold text-ivory/90"
                  >
                    <Check size={15} className="shrink-0 text-orange" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        {/* PROJECT 02 — Inverted Split Spread (Typography Left, Ivory Plate Right) */}
        <Reveal delay={80} className="mt-20 lg:mt-28">
          <article className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
            <div className="relative z-10 order-2 lg:order-1 lg:col-span-5 lg:-mr-12 lg:border lg:border-white/15 lg:bg-charcoal lg:p-12">
              <div className="flex items-center justify-between">
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-orange">
                  {second.category}
                </span>
                <span className="font-display text-4xl font-bold leading-none tabular-nums text-ivory/20">
                  02
                </span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-ivory sm:text-4xl">
                {second.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-ivory/75">
                {second.description}
              </p>
              <ul className="mt-7 space-y-2.5 border-t border-white/15 pt-6">
                {second.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-center gap-3 text-sm font-semibold text-ivory/90"
                  >
                    <Check size={15} className="shrink-0 text-orange" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <OperationsSuiteArtwork />
            </div>
          </article>
        </Reveal>

        {/* PROJECT 03 — Full-Width Panoramic Monograph Spread */}
        <Reveal delay={100} className="mt-20 lg:mt-28">
          <article>
            <PredictivePlatformArtwork />

            <div className="mt-8 grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl font-bold leading-none tabular-nums text-orange">
                    03
                  </span>
                  <div>
                    <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory/60">
                      {third.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-ivory sm:text-3xl">
                      {third.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="text-base leading-7 text-ivory/75">
                  {third.description}
                </p>
              </div>

              <div className="lg:col-span-3">
                <ul className="space-y-2 border-l border-orange pl-5">
                  {third.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-center gap-2.5 text-sm font-semibold text-ivory"
                    >
                      <Check size={14} className="shrink-0 text-orange" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  )
}
