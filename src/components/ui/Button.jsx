export default function Button({
  children,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseClasses =
    'group relative inline-flex min-h-13 items-center justify-center gap-3 overflow-hidden px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2'

  const variants = {
    primary:
      'bg-charcoal text-ivory hover:text-charcoal before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-orange before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100',
    orange:
      'bg-orange text-charcoal hover:text-ivory before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-charcoal before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100',
    ivory:
      'bg-ivory text-charcoal hover:text-charcoal before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-orange before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100',
    secondary:
      'border border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-ivory',
    'outline-light':
      'border border-ivory/40 bg-transparent text-ivory hover:border-orange hover:bg-orange hover:text-charcoal',
    ghost:
      'text-charcoal hover:text-orange px-0 min-h-0 py-1',
  }

  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${className}`

  const content = (
    <span className="relative z-10 inline-flex items-center gap-3">
      {children}
    </span>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
