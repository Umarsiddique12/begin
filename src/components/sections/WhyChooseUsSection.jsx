import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { reasons } from '../../data/siteData'

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why work with us"
                title="A focused partner for useful, lasting technology."
                description="The best software is not simply delivered. It is understood, adopted and improved over time."
              />
            </div>
          </Reveal>

          <div className="border-t border-slate-200">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 65}>
                <article className="grid gap-5 border-b border-slate-200 py-7 sm:grid-cols-[3rem_1fr] sm:py-8">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <reason.icon size={20} />
                  </span>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-300">
                        0{index + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-950">
                        {reason.title}
                      </h3>
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                      {reason.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
