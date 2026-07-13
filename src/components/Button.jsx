const VARIANTS = {
  primary: 'bg-primary-500 text-white hover:bg-primary-700 shadow-sm',
  outline: 'bg-transparent text-primary-700 border border-primary-300 hover:bg-primary-50',
  ghost: 'bg-transparent text-text-muted hover:bg-primary-50 hover:text-primary-700',
  accent: 'bg-accent-400 text-white hover:bg-accent-600 shadow-sm',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-control px-5 py-2.5 font-medium text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
