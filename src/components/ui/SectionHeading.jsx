export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  inverted = false,
  onOrange = false,
  className = '',
}) {
  const eyebrowColor = onOrange
    ? 'text-charcoal'
    : inverted
      ? 'text-orange'
      : 'text-orange'

  const textColor = onOrange
    ? 'text-charcoal'
    : inverted
      ? 'text-ivory'
      : 'text-charcoal'

  const descColor = onOrange
    ? 'text-charcoal/80'
    : inverted
      ? 'text-ivory/70'
      : 'text-muted'

  const ruleColor = onOrange
    ? 'bg-charcoal'
    : inverted
      ? 'bg-orange'
      : 'bg-charcoal'

  return (
    <div className={className}>
      {(index || eyebrow) && (
        <div className="mb-6 flex items-center gap-4">
          {index && (
            <span
              className={`font-display text-xs font-bold tabular-nums tracking-[0.2em] ${textColor}`}
            >
              [{index}]
            </span>
          )}
          <span className={`h-px w-8 ${ruleColor}`} aria-hidden="true" />
          {eyebrow && (
            <p
              className={`font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] ${eyebrowColor}`}
            >
              {eyebrow}
            </p>
          )}
        </div>
      )}
      <h2
        className={`font-display text-balance text-4xl font-bold tracking-[-0.035em] leading-[0.98] sm:text-5xl lg:text-6xl ${textColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-6 max-w-2xl text-base leading-7 sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  )
}
