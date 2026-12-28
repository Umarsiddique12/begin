import { siteConfig } from '../../config/siteConfig'

export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl text-sm font-bold ${
          light ? 'bg-white text-brand-700' : 'bg-brand-600 text-white'
        }`}
        aria-hidden="true"
      >
        {siteConfig.brand.mark}
      </span>
      <span className="flex flex-col text-left">
        <span
          className={`text-sm font-bold tracking-tight ${
            light ? 'text-white' : 'text-slate-950'
          }`}
        >
          {siteConfig.brand.name}
        </span>
        <span
          className={`text-[0.625rem] font-medium uppercase tracking-[0.16em] ${
            light ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          {siteConfig.brand.tagline}
        </span>
      </span>
    </span>
  )
}
