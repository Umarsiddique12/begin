import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { industries } from '../../data/siteData'

function SectorArtwork({ index }) {
  // Unique geometric Bauhaus/Swiss vector plate for each industry
  const compositions = [
    // 01 Healthcare — Precision cross & concentric pulse rings
    <svg key="health" viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <circle cx="140" cy="100" r="78" fill="none" stroke="#EFE7DA" strokeWidth="1" strokeOpacity="0.25" />
      <circle cx="140" cy="100" r="56" fill="#E8392B" />
      <rect x="128" y="64" width="24" height="72" fill="#171A18" />
      <rect x="104" y="88" width="72" height="24" fill="#171A18" />
      <circle cx="140" cy="100" r="8" fill="#FFFFFF" />
      <line x1="20" y1="100" x2="64" y2="100" stroke="#E8392B" strokeWidth="2" />
      <line x1="216" y1="100" x2="260" y2="100" stroke="#E8392B" strokeWidth="2" />
    </svg>,
    // 02 Education — Ascending knowledge steps & geometric prism
    <svg key="edu" viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect x="44" y="128" width="52" height="44" fill="#EFE7DA" />
      <rect x="96" y="96" width="52" height="76" fill="#E8392B" />
      <rect x="148" y="64" width="52" height="108" fill="#FFFFFF" />
      <polygon points="174,24 226,64 174,64" fill="#E8392B" />
      <circle cx="70" cy="84" r="20" fill="none" stroke="#E8392B" strokeWidth="2" />
      <line x1="36" y1="172" x2="244" y2="172" stroke="#EFE7DA" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>,
    // 03 Real Estate — Architectural blueprint elevation blocks
    <svg key="estate" viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect x="48" y="68" width="74" height="104" fill="#EFE7DA" />
      <rect x="122" y="34" width="66" height="138" fill="#E8392B" />
      <rect x="188" y="88" width="46" height="84" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="138" y="54" width="14" height="14" fill="#171A18" />
      <rect x="158" y="54" width="14" height="14" fill="#171A18" />
      <rect x="138" y="78" width="14" height="14" fill="#171A18" />
      <rect x="158" y="78" width="14" height="14" fill="#171A18" />
      <line x1="32" y1="172" x2="248" y2="172" stroke="#E8392B" strokeWidth="2" />
    </svg>,
    // 04 Manufacturing — Interlocking industrial gears/planes
    <svg key="mfg" viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <circle cx="104" cy="106" r="52" fill="none" stroke="#E8392B" strokeWidth="18" strokeDasharray="16 12" />
      <circle cx="104" cy="106" r="22" fill="#EFE7DA" />
      <circle cx="182" cy="84" r="36" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeDasharray="12 10" />
      <circle cx="182" cy="84" r="14" fill="#E8392B" />
      <line x1="34" y1="172" x2="246" y2="172" stroke="#EFE7DA" strokeOpacity="0.3" strokeWidth="1.5" />
    </svg>,
    // 05 Retail — Modular geometric grid / storefront tiles
    <svg key="retail" viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect x="46" y="42" width="56" height="56" fill="#E8392B" />
      <rect x="112" y="42" width="56" height="56" fill="#FFFFFF" />
      <circle cx="206" cy="70" r="28" fill="#EFE7DA" />
      <path d="M 46 108 A 56 56 0 0 0 102 164 L 102 108 Z" fill="#EFE7DA" />
      <rect x="112" y="108" width="122" height="56" fill="none" stroke="#E8392B" strokeWidth="2" />
      <rect x="128" y="124" width="38" height="24" fill="#E8392B" />
    </svg>,
    // 06 Startups — Kinetic upward trajectory wedge
    <svg key="startups" viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <line x1="42" y1="162" x2="236" y2="42" stroke="#E8392B" strokeWidth="3" />
      <polygon points="236,42 198,42 222,74" fill="#E8392B" />
      <circle cx="80" cy="138" r="18" fill="#EFE7DA" />
      <circle cx="136" cy="104" r="26" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="190" cy="70" r="10" fill="#E8392B" />
      <rect x="42" y="160" width="194" height="2" fill="#EFE7DA" fillOpacity="0.35" />
    </svg>,
  ]

  return compositions[index] || compositions[0]
}

export default function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndustry = industries[activeIndex]
  const ActiveIcon = activeIndustry.icon

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-orange py-20 text-charcoal sm:py-28 lg:py-36"
    >
      <div className="swiss-grid-orange pointer-events-none absolute inset-0" />

      <Container className="relative">
        {/* Header Band */}
        <div className="grid gap-8 pb-14 lg:grid-cols-12 lg:items-end lg:pb-16">
          <Reveal className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-charcoal">
                [04]
              </span>
              <span className="h-px w-10 bg-charcoal" aria-hidden="true" />
              <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-charcoal">
                Sectors &amp; Industries
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5.6vw,5rem)] font-bold leading-[0.94] tracking-[-0.045em] text-charcoal">
              Technology shaped for the{' '}
              <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-ivory">
                reality
              </span>{' '}
              of your sector.
            </h2>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-4">
            <p className="max-w-sm border-l-2 border-charcoal pl-5 text-sm leading-7 font-medium text-charcoal/85 lg:ml-auto">
              We adapt the solution to the operating environment, not the other
              way around. Our approach works across regulated, operational and
              fast-moving environments.
            </p>
          </Reveal>
        </div>

        {/* Interactive Asymmetric Matrix */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Selector List */}
          <div className="border-t-2 border-charcoal lg:col-span-7">
            {industries.map((industry, index) => {
              const isActive = activeIndex === index
              return (
                <button
                  key={industry.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`group relative flex w-full flex-col border-b border-charcoal/30 py-6 text-left transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:py-7 ${
                    isActive ? 'pl-4 pr-2 sm:pl-6' : 'hover:pl-4'
                  }`}
                >
                  {/* Active Charcoal vertical marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 top-0 w-1.5 bg-charcoal transition-transform duration-300 ${
                      isActive ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />

                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span
                      className={`font-display text-sm font-bold tabular-nums tracking-[0.16em] transition-colors ${
                        isActive ? 'text-ivory' : 'text-charcoal/60'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <h3
                      className={`font-display text-3xl font-bold tracking-[-0.035em] transition-colors sm:text-4xl lg:text-[2.85rem] ${
                        isActive
                          ? 'text-ivory'
                          : 'text-charcoal group-hover:text-ivory'
                      }`}
                    >
                      {industry.title}
                    </h3>
                  </div>

                  <div className="mt-2 flex items-center justify-between pl-10 sm:mt-0 sm:pl-0">
                    <p
                      className={`text-sm leading-6 text-charcoal/85 lg:hidden ${
                        isActive ? 'block' : 'hidden'
                      }`}
                    >
                      {industry.description}
                    </p>
                    <ArrowUpRight
                      size={24}
                      aria-hidden="true"
                      className={`hidden shrink-0 transition-all duration-300 lg:block ${
                        isActive
                          ? 'rotate-45 text-ivory opacity-100'
                          : 'text-charcoal opacity-40 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Bespoke Framed Editorial Poster */}
          <div className="lg:col-span-5">
            <Reveal delay={100} className="h-full">
              <div className="sticky top-28 flex h-full min-h-[26rem] flex-col justify-between bg-charcoal p-7 text-ivory sm:p-10">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center bg-orange text-charcoal">
                      <ActiveIcon size={19} aria-hidden="true" />
                    </span>
                    <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory/60">
                      Sector Plate
                    </span>
                  </div>
                  <span className="font-display text-4xl font-bold leading-none tabular-nums text-orange">
                    0{activeIndex + 1}
                  </span>
                </div>

                {/* Custom Sector Geometric Artwork */}
                <div className="my-8 aspect-[14/10] w-full border border-white/10 bg-charcoal p-3">
                  <SectorArtwork index={activeIndex} />
                </div>

                <div>
                  <h4 className="font-display text-3xl font-bold tracking-tight text-ivory">
                    {activeIndustry.title}
                  </h4>
                  <p className="mt-3 text-base leading-7 text-ivory/75">
                    {activeIndustry.description}
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5">
                    {industries.map((item, idx) => (
                      <button
                        key={item.title}
                        type="button"
                        aria-label={`View ${item.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 transition-all duration-300 ${
                          activeIndex === idx
                            ? 'w-10 bg-orange'
                            : 'w-4 bg-white/25 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
