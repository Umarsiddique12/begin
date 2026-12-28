import { ArrowRight } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { hashHref } from '../../utils/navigation'

const approach = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We listen to your goals, users and operational constraints before choosing technology.',
  },
  {
    number: '02',
    title: 'Shape',
    description:
      'We turn the problem into a clear solution with a practical path to value.',
  },
  {
    number: '03',
    title: 'Engineer',
    description:
      'We build maintainable software with close attention to usability and reliability.',
  },
]

export default function IntroductionSection() {
  return (
    <section id="about" className="border-y border-slate-100 bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-600">
              Our approach
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="max-w-4xl text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]">
              We start with the problem, not the technology.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              Technology works best when it reflects how a business actually
              operates. We combine strategy, design and engineering to create
              software that feels focused, useful and built for the long term.
            </p>
            <a
              href={hashHref('/contact')}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-900"
            >
              Talk through your challenge
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid border-y border-slate-200 sm:grid-cols-3">
          {approach.map((item, index) => (
            <Reveal key={item.number} delay={index * 70}>
              <article
                className={`py-7 sm:px-6 sm:py-8 ${
                  index > 0 ? 'border-t border-slate-200 sm:border-l sm:border-t-0' : ''
                }`}
              >
                <span className="text-xs font-semibold text-brand-600">
                  {item.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">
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
  )
}
