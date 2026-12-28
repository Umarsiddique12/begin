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
    theme: 'bg-ivory text-charcoal border border-charcoal/15',
    numberClass: 'text-orange',
    offset: 'lg:mt-0',
    tag: 'Listen & Audit',
  },
  {
    number: '02',
    title: 'Shape',
    description:
      'We turn the problem into a clear solution with a practical path to value.',
    theme: 'bg-charcoal text-ivory',
    numberClass: 'text-orange',
    offset: 'lg:mt-16',
    tag: 'Define & Architect',
  },
  {
    number: '03',
    title: 'Engineer',
    description:
      'We build maintainable software with close attention to usability and reliability.',
    theme: 'bg-orange text-charcoal',
    numberClass: 'text-ivory',
    offset: 'lg:mt-32',
    tag: 'Build & Evolve',
  },
]

export default function IntroductionSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-charcoal/15 bg-white py-20 sm:py-28 lg:py-36"
    >
      {/* Oversized cropped background numeral watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 select-none font-display text-[14rem] font-bold leading-none tracking-[-0.06em] text-ivory sm:text-[22rem] lg:text-[28rem]"
      >
        01
      </span>

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left rotated editorial rail */}
          <div className="lg:col-span-2">
            <Reveal variant="left">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-8">
                <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-orange">
                  [01]
                </span>
                <span className="h-px w-10 bg-charcoal lg:h-20 lg:w-px" />
                <p className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.28em] text-charcoal lg:writing-vertical lg:rotate-180">
                  01 / Who We Are
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right editorial statement */}
          <div className="lg:col-span-10">
            <Reveal variant="mask">
              <h2 className="max-w-5xl font-display text-[clamp(2.35rem,5.4vw,4.85rem)] font-bold leading-[0.98] tracking-[-0.04em] text-charcoal">
                NOT JUST ANOTHER
                <br />
                <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
                  TECH COMPANY.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10 grid gap-8 border-t border-charcoal/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
                <p className="max-w-2xl text-lg leading-8 text-charcoal/75 sm:text-xl sm:leading-9">
                  At Kairos Labs, we believe technology should adapt to
                  businesses — not the other way around. We combine intelligent
                  engineering, creative thinking and business understanding to
                  build solutions that make organisations smarter, faster and
                  more efficient.
                </p>
                <div className="md:justify-self-end">
                  <a
                    href={hashHref('/contact')}
                    className="editorial-link font-display text-xs font-bold uppercase tracking-[0.2em] text-charcoal hover:text-orange"
                  >
                    Build what your business needs
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stepped asymmetric colour-blocked 3-act sequence */}
        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-3 lg:items-start lg:gap-8">
          {approach.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 110}
              className={item.offset}
            >
              <article
                className={`group relative flex min-h-[21rem] flex-col justify-between p-8 transition-transform duration-500 hover:-translate-y-2 sm:p-10 ${item.theme}`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`font-display text-6xl font-bold leading-none tracking-[-0.05em] tabular-nums sm:text-7xl ${item.numberClass}`}
                  >
                    {item.number}
                  </span>
                  <span className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] opacity-65">
                    {item.tag}
                  </span>
                </div>

                <div className="mt-14">
                  <div className="mb-4 h-px w-full bg-current opacity-20" />
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 opacity-80 sm:text-[0.9375rem]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-16 border-t-2 border-charcoal pt-8 lg:mt-24">
          <p className="max-w-6xl font-display text-[clamp(2.2rem,5.4vw,4.8rem)] font-bold leading-[0.96] tracking-[-0.045em] text-charcoal">
            WE DON'T JUST BUILD SOFTWARE.
            <br />
            <span className="font-serif-editorial font-medium italic text-orange">
              WE BUILD WHAT YOUR BUSINESS NEEDS.
            </span>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
