const OPTIONS = [
  { value: 1, label: 'Rất không đúng' },
  { value: 2, label: 'Không đúng' },
  { value: 3, label: 'Bình thường' },
  { value: 4, label: 'Đúng' },
  { value: 5, label: 'Rất đúng' },
]

export default function LikertQuestion({ question, value, onChange, index }) {
  return (
    <div className="py-5 border-b border-border last:border-b-0">
      <p className="text-sm sm:text-base font-medium text-text-main mb-4">
        <span className="text-primary-500 mr-1.5">{index}.</span>
        {question.text}
      </p>
      <div className="grid grid-cols-5 gap-2">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(question.id, opt.value)}
            className={`flex flex-col items-center gap-1.5 rounded-control border py-2.5 px-1 text-center transition-all ${
              value === opt.value
                ? 'border-primary-500 bg-primary-50 text-primary-700'
                : 'border-border text-text-muted hover:border-primary-300'
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full border-2 ${
                value === opt.value ? 'border-primary-500 bg-primary-500' : 'border-border'
              }`}
            />
            <span className="hidden text-[11px] leading-tight sm:block">{opt.label}</span>
            <span className="text-[11px] font-medium sm:hidden">{opt.value}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
