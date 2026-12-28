import { siteConfig } from '../../config/siteConfig'

export default function Logo({ light = false, invertedOrange = false }) {
  const markBg = invertedOrange
    ? 'bg-charcoal text-orange'
    : 'bg-orange text-charcoal'
  const textColor = light ? 'text-ivory' : 'text-charcoal'
  const subColor = light ? 'text-ivory/60' : 'text-charcoal/55'

  return (
    <span className="group inline-flex items-center gap-3">
      <span
        className={`relative grid h-10 w-10 shrink-0 place-items-center font-display text-sm font-bold tracking-tight transition-transform duration-300 group-hover:rotate-6 ${markBg}`}
        aria-hidden="true"
      >
        {siteConfig.brand.mark}
        <span
          className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 ${
            light ? 'bg-ivory' : 'bg-charcoal'
          }`}
        />
      </span>
      <span className="flex flex-col text-left leading-none">
        <span
          className={`font-display text-sm font-bold uppercase tracking-[0.14em] ${textColor}`}
        >
          {siteConfig.brand.name}
        </span>
        <span
          className={`mt-1 text-[0.5625rem] font-semibold uppercase tracking-[0.22em] ${subColor}`}
        >
          {siteConfig.brand.tagline}
        </span>
      </span>
    </span>
  )
}
