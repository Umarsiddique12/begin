export default function Button({
  children,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseClasses =
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2'

  const variants = {
    primary:
      'bg-brand-600 text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] hover:-translate-y-0.5 hover:bg-brand-700',
    secondary:
      'border border-slate-200 bg-white text-slate-800 shadow-sm hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700',
    ghost:
      'text-slate-700 hover:bg-brand-50 hover:text-brand-700',
  }

  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
