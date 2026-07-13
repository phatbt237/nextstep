import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import LikertQuestion from '../components/LikertQuestion'
import { getQuestions, getCareers, saveSurveyResult } from '../lib/dataService'
import { computeRiasecScores, matchCareers, getHollandCode } from '../lib/riasec'

const QUESTIONS_PER_STEP = 8

export default function SurveyPage() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getQuestions().then((qs) => {
      setQuestions(qs)
      setLoading(false)
    })
  }, [])

  const steps = useMemo(() => {
    const chunks = []
    for (let i = 0; i < questions.length; i += QUESTIONS_PER_STEP) {
      chunks.push(questions.slice(i, i + QUESTIONS_PER_STEP))
    }
    return chunks
  }, [questions])

  const totalSteps = steps.length
  const currentQuestions = steps[step] ?? []
  const answeredCount = Object.keys(answers).length
  const isStepComplete = currentQuestions.every((q) => answers[q.id])
  const isLastStep = step === totalSteps - 1

  function handleAnswer(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  async function handleNext() {
    if (!isStepComplete) return
    if (!isLastStep) {
      setStep((s) => s + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setSubmitting(true)
    const scores = computeRiasecScores(answers, questions)
    const careers = await getCareers()
    const topCareers = matchCareers(scores, careers, 5)
    const hollandCode = getHollandCode(scores)

    const entry = await saveSurveyResult({
      scores,
      hollandCode,
      topCareers,
      answeredCount: Object.keys(answers).length,
    })

    navigate(`/ket-qua/${entry.id}`, { state: { result: entry } })
  }

  function handleBack() {
    if (step === 0) return
    setStep((s) => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-text-muted">Đang tải câu hỏi...</div>
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-primary-700">
            Bước {step + 1}/{totalSteps}
          </p>
          <p className="text-xs text-text-muted">{answeredCount}/{questions.length} câu đã trả lời</p>
        </div>
        <ProgressBar value={answeredCount} max={questions.length} />
      </div>

      <Card key={step} hover={false} className="step-anim">
        <p className="text-xs text-text-muted mb-1">Hãy chọn mức độ đúng với bạn cho mỗi câu dưới đây</p>
        <div>
          {currentQuestions.map((q, i) => (
            <LikertQuestion
              key={q.id}
              question={q}
              value={answers[q.id]}
              onChange={handleAnswer}
              index={step * QUESTIONS_PER_STEP + i + 1}
            />
          ))}
        </div>
      </Card>

      <div className="mt-6 flex items-center justify-between">
        <Button variant="ghost" onClick={handleBack} disabled={step === 0}>
          ← Quay lại
        </Button>
        <Button variant="primary" onClick={handleNext} disabled={!isStepComplete || submitting}>
          {submitting ? 'Đang phân tích...' : isLastStep ? 'Xem kết quả' : 'Tiếp tục →'}
        </Button>
      </div>
    </div>
  )
}
