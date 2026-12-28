import { ArrowRight, CheckCircle2, Layers3 } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { customCapabilities } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

function SolutionVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] sm:p-7">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-semibold">Personalised solution</p>
          <p className="mt-1 text-[0.625rem] text-slate-400">
            Built around your workflow
          </p>
        </div>
        <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[0.625rem] font-semibold">
          Tailored
        </span>
      </div>

      <div className="mt-6 space-y-3">
        {customCapabilities.map((capability, index) => (
          <div
            key={capability.title}
            className="relative flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
              <capability.icon size={17} />
            </span>
            <div>
              <p className="text-xs font-semibold">{capability.title}</p>
              <p className="mt-1 text-[0.625rem] leading-4 text-slate-400">
                {capability.description}
              </p>
            </div>
            {index < customCapabilities.length - 1 && (
              <span className="absolute -bottom-3 left-8 h-3 w-px bg-brand-500" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-xl border border-brand-400/30 bg-brand-600/10 p-4">
        <CheckCircle2 size={18} className="shrink-0 text-brand-300" />
        <p className="text-xs leading-5 text-brand-100">
          Designed for your users, systems and day-to-day operational reality.
        </p>
      </div>
    </div>
  )
}

export default function CustomSolutionsSection() {
  return (
    <section id="solutions" className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Custom solutions"
                title="Personalised AI and software, built around the way you work."
                description="We study your workflows, existing systems and users, then design a solution that fits the actual business requirement—not a generic template."
              />

              <div className="mt-8 flex items-start gap-4 border-l-2 border-brand-600 pl-5">
                <Layers3 size={22} className="mt-0.5 shrink-0 text-brand-600" />
                <p className="text-sm leading-6 text-slate-600">
                  One connected solution can combine AI assistants, custom
                  applications, workflow automation, data and secure cloud
                  infrastructure.
                </p>
              </div>

              <div className="mt-8">
                <Button href={hashHref('/contact')}>
                  Discuss a custom solution
                  <ArrowRight size={17} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SolutionVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
