import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { services, processSteps, reasons, expertise } from '../../data/siteData'
import { siteConfig } from '../../config/siteConfig'
import { hashHref } from '../../utils/navigation'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Approach', href: '/process' },
  { label: 'Why Kairos', href: '/why-us' },
  { label: 'Contact', href: '/contact' },
]

const currentYear = new Date().getFullYear()

function Wordmark({ light = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`grid h-10 w-10 place-items-center font-display text-sm font-bold ${
          light ? 'bg-vermilion text-dark-text' : 'bg-bottle text-bone'
        }`}
      >
        KL
      </span>
      <span className="flex flex-col">
        <span
          className={`font-display text-sm font-bold tracking-[0.12em] ${
            light ? 'text-bone' : 'text-dark-text'
          }`}
        >
          KAIROS LABS
        </span>
        <span
          className={`mt-1 text-[0.55rem] font-bold uppercase tracking-[0.18em] ${
            light ? 'text-bone/55' : 'text-dark-text/55'
          }`}
        >
          The Future, At The Right Time.
        </span>
      </span>
    </span>
  )
}

function RebuildNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? 'border-b border-dark-text/15 bg-bone/95 backdrop-blur-md'
          : 'border-b border-bone/15 bg-bottle'
      }`}
    >
      <Container>
        <div className="flex h-[4.75rem] items-center justify-between">
          <a
            href={hashHref('/')}
            aria-label={`${siteConfig.brand.name} home`}
            onClick={() => setIsOpen(false)}
          >
            <Wordmark light={!scrolled} />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={hashHref(item.href)}
                className={`rebuild-nav-link font-display text-[0.6875rem] font-bold uppercase tracking-[0.19em] ${
                  scrolled
                    ? 'text-dark-text/70 hover:text-dark-text'
                    : 'text-bone/70 hover:text-bone'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={hashHref('/contact')}
              className="hidden min-h-11 items-center gap-2 bg-vermilion px-5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-dark-text transition-colors hover:bg-bone lg:inline-flex"
            >
              Let’s build
              <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className={`grid h-11 w-11 place-items-center border lg:hidden ${
                scrolled
                  ? 'border-dark-text/20 text-dark-text'
                  : 'border-bone/30 text-bone'
              }`}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </Container>

      {isOpen && (
        <div className="fixed inset-x-0 top-[4.75rem] z-50 h-[calc(100dvh-4.75rem)] overflow-y-auto bg-deep-green px-6 py-10 text-bone lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={hashHref(item.href)}
                onClick={() => setIsOpen(false)}
                className="flex items-baseline justify-between border-b border-bone/15 py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-display text-xs font-bold text-vermilion">
                    0{index + 1}
                  </span>
                  <span className="font-display text-3xl font-bold tracking-tight">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight size={20} className="text-bone/40" />
              </a>
            ))}
          </nav>
          <a
            href={hashHref('/contact')}
            onClick={() => setIsOpen(false)}
            className="mt-10 flex min-h-14 items-center justify-between bg-vermilion px-6 font-display text-xs font-bold uppercase tracking-[0.18em] text-dark-text"
          >
            Start a project
            <ArrowRight size={18} />
          </a>
        </div>
      )}
    </header>
  )
}

function OrbitalVisual({ offset }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[38rem]">
      <div
        className="absolute inset-[9%] rounded-full border border-bone/20"
        style={{
          transform: `translate3d(${offset.x * -0.18}px, ${offset.y * -0.18}px, 0)`,
        }}
      />
      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-label="Animated orbital system representing the right moment"
        className="relative z-10 h-full w-full"
      >
        <g
          className="rebuild-orbit"
          fill="none"
          stroke="#EFE7DA"
          strokeOpacity=".38"
        >
          <ellipse cx="300" cy="300" rx="244" ry="95" strokeWidth="1.5" />
          <ellipse cx="300" cy="300" rx="244" ry="95" transform="rotate(60 300 300)" strokeWidth="1.5" />
          <ellipse cx="300" cy="300" rx="244" ry="95" transform="rotate(120 300 300)" strokeWidth="1.5" />
        </g>
        <g
          style={{
            transform: `translate3d(${offset.x * 0.32}px, ${offset.y * 0.32}px, 0)`,
            transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <circle cx="300" cy="300" r="112" fill="#EFE7DA" />
          <circle cx="300" cy="300" r="72" fill="#E8392B" />
          <circle cx="300" cy="300" r="26" fill="#0F372B" />
          <circle cx="300" cy="300" r="164" fill="none" stroke="#E8392B" strokeDasharray="2 10" />
        </g>
        <g fill="#E8392B">
          <circle cx="300" cy="56" r="10" />
          <circle cx="511" cy="418" r="10" />
          <circle cx="89" cy="418" r="10" />
        </g>
        <g fill="#EFE7DA">
          <circle cx="300" cy="136" r="6" />
          <circle cx="442" cy="382" r="6" />
          <circle cx="158" cy="382" r="6" />
        </g>
      </svg>
      <div className="absolute bottom-[5%] left-[4%] z-20 bg-vermilion px-4 py-3 text-dark-text">
        <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.22em]">
          Kairos / Moment
        </span>
        <span className="mt-1 block font-display text-xs font-bold uppercase tracking-[0.16em]">
          00:00:01
        </span>
      </div>
    </div>
  )
}

function RebuildHero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    setOffset({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 24,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 24,
    })
  }

  return (
    <section
      id="home"
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="relative min-h-[100dvh] overflow-hidden bg-bottle pt-[4.75rem] text-bone"
    >
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative flex min-h-[calc(100dvh-4.75rem)] items-center py-16 lg:py-20">
        <div className="grid w-full gap-12 lg:grid-cols-12 lg:items-center">
          <div className="relative z-20 lg:col-span-7">
            <div className="rebuild-hero-enter rebuild-hero-enter-one">
              <div className="mb-8 flex items-center gap-4">
                <span className="h-px w-14 bg-vermilion" />
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-bone/60">
                  Technology &amp; Innovation Studio
                </span>
              </div>
              <h1 className="font-display text-[clamp(4.2rem,11.8vw,10.8rem)] font-bold leading-[0.78] tracking-[-0.075em]">
                <span className="block">THE RIGHT</span>
                <span className="block pl-[7%] text-vermilion">TIME TO</span>
                <span className="block">RETHINK</span>
                <span className="block pl-[16%] font-serif-editorial font-medium italic tracking-[-0.04em]">
                  EVERYTHING.
                </span>
              </h1>
            </div>

            <div className="rebuild-hero-enter rebuild-hero-enter-two mt-10 grid gap-8 border-t border-bone/20 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="font-serif-editorial text-2xl italic text-bone sm:text-3xl">
                  The Future, At The Right Time.
                </p>
                <p className="mt-4 max-w-xl text-base leading-7 text-bone/65">
                  We build intelligent software, AI-powered systems and digital
                  experiences around the way your business actually works.
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 sm:items-end">
                <a
                  href={hashHref('/contact')}
                  className="rebuild-magnetic group inline-flex min-h-14 items-center gap-3 bg-vermilion px-7 font-display text-xs font-bold uppercase tracking-[0.18em] text-dark-text transition-colors hover:bg-bone"
                >
                  Start a project
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={hashHref('/services')}
                  className="rebuild-link font-display text-[0.6875rem] font-bold uppercase tracking-[0.19em] text-bone"
                >
                  Explore capabilities
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="rebuild-hero-enter rebuild-hero-enter-three">
              <OrbitalVisual offset={offset} />
            </div>
            <span className="absolute right-0 top-[12%] font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-bone/45">
              AI / SW / DATA
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}

function ManifestoSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-bone py-24 text-dark-text sm:py-32 lg:py-40">
      <div className="swiss-grid-light pointer-events-none absolute inset-0 opacity-60" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-6 select-none font-display text-[clamp(12rem,32vw,28rem)] font-bold leading-none tracking-[-0.08em] text-dark-text/[0.035]"
      >
        01
      </span>

      <Container className="relative">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <span className="font-display text-xs font-bold text-vermilion">01</span>
            <span className="h-px w-14 bg-dark-text" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em]">
              Who We Are
            </span>
          </div>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="font-display text-[clamp(3.2rem,8.6vw,8.4rem)] font-bold leading-[0.83] tracking-[-0.065em]">
              TECHNOLOGY
              <br />
              SHOULD ADAPT
              <br />
              <span className="font-serif-editorial font-medium italic text-vermilion">
                TO BUSINESS.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4">
            <p className="border-l-2 border-vermilion pl-6 text-lg leading-8 text-dark-text/75">
              At Kairos Labs, we believe technology should adapt to businesses —
              not the other way around. We combine intelligent engineering,
              creative thinking and business understanding to build solutions
              that make organisations smarter, faster and more efficient.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-20 lg:mt-28">
          <div className="grid gap-8 border-t-2 border-dark-text pt-8 lg:grid-cols-12 lg:items-start">
            <p className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-dark-text/55 lg:col-span-3">
              The Kairos Position
            </p>
            <p className="font-display text-[clamp(2.2rem,5.4vw,5.2rem)] font-bold leading-[0.93] tracking-[-0.05em] lg:col-span-9">
              WE DON'T JUST BUILD SOFTWARE.
              <br />
              <span className="font-serif-editorial font-medium italic text-vermilion">
                WE BUILD WHAT YOUR BUSINESS NEEDS.
              </span>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function ServiceGlyph({ index }) {
  const patterns = [
    <g key="bot">
      <circle cx="90" cy="90" r="72" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="90" cy="90" r="25" fill="currentColor" />
      <path d="M90 18V42M18 90H42M138 90H162M90 138V162" stroke="currentColor" strokeWidth="2" />
    </g>,
    <g key="code">
      <rect x="28" y="28" width="124" height="124" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M68 61L45 90L68 119M112 61L135 90L112 119" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M101 49L79 131" stroke="currentColor" strokeWidth="5" />
    </g>,
    <g key="data">
      <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" />
      <path d="M35 120L63 82L88 103L118 52L148 74" fill="none" stroke="currentColor" strokeWidth="7" />
      <circle cx="63" cy="82" r="7" fill="currentColor" />
      <circle cx="118" cy="52" r="7" fill="currentColor" />
    </g>,
    <g key="cloud">
      <path d="M48 120A38 38 0 0 1 65 49A49 49 0 0 1 157 67A30 30 0 0 1 150 120Z" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M90 75V122M70 94L90 75L110 94" fill="none" stroke="currentColor" strokeWidth="6" />
    </g>,
  ]

  return (
    <svg viewBox="0 0 180 180" aria-hidden="true" className="h-full w-full">
      {patterns[index] || patterns[0]}
    </svg>
  )
}

function ServicesShowcase() {
  return (
    <section id="services" className="relative overflow-hidden bg-deep-green py-24 text-bone sm:py-32 lg:py-40">
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <span className="font-display text-xs font-bold text-vermilion">02</span>
            <span className="h-px w-14 bg-bone" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-bone/60">
              What We Do
            </span>
          </div>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-[clamp(3.2rem,8.4vw,8rem)] font-bold leading-[0.84] tracking-[-0.065em] lg:col-span-9">
              COMPLEX
              <br />
              <span className="font-serif-editorial font-medium italic text-vermilion">
                PROBLEMS.
              </span>
            </h2>
            <p className="max-w-md text-base leading-7 text-bone/65 lg:col-span-3">
              Four disciplines, connected around the real requirement — never
              forced into a predefined package.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 border-t-2 border-bone">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 70}>
              <a
                href={hashHref(`/service/${service.slug}`)}
                className="rebuild-service-row group relative grid gap-6 border-b border-bone/20 py-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <span className="font-display text-6xl font-bold leading-none tracking-[-0.06em] text-vermilion lg:col-span-2 lg:text-8xl">
                  {service.number}
                </span>
                <div className="lg:col-span-5">
                  <h3 className="font-display text-[clamp(2.2rem,4.3vw,4.4rem)] font-bold leading-[0.9] tracking-[-0.05em]">
                    {service.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-7 text-bone/65">
                    {service.summary}
                  </p>
                </div>
                <div className="lg:col-span-3">
                  <ul className="rebuild-service-detail grid gap-2 overflow-hidden">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm font-semibold text-bone/80">
                        <span className="h-1.5 w-1.5 shrink-0 bg-vermilion" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between lg:col-span-2 lg:justify-end">
                  <div className="h-28 w-28 text-bone/70 transition-colors duration-300 group-hover:text-vermilion lg:h-32 lg:w-32">
                    <ServiceGlyph index={index} />
                  </div>
                  <ArrowUpRight size={24} className="text-bone/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-vermilion" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function ApproachSection() {
  return (
    <section id="process" className="relative overflow-hidden bg-cream py-24 text-dark-text sm:py-32 lg:py-40">
      <Container>
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <span className="font-display text-xs font-bold text-vermilion">03</span>
            <span className="h-px w-14 bg-dark-text" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em]">
              How We Work
            </span>
          </div>
          <h2 className="max-w-6xl font-display text-[clamp(3.2rem,8.6vw,8.2rem)] font-bold leading-[0.84] tracking-[-0.065em]">
            BUILT AROUND
            <br />
            <span className="font-serif-editorial font-medium italic text-vermilion">
              YOUR BUSINESS.
            </span>
          </h2>
        </Reveal>

        <div className="relative mt-20 lg:mt-28">
          <div className="absolute bottom-0 left-[1.25rem] top-0 w-px bg-dark-text/20 lg:left-0 lg:right-0 lg:top-[3.25rem] lg:h-px lg:w-auto" />
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-0">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <Reveal key={step.number} delay={index * 90} className="relative pl-14 lg:pl-0 lg:pr-10">
                  <span className="absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center bg-vermilion text-dark-text lg:left-0 lg:top-[1.25rem]">
                    <Icon size={18} />
                  </span>
                  <div className="lg:pt-28">
                    <span className="font-display text-7xl font-bold leading-none tracking-[-0.06em] text-dark-text/15">
                      {step.number}
                    </span>
                    <h3 className="mt-5 font-display text-3xl font-bold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-base leading-7 text-dark-text/65">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

function WhyKairosSection() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-white py-24 text-dark-text sm:py-32 lg:py-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-0 select-none font-display text-[clamp(11rem,31vw,26rem)] font-bold leading-none tracking-[-0.08em] text-dark-text/[0.035]"
      >
        WHY
      </span>
      <Container className="relative">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <span className="font-display text-xs font-bold text-vermilion">04</span>
            <span className="h-px w-14 bg-dark-text" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em]">
              Why Kairos Labs
            </span>
          </div>
          <h2 className="max-w-6xl font-display text-[clamp(3.2rem,8.5vw,8.2rem)] font-bold leading-[0.84] tracking-[-0.065em]">
            WHY SETTLE FOR
            <br />
            <span className="font-serif-editorial font-medium italic text-vermilion">
              OFF-THE-Shelf?
            </span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-8 text-dark-text/70">
              The best technology is understood, adopted and improved over time.
              We stay close to the business, the users and the real operational
              outcome.
            </p>
          </Reveal>
          <div className="border-t-2 border-dark-text lg:col-span-8">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <Reveal key={reason.title} delay={index * 70}>
                  <article className="group grid gap-4 border-b border-dark-text/20 py-7 sm:grid-cols-[4rem_1fr_auto] sm:items-start sm:gap-6 sm:py-9">
                    <span className="font-display text-4xl font-bold text-vermilion">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {reason.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-base leading-7 text-dark-text/65">
                        {reason.description}
                      </p>
                    </div>
                    <Icon size={22} className="text-dark-text/35 transition-colors group-hover:text-vermilion" />
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal delay={120} className="mt-20 border-y-2 border-dark-text py-7">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {expertise.map((item) => (
              <span
                key={item.label}
                className="font-display text-xs font-bold uppercase tracking-[0.16em] text-dark-text/70"
              >
                {item.label}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function FinalContact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-vermilion py-24 text-dark-text sm:py-32 lg:py-40">
      <div className="swiss-grid-orange pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <span className="h-px w-14 bg-dark-text" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em]">
              Start A Conversation
            </span>
          </div>
          <h2 className="font-display text-[clamp(3.4rem,10vw,9.6rem)] font-bold leading-[0.82] tracking-[-0.07em]">
            EVERY GREAT IDEA
            <br />
            HAS ITS
            <br />
            <span className="font-serif-editorial font-medium italic text-bone">
              MOMENT.
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t-2 border-dark-text pt-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-serif-editorial text-3xl italic sm:text-4xl">
              Let's make yours happen.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-dark-text/70">
              Tell us about the challenge, idea or workflow you want to
              transform. We will help define a practical starting point.
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="group mt-8 inline-flex min-h-14 items-center gap-3 bg-bottle px-7 font-display text-xs font-bold uppercase tracking-[0.18em] text-bone transition-colors hover:bg-bone hover:text-dark-text"
            >
              Start a conversation
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="border-t-2 border-dark-text">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center justify-between border-b border-dark-text/25 py-5"
              >
                <span className="flex items-center gap-4">
                  <Mail size={18} />
                  <span>
                    <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-dark-text/55">
                      Email
                    </span>
                    <span className="mt-1 block font-display text-base font-bold">
                      {siteConfig.contact.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={18} />
              </a>
              <div className="flex items-center justify-between border-b border-dark-text/25 py-5">
                <span className="flex items-center gap-4">
                  <Phone size={18} />
                  <span>
                    <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-dark-text/55">
                      Phone
                    </span>
                    <span className="mt-1 flex flex-col font-display text-base font-bold">
                      {siteConfig.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s/g, '')}`}
                          className="hover:text-vermilion"
                        >
                          {phone}
                        </a>
                      ))}
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={18} />
              </div>
              <div className="flex items-center gap-4 border-b border-dark-text/25 py-5">
                <MapPin size={18} />
                <span>
                  <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-dark-text/55">
                    Availability
                  </span>
                  <span className="mt-1 block font-display text-base font-bold">
                    {siteConfig.contact.location}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function RebuildFooter() {
  return (
    <footer className="relative overflow-hidden bg-deep-green py-16 text-bone sm:py-20">
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="grid gap-12 border-b border-bone/20 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Wordmark light />
            <p className="mt-8 max-w-lg text-base leading-7 text-bone/65">
              Intelligent software, AI-powered systems and digital experiences
              built around real business needs.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-4 lg:col-span-3">
            {navItems.slice(1).map((item) => (
              <a
                key={item.href}
                href={hashHref(item.href)}
                className="rebuild-link font-display text-xs font-bold uppercase tracking-[0.17em] text-bone/70"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="lg:col-span-3">
            <p className="font-display text-[0.625rem] font-bold uppercase tracking-[0.21em] text-bone/45">
              Direct Contact
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-5 block font-display text-sm font-bold text-bone hover:text-vermilion"
            >
              {siteConfig.contact.email}
            </a>
            {siteConfig.contact.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, '')}`}
                className="mt-3 block font-display text-sm font-bold text-bone hover:text-vermilion"
              >
                {phone}
              </a>
            ))}
          </div>
        </div>

        <div className="relative select-none pt-12" aria-hidden="true">
          <p className="rebuild-footer-wordmark font-display text-[clamp(3.4rem,13vw,12.5rem)] font-bold leading-[0.78] tracking-[-0.07em] text-bone/[0.07]">
            KAIROS LABS
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-bone/15 pt-6 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-bone/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} KAIROS LABS. All rights reserved.</p>
          <p>The Future, At The Right Time.</p>
        </div>
      </Container>
    </footer>
  )
}

function LoadingSequence({ exiting }) {
  return (
    <div
      aria-hidden="true"
      className={`rebuild-loader fixed inset-0 z-[100] flex items-center justify-center bg-bottle text-bone ${
        exiting ? 'is-exiting' : ''
      }`}
    >
      <div className="w-full max-w-lg px-8">
        <div className="flex items-end justify-between">
          <span className="font-display text-[clamp(3.6rem,12vw,8rem)] font-bold leading-none tracking-[-0.07em]">
            KAIROS
          </span>
          <span className="mb-2 h-3 w-3 bg-vermilion" />
        </div>
        <div className="mt-8 h-px overflow-hidden bg-bone/20">
          <span className="rebuild-loader-progress block h-full bg-vermilion" />
        </div>
        <p className="mt-4 font-display text-[0.625rem] font-bold uppercase tracking-[0.24em] text-bone/55">
          The Future, At The Right Time.
        </p>
      </div>
    </div>
  )
}

export default function KairosPage() {
  const [loading, setLoading] = useState(true)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const exitTimer = window.setTimeout(() => setExiting(true), reduced ? 80 : 650)
    const removeTimer = window.setTimeout(() => setLoading(false), reduced ? 180 : 1100)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <>
      {loading && <LoadingSequence exiting={exiting} />}
      <RebuildNavbar />
      <main>
        <RebuildHero />
        <ManifestoSection />
        <ServicesShowcase />
        <ApproachSection />
        <WhyKairosSection />
        <FinalContact />
      </main>
      <RebuildFooter />
    </>
  )
}
