export default function ProgressBar({ value, max, className = '' }) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div className={`w-full h-2 rounded-full bg-primary-100 overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{
          width: `${percent}%`,
          background: 'linear-gradient(90deg, var(--primary-300), var(--primary-500))',
        }}
      />
    </div>
  )
}
