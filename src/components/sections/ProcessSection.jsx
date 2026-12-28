import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { processSteps } from '../../data/siteData'

export default function ProcessSection() {
  return (
    <section id="process" className="bg-slate-950 py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="Development process"
              title="A clear path from first conversation to ongoing support."
              description="Every stage has a purpose. Every decision stays visible."
              inverted
            />
            <p className="max-w-xl text-sm leading-7 text-slate-400 lg:justify-self-end">
              We move in deliberate stages so the solution stays focused,
              risks are surfaced early and your team always understands what
              comes next.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid border-y border-slate-800 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 55}>
              <article
                className={`min-h-56 py-7 sm:px-6 sm:py-8 ${
                  index > 0 ? 'border-t border-slate-800 sm:border-t-0' : ''
                } ${index % 2 === 1 ? 'sm:border-l sm:border-slate-800' : ''} ${
                  index >= 2 ? 'sm:border-t sm:border-slate-800' : ''
                } ${index % 3 !== 0 ? 'lg:border-l lg:border-slate-800' : ''} ${
                  index < 3 ? 'lg:border-t-0' : ''
                } ${index >= 3 ? 'lg:border-t lg:border-slate-800' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white">
                    <step.icon size={18} />
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
