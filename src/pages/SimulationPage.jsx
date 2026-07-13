import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import HexIcon from '../components/HexIcon'
import useScrollReveal from '../hooks/useScrollReveal'
import { getCareerById, getSimulationByCareerId } from '../lib/dataService'

function QuizBlock({ quiz }) {
  const [selected, setSelected] = useState(null)

  return (
    <div className="mt-4 rounded-control bg-primary-50 p-4">
      <p className="text-sm font-medium text-primary-900 mb-3">🤔 {quiz.question}</p>
      <div className="space-y-2">
        {quiz.options.map((option, i) => {
          const isSelected = selected === i
          const isCorrect = i === quiz.correctIndex
          const showState = selected !== null
          return (
            <button
              key={option}
              type="button"
              onClick={() => setSelected(i)}
              disabled={selected !== null}
              className={`w-full rounded-control border px-3 py-2 text-left text-sm transition-colors ${
                showState && isCorrect
                  ? 'border-green-400 bg-green-50 text-green-800'
                  : showState && isSelected && !isCorrect
                  ? 'border-red-300 bg-red-50 text-red-700'
                  : 'border-border bg-surface hover:border-primary-300'
              } disabled:cursor-default`}
            >
              {option}
            </button>
          )
        })}
      </div>
      {selected !== null && (
        <p className="mt-3 text-xs text-text-muted leading-relaxed fade-in-up">
          <span className="font-medium text-primary-700">Giải thích: </span>
          {quiz.explanation}
        </p>
      )}
    </div>
  )
}

export default function SimulationPage() {
  const { careerId } = useParams()
  const [simulation, setSimulation] = useState(null)
  const [career, setCareer] = useState(null)
  const [status, setStatus] = useState('loading')
  const containerRef = useScrollReveal([simulation])

  useEffect(() => {
    setStatus('loading')
    Promise.all([getSimulationByCareerId(careerId), getCareerById(careerId)]).then(([sim, car]) => {
      setSimulation(sim)
      setCareer(car)
      setStatus(sim ? 'ready' : 'not-found')
    })
  }, [careerId])

  if (status === 'loading') {
    return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-text-muted">Đang tải mô phỏng...</div>
  }

  if (status === 'not-found') {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-text-muted mb-4">Ngành nghề này chưa có mô phỏng chi tiết.</p>
        <Button as={Link} to="/khao-sat">
          Làm khảo sát để xem gợi ý khác
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6" ref={containerRef}>
      <div className="text-center mb-10 reveal">
        <div className="flex justify-center mb-3">
          <HexIcon size={40} />
        </div>
        <Badge>Mô phỏng một ngày làm việc</Badge>
        <h1 className="font-heading mt-3 text-2xl sm:text-3xl font-semibold">{simulation.career_name}</h1>
        <p className="mt-2 text-sm text-text-muted max-w-xl mx-auto">{simulation.cover_note}</p>
      </div>

      <div className="relative border-l-2 border-primary-100 ml-3 pl-8 space-y-10">
        {simulation.timeline.map((item, i) => (
          <div key={item.time} className="reveal relative" style={{ transitionDelay: `${Math.min(i, 4) * 60}ms` }}>
            <span className="absolute -left-[41px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white text-[11px] font-semibold shadow-card">
              {item.time.split(':')[0]}h
            </span>
            <Card hover={false}>
              <p className="text-xs font-medium text-primary-700 mb-1">{item.time}</p>
              <h3 className="font-heading text-base font-medium">{item.title}</h3>
              <p className="mt-1.5 text-sm text-text-muted leading-relaxed">{item.description}</p>
              {item.quiz && <QuizBlock quiz={item.quiz} />}
            </Card>
          </div>
        ))}
      </div>

      {career && (
        <Card hover={false} className="mt-10 reveal">
          <p className="font-heading text-sm font-semibold mb-2">Thông tin nhanh về {career.name}</p>
          <p className="text-sm text-text-muted mb-3">💰 Mức lương tham khảo: {career.salary_range}</p>
          <div className="flex flex-wrap gap-1.5">
            {career.skills.map((s) => (
              <span key={s} className="text-[11px] rounded-full bg-primary-50 text-primary-700 px-2.5 py-1">
                {s}
              </span>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-3 reveal">
        <Button as={Link} to="/khao-sat" variant="ghost">
          Làm khảo sát để xem thêm gợi ý
        </Button>
        <Button as={Link} to="/dashboard" variant="primary">
          Đánh giá trải nghiệm này
        </Button>
      </div>
    </div>
  )
}
