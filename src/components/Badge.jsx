const RIASEC_COLOR_VARS = {
  realistic: 'var(--realistic)',
  investigative: 'var(--investigative)',
  artistic: 'var(--artistic)',
  social: 'var(--social)',
  enterprising: 'var(--enterprising)',
  conventional: 'var(--conventional)',
}

export default function Badge({ children, group, className = '' }) {
  const color = group ? RIASEC_COLOR_VARS[group] : 'var(--primary-500)'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${className}`}
      style={{ backgroundColor: `${color}1A`, color }}
    >
      {group && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />}
      {children}
    </span>
  )
}
