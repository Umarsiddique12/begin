import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { industries } from '../../data/siteData'

export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="Industries"
              title="Technology shaped for the reality of your sector."
              description="We adapt the solution to the operating environment, not the other way around."
            />
            <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end">
              Our approach works across regulated, operational and fast-moving
              environments where clarity, reliability and usability matter.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal key={industry.title} delay={index * 55}>
              <article
                className={`min-h-52 py-7 sm:px-6 sm:py-8 ${
                  index > 0 ? 'border-t border-slate-200 sm:border-t-0' : ''
                } ${index % 2 === 1 ? 'sm:border-l sm:border-slate-200' : ''} ${
                  index >= 2 ? 'sm:border-t sm:border-slate-200' : ''
                } ${index < 3 ? 'lg:border-t-0' : ''} ${
                  index >= 3 ? 'lg:border-t lg:border-slate-200' : ''
                } ${index % 3 !== 0 ? 'lg:border-l lg:border-slate-200' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <industry.icon size={20} />
                  </span>
                  <span className="text-xs font-semibold text-slate-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {industry.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {industry.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
