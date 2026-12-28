import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { hashHref } from '../../utils/navigation'

export default function ServiceDetailPage({ service }) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-100 bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="subtle-grid absolute inset-0 opacity-40" />
        <Container className="relative">
          <a
            href={hashHref('/services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-brand-700"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to all services
          </a>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-end">
            <Reveal>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-brand-600">
                Service {service.number}
              </p>
              <h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                {service.detailTitle}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                {service.detailDescription}
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white">
                  <service.icon size={22} />
                </span>
                <p className="mt-5 text-sm font-semibold text-slate-950">
                  {service.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-brand-600"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-600">
                What happens
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                A practical path from current workflow to a working solution.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                We start with the real business requirement, test assumptions
                early and keep the solution connected to the tools and people
                involved.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 border-y border-slate-200">
            {service.whatHappens.map((step, index) => (
              <Reveal key={step.title} delay={index * 55}>
                <article className="grid gap-4 border-b border-slate-200 py-7 last:border-b-0 sm:grid-cols-[3.5rem_0.7fr_1.3fr] sm:items-start sm:py-8">
                  <span className="text-xs font-semibold text-brand-600">
                    0{index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24 lg:py-28">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-600">
                Business impact
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                What this can change for your organisation.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {service.impact.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="h-full border-l-2 border-brand-600 bg-white p-6">
                  <span className="text-xs font-semibold text-slate-300">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-950 py-20 text-white sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-300">
                  Built for your business
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Want to explore what this service could look like for you?
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-400">
                  Tell us about the workflow, challenge or opportunity you want
                  to improve. We will help define a practical starting point.
                </p>
              </div>
              <Button href={hashHref('/contact')}>
                Discuss this service
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
