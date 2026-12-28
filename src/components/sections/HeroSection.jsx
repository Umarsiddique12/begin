import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { hashHref } from '../../utils/navigation'

function EditorialSculpture({ offset }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem] select-none lg:max-w-[34rem]">
      {/* Architectural backing block in Charcoal */}
      <div
        className="absolute -right-4 -top-4 h-[78%] w-[78%] bg-charcoal transition-transform duration-500 ease-out sm:-right-6 sm:-top-6"
        style={{
          transform: `translate3d(${offset.x * -0.4}px, ${offset.y * -0.4}px, 0)`,
        }}
        aria-hidden="true"
      />

      {/* Precision SVG geometric art composition */}
      <svg
        viewBox="0 0 500 500"
        className="relative z-10 h-full w-full overflow-visible"
        role="img"
        aria-label="Abstract geometric composition representing intelligent systems and custom software architecture"
      >
        <defs>
          <clipPath id="hero-circle-clip">
            <circle cx="245" cy="255" r="175" />
          </clipPath>
          <pattern
            id="hero-diag-lines"
            width="12"
            height="12"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="12"
              stroke="#171717"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
          </pattern>
        </defs>

        {/* Outer editorial frame lines */}
        <rect
          x="22"
          y="22"
          width="456"
          height="456"
          fill="none"
          stroke="#171717"
          strokeWidth="1"
          strokeOpacity="0.22"
        />

        {/* Hairline crosshairs */}
        <line
          x1="245"
          y1="0"
          x2="245"
          y2="500"
          stroke="#171717"
          strokeWidth="1"
          strokeDasharray="3 6"
          strokeOpacity="0.28"
        />
        <line
          x1="0"
          y1="255"
          x2="500"
          y2="255"
          stroke="#171717"
          strokeWidth="1"
          strokeDasharray="3 6"
          strokeOpacity="0.28"
        />

        {/* Primary Ivory disc */}
        <g
          style={{
            transform: `translate3d(${offset.x * 0.35}px, ${offset.y * 0.35}px, 0)`,
            transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <circle
            cx="245"
            cy="255"
            r="175"
            fill="#F3EEE9"
            stroke="#171717"
            strokeWidth="1.5"
          />

          {/* Clipped Bauhaus quadrant geometry inside disc */}
          <g clipPath="url(#hero-circle-clip)">
            {/* Vibrant Orange monumental half-plane */}
            <path d="M 245 80 A 175 175 0 0 1 420 255 L 245 255 Z" fill="#F4770B" />

            {/* Diagonal hatched quarter */}
            <rect x="70" y="255" width="175" height="175" fill="url(#hero-diag-lines)" />

            {/* Charcoal offset monolith */}
            <rect x="245" y="255" width="175" height="175" fill="#171717" />

            {/* Crisp white architectural arc */}
            <circle cx="245" cy="255" r="96" fill="#FFFFFF" />
            <path
              d="M 149 255 A 96 96 0 0 0 245 351 L 245 255 Z"
              fill="#F4770B"
            />
            <circle cx="245" cy="255" r="38" fill="#171717" />
          </g>
        </g>

        {/* Secondary floating Orange precision square */}
        <g
          className="animate-subtle-float"
          style={{
            transformOrigin: '100px 100px',
          }}
        >
          <rect
            x="56"
            y="72"
            width="86"
            height="86"
            fill="#F4770B"
            stroke="#171717"
            strokeWidth="1.5"
          />
          <circle cx="99" cy="115" r="14" fill="#171717" />
          <line x1="70" y1="86" x2="128" y2="86" stroke="#171717" strokeWidth="1.5" />
        </g>

        {/* Bottom-right architectural index plate */}
        <g
          style={{
            transform: `translate3d(${offset.x * 0.65}px, ${offset.y * 0.65}px, 0)`,
            transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <rect
            x="338"
            y="366"
            width="138"
            height="72"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="1.5"
          />
          <text
            x="354"
            y="394"
            fill="#171717"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="11"
            fontWeight="700"
            letterSpacing="2.4"
          >
            SYS // 01—04
          </text>
          <line
            x1="354"
            y1="406"
            x2="458"
            y2="406"
            stroke="#F4770B"
            strokeWidth="2.5"
          />
          <text
            x="354"
            y="425"
            fill="#5C5752"
            fontFamily="Manrope, sans-serif"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.6"
          >
            AI × SW × DATA
          </text>
        </g>

        {/* Registration marks on corners */}
        <g stroke="#171717" strokeWidth="1.5">
          <path d="M12 22H32M22 12V32" />
          <path d="M468 478H488M478 468V488" />
        </g>

        {/* Orange signal dot */}
        <circle cx="420" cy="116" r="10" fill="#F4770B" />
      </svg>

      {/* Rotating circular editorial seal overlapping bottom-left */}
      <div
        className="animate-slow-spin pointer-events-none absolute -bottom-5 -left-4 z-20 grid h-24 w-24 place-items-center rounded-full border border-charcoal/20 bg-ivory sm:-bottom-7 sm:-left-6 sm:h-28 sm:w-28"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <defs>
            <path
              id="hero-seal-path"
              d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text
            fill="#171717"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="9.2"
            fontWeight="700"
            letterSpacing="3.1"
          >
            <textPath href="#hero-seal-path">
              BUILD • AUTOMATE • SCALE •
            </textPath>
          </text>
        </svg>
        <span className="absolute h-2.5 w-2.5 rounded-full bg-orange" />
      </div>
    </div>
  )
}

const marqueeItems = [
  'AI & Automation',
  'Custom Software',
  'Data Science',
  'Cloud Architecture',
  'Personalised Intelligence',
  'Digital Products',
]

export default function HeroSection() {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 })

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setPointerOffset({ x: nx * 24, y: ny * 24 })
  }

  function handleMouseLeave() {
    setPointerOffset({ x: 0, y: 0 })
  }

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-ivory"
    >
      <div className="swiss-grid-light pointer-events-none absolute inset-0" />

      {/* Right-side architectural accent bar on desktop */}
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-16 bg-orange lg:block xl:w-20"
        aria-hidden="true"
      >
        <div className="flex h-full items-center justify-center">
          <span className="writing-vertical rotate-180 font-display text-[0.6875rem] font-bold uppercase tracking-[0.34em] text-charcoal">
            INTELLIGENT SOFTWARE FOR MODERN BUSINESSES
          </span>
        </div>
      </div>

      {/* Main editorial poster area */}
      <Container className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 lg:pr-24 xl:pr-32">
        {/* Top Swiss metadata strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-orange" aria-hidden="true" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-charcoal">
              Digital Engineering Studio
            </span>
          </div>
          <div className="flex items-center gap-6 font-display text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-charcoal/55">
            <span className="hidden sm:inline">AI × Software × Data</span>
            <span className="tabular-nums text-charcoal">[00 / INDEX]</span>
          </div>
        </div>

        {/* Asymmetric poster layout: monumental typography + custom SVG composition */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-6">
          {/* Typography Poster Column */}
          <div className="relative z-20 lg:col-span-7">
            <Reveal variant="mask">
              <h1 className="font-display select-none text-charcoal">
                {/* Line 1: Mixed grotesk + italic serif orange */}
                <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6">
                  <span className="text-[clamp(3.6rem,11vw,8.6rem)] font-bold leading-[0.84] tracking-[-0.055em]">
                    WE
                  </span>
                  <span className="font-serif-editorial text-[clamp(3.3rem,9.8vw,7.8rem)] font-medium italic leading-[0.86] tracking-[-0.03em] text-orange">
                    build
                  </span>
                </span>

                {/* Line 2: Outlined Swiss display with indented offset */}
                <span className="mt-1 flex items-center gap-4 pl-[6%] sm:mt-2 sm:pl-[11%]">
                  <span
                    className="hidden h-px w-12 bg-charcoal sm:block lg:w-16"
                    aria-hidden="true"
                  />
                  <span className="text-stroke-charcoal text-[clamp(3.4rem,10.5vw,8.2rem)] font-bold leading-[0.84] tracking-[-0.05em]">
                    WHAT’S
                  </span>
                </span>

                {/* Line 3: Monumental vibrant orange highlight block */}
                <span className="mt-2 flex flex-wrap items-end gap-x-5 sm:mt-3">
                  <span className="inline-block bg-orange px-3 py-1 text-[clamp(3.8rem,11.6vw,9.2rem)] font-bold leading-[0.82] tracking-[-0.055em] text-charcoal sm:px-5">
                    NEXT
                    <span className="text-ivory">.</span>
                  </span>
                  <span className="hidden pb-2 font-display text-[0.6875rem] font-bold uppercase leading-5 tracking-[0.2em] text-charcoal/70 xl:block">
                    Technology built
                    <br />
                    around your business
                  </span>
                </span>
              </h1>
            </Reveal>

            {/* Asymmetric supporting copy & CTA block */}
            <Reveal delay={140} className="mt-10 sm:mt-12">
              <div className="grid gap-8 border-t border-charcoal/15 pt-7 sm:grid-cols-[1.15fr_0.85fr] sm:items-end">
                <p className="max-w-lg text-base leading-7 text-charcoal/80 sm:text-[1.0625rem]">
                  We design intelligent software, automate complex workflows,
                  and build customised AI solutions that help businesses work
                  smarter.
                </p>

                <div className="flex flex-wrap items-center gap-5 sm:flex-col sm:items-start lg:flex-row lg:items-center">
                  <Button href={hashHref('/contact')} variant="primary">
                    Start a project
                    <ArrowRight size={15} aria-hidden="true" />
                  </Button>
                  <a
                    href={hashHref('/services')}
                    className="editorial-link font-display text-xs font-bold uppercase tracking-[0.18em] text-charcoal"
                  >
                    Explore services
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Disciplined Swiss capability coordinates */}
            <Reveal delay={220} className="mt-8">
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-charcoal/65">
                {['Personalised AI', 'Custom software', 'Practical automation'].map(
                  (item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2.5">
                      <span className="font-display tabular-nums text-orange">
                        0{idx + 1}
                      </span>
                      {item}
                    </span>
                  ),
                )}
              </div>
            </Reveal>
          </div>

          {/* Custom Geometric Visual Column */}
          <div className="relative z-10 mt-4 lg:col-span-5 lg:-ml-8 lg:mt-0">
            <Reveal delay={120} variant="fade">
              <EditorialSculpture offset={pointerOffset} />
            </Reveal>
          </div>
        </div>
      </Container>

      {/* Bold Charcoal kinetic marquee ribbon */}
      <div className="relative overflow-hidden border-y border-charcoal bg-charcoal py-4 text-ivory">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-7 inline-flex items-center gap-7 whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.28em] sm:text-sm"
            >
              <span className={idx % 2 === 1 ? 'font-serif-editorial text-base italic font-medium normal-case tracking-normal text-orange sm:text-lg' : 'text-ivory'}>
                {item}
              </span>
              <span className="h-2 w-2 rotate-45 bg-orange" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
