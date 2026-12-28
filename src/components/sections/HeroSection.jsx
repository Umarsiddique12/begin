import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { hashHref } from '../../utils/navigation'

function IntelligenceVisual({ offset }) {
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem]">
      <div
        className="absolute inset-[8%] border border-bone/25"
        style={{
          transform: `translate3d(${offset.x * -0.22}px, ${offset.y * -0.22}px, 0)`,
        }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 520 620"
        role="img"
        aria-label="Abstract interconnected intelligence system"
        className="relative z-10 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="hero-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EFE7DA" />
            <stop offset="1" stopColor="#F7F3EB" />
          </linearGradient>
        </defs>
        <g
          style={{
            transform: `translate3d(${offset.x * 0.32}px, ${offset.y * 0.32}px, 0)`,
            transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <rect x="84" y="70" width="352" height="480" fill="url(#hero-panel)" />
          <rect x="84" y="70" width="352" height="480" fill="none" stroke="#EFE7DA" strokeOpacity=".25" />
          <circle cx="260" cy="310" r="118" fill="#0F372B" stroke="#E8392B" strokeWidth="2" />
          <circle cx="260" cy="310" r="73" fill="#E8392B" />
          <circle cx="260" cy="310" r="28" fill="#EFE7DA" />
          <path d="M260 192V98M260 522V428M142 310H48M472 310H378" stroke="#EFE7DA" strokeOpacity=".7" />
          <path d="M177 227L110 160M343 227L410 160M177 393L110 460M343 393L410 460" stroke="#EFE7DA" strokeOpacity=".45" />
          <g fill="#EFE7DA">
            <circle cx="260" cy="98" r="9" />
            <circle cx="260" cy="522" r="9" />
            <circle cx="48" cy="310" r="9" />
            <circle cx="472" cy="310" r="9" />
            <circle cx="110" cy="160" r="7" />
            <circle cx="410" cy="160" r="7" />
            <circle cx="110" cy="460" r="7" />
            <circle cx="410" cy="460" r="7" />
          </g>
          <g fill="none" stroke="#EFE7DA" strokeOpacity=".22">
            <circle cx="260" cy="310" r="158" strokeDasharray="4 10" />
            <circle cx="260" cy="310" r="202" strokeDasharray="2 14" />
          </g>
        </g>
        <g className="animate-subtle-float">
          <rect x="26" y="492" width="176" height="74" fill="#E8392B" />
          <text x="46" y="522" fill="#171A18" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="700" letterSpacing="2">
            INTELLIGENCE
          </text>
          <text x="46" y="546" fill="#171A18" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="600">
            SYSTEM / 01
          </text>
        </g>
      </svg>
      <div className="absolute bottom-[2%] right-[2%] z-20 border border-bone/30 bg-bottle px-4 py-3 text-bone">
        <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-vermilion">
          Kairos / 01
        </span>
        <span className="mt-1 block font-display text-xs font-bold uppercase tracking-[0.16em]">
          Right moment
        </span>
      </div>
    </div>
  )
}

const marqueeItems = [
  'AI & Automation',
  'Custom Software',
  'Data Intelligence',
  'Cloud Infrastructure',
  'Digital Products',
]

export default function HeroSection() {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 })

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    setPointerOffset({
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 26,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 26,
    })
  }

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
      className="relative overflow-hidden bg-bottle text-bone"
    >
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -right-[12vw] top-[8%] h-[34rem] w-[34rem] rounded-full border border-bone/10 sm:h-[44rem] sm:w-[44rem]"
      />

      <Container className="relative min-h-[calc(100dvh-4.75rem)] pt-12 pb-14 sm:pt-16 lg:flex lg:items-center lg:py-20">
        <div className="grid w-full gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="relative z-20 lg:col-span-7">
            <Reveal variant="mask">
              <div className="mb-8 flex items-center gap-4">
                <span className="h-px w-12 bg-vermilion" />
                <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-bone/70">
                  Technology &amp; Innovation Studio
                </span>
              </div>
              <h1 className="font-display text-[clamp(3.8rem,10.6vw,9.6rem)] font-bold leading-[0.82] tracking-[-0.065em]">
                <span className="block">THE FUTURE</span>
                <span className="block pl-[8%] text-vermilion">DOESN’T</span>
                <span className="block">
                  WAIT<span className="text-vermilion">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={120} className="mt-10 max-w-2xl">
              <div className="grid gap-8 border-t border-bone/20 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="font-serif-editorial text-2xl italic text-bone sm:text-3xl">
                    The Future, At The Right Time.
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-7 text-bone/70 sm:text-lg">
                    We engineer intelligent software, AI-powered systems and
                    digital experiences that move businesses forward.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:items-end">
                  <Button href={hashHref('/services')} variant="orange">
                    Explore capabilities
                    <ArrowRight size={16} />
                  </Button>
                  <a
                    href={hashHref('/contact')}
                    className="editorial-link font-display text-xs font-bold uppercase tracking-[0.18em] text-bone"
                  >
                    Start a project
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <Reveal delay={180} variant="fade">
              <IntelligenceVisual offset={pointerOffset} />
            </Reveal>
          </div>
        </div>
      </Container>

      <div className="relative overflow-hidden border-y border-bone/20 bg-deep-green py-4">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-7 inline-flex items-center gap-7 whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.24em] text-bone/80"
            >
              {item}
              <span className="h-2 w-2 rotate-45 bg-vermilion" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
