export default function Card({ children, className = '', hover = true, as: Component = 'div', ...props }) {
  return (
    <Component
      className={`bg-surface border border-border rounded-card p-6 transition-all duration-300 ${
        hover ? 'hover:shadow-card hover:-translate-y-0.5' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
