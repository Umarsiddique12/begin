export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={`max-w-3xl ${isCentered ? 'mx-auto text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <p
          className={`mb-4 text-xs font-bold uppercase tracking-[0.22em] ${
            inverted ? 'text-brand-300' : 'text-brand-600'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${
          inverted ? 'text-white' : 'text-slate-950'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg sm:leading-8 ${
            inverted ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
