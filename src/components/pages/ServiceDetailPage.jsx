import { ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { services } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

export default function ServiceDetailPage({ service }) {
  const currentIdx = services.findIndex((s) => s.slug === service.slug)
  const nextService = services[(currentIdx + 1) % services.length]
  const prevService = services[(currentIdx - 1 + services.length) % services.length]
  const Icon = service.icon

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-charcoal/15 bg-ivory py-16 sm:py-24 lg:py-28">
        <div className="swiss-grid-light pointer-events-none absolute inset-0" />

        {/* Giant background service numeral watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-4 select-none font-display text-[14rem] font-bold leading-none tracking-[-0.06em] text-charcoal/[0.045] sm:text-[22rem] lg:text-[28rem]"
        >
          {service.number}
        </span>

        <Container className="relative">
          <a
            href={hashHref('/services')}
            className="editorial-link font-display text-xs font-bold uppercase tracking-[0.2em] text-charcoal hover:text-orange"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to all services
          </a>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
            <Reveal variant="mask" className="lg:col-span-8">
              <div className="mb-6 flex items-center gap-4">
                <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-charcoal">
                  [{service.number}]
                </span>
                <span className="h-px w-10 bg-orange" aria-hidden="true" />
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                  {service.title}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.4rem,5.4vw,4.85rem)] font-bold leading-[0.95] tracking-[-0.04em] text-charcoal">
                {service.detailTitle}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-charcoal/75 sm:text-xl">
                {service.detailDescription}
              </p>
            </Reveal>

            {/* Sharp Charcoal Deliverable Specification Plate */}
            <Reveal delay={120} className="lg:col-span-4">
              <div className="relative bg-charcoal p-7 text-ivory sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-2 w-20 bg-orange"
                />
                <div className="flex items-center justify-between border-b border-white/15 pb-5">
                  <span className="grid h-12 w-12 place-items-center bg-orange text-charcoal">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-ivory/50">
                    Scope Plate
                  </span>
                </div>
                <p className="mt-6 font-display text-lg font-bold tracking-tight">
                  {service.title}
                </p>
                <ul className="mt-5 divide-y divide-white/10 border-t border-white/10">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 py-3 text-sm text-ivory/85"
                    >
                      <Plus size={14} className="shrink-0 text-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* What Happens — White Editorial Ruled Index */}
      <section className="border-b border-charcoal/15 bg-white py-20 sm:py-28 lg:py-32">
        <Container>
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="mb-5 flex items-center gap-4">
                  <span className="h-px w-10 bg-orange" aria-hidden="true" />
                  <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                    What Happens
                  </span>
                </div>
                <h2 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-charcoal sm:text-5xl">
                  A practical path from current workflow to a{' '}
                  <span className="font-serif-editorial font-medium italic text-orange">
                    working solution.
                  </span>
                </h2>
              </div>
              <p className="text-base leading-7 text-charcoal/75 lg:col-span-5">
                We start with the real business requirement, test assumptions
                early and keep the solution connected to the tools and people
                involved.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 border-t-2 border-charcoal">
            {service.whatHappens.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <article className="group grid gap-5 border-b border-charcoal/20 py-9 transition-colors hover:bg-ivory/60 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:px-4 sm:py-11">
                  <span className="font-display text-4xl font-bold tabular-nums tracking-[-0.05em] text-orange sm:col-span-2 sm:text-5xl">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:col-span-4">
                    {step.title}
                  </h3>
                  <p className="text-base leading-7 text-charcoal/75 sm:col-span-6">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Business Impact — Full-Bleed Vibrant Orange Showstopper */}
      <section className="relative overflow-hidden bg-orange py-20 text-charcoal sm:py-28 lg:py-32">
        <div className="swiss-grid-orange pointer-events-none absolute inset-0" />
        <Container className="relative">
          <Reveal>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-charcoal" aria-hidden="true" />
              <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-charcoal">
                Business Impact
              </span>
            </div>
            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[0.96] tracking-[-0.04em] text-charcoal sm:text-5xl lg:text-6xl">
              What this can{' '}
              <span className="font-serif-editorial font-medium italic text-ivory">
                change
              </span>{' '}
              for your organisation.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3 md:items-start">
            {service.impact.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 80}
                className={index === 1 ? 'md:mt-10' : index === 2 ? 'md:mt-20' : ''}
              >
                <article
                  className={`flex min-h-[16rem] flex-col justify-between p-8 ${
                    index === 1
                      ? 'bg-charcoal text-ivory'
                      : 'bg-ivory text-charcoal'
                  }`}
                >
                  <span className="font-display text-5xl font-bold leading-none tabular-nums text-orange">
                    0{index + 1}
                  </span>
                  <div className="mt-10">
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-6 ${
                        index === 1 ? 'text-ivory/75' : 'text-charcoal/75'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Bottom CTA + Adjacent Service Navigation */}
      <section className="bg-charcoal py-20 text-ivory sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-10 border-b border-white/15 pb-16 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-4 font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
                  Built for your business
                </p>
                <h2 className="font-display text-3xl font-bold leading-[1.02] tracking-[-0.035em] text-ivory sm:text-5xl">
                  Want to explore what this service could look like for you?
                </h2>
                <p className="mt-5 text-base leading-7 text-ivory/75 sm:text-lg">
                  Tell us about the workflow, challenge or opportunity you want
                  to improve. We will help define a practical starting point.
                </p>
              </div>
              <Button href={hashHref('/contact')} variant="orange">
                Discuss this service
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          {/* Previous / Next Service Switcher */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <a
              href={hashHref(`/service/${prevService.slug}`)}
              className="group flex items-center justify-between border border-white/15 p-6 transition-colors hover:border-orange"
            >
              <div>
                <span className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-ivory/50">
                  ← Previous Service
                </span>
                <p className="mt-2 font-display text-xl font-bold text-ivory group-hover:text-orange">
                  {prevService.number} — {prevService.title}
                </p>
              </div>
            </a>
            <a
              href={hashHref(`/service/${nextService.slug}`)}
              className="group flex items-center justify-between border border-white/15 p-6 text-right transition-colors hover:border-orange sm:justify-end"
            >
              <div>
                <span className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-ivory/50">
                  Next Service →
                </span>
                <p className="mt-2 font-display text-xl font-bold text-ivory group-hover:text-orange">
                  {nextService.number} — {nextService.title}
                </p>
              </div>
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}
