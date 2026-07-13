import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import RiasecRadarChart from '../components/RiasecRadarChart'
import {
  getCareers,
  getSampleResultById,
  getSimulations,
  getSurveyHistory,
} from '../lib/dataService'
import { GROUP_LABELS, GROUP_SHORT_LABELS, RIASEC_GROUPS, getTopGroups } from '../lib/riasec'

function buildSummary(scores) {
  const [top1, top2] = getTopGroups(scores, 2)
  return `Bạn thuộc nhóm tính cách ${GROUP_LABELS[top1]} - ${GROUP_LABELS[top2]}. Đây là nền tảng để AI gợi ý những ngành nghề có mức độ tương thích cao nhất với bạn.`
}

async function loadResult(resultId, stateResult) {
  if (resultId.startsWith('sample-')) {
    const sample = await getSampleResultById(resultId)
    if (!sample) return null
    const careers = await getCareers()
    const topCareers = sample.top_careers.map((tc) => {
      const career = careers.find((c) => c.id === tc.career_id)
      return { ...career, match_percent: tc.match_percent, reason: tc.reason }
    })
    return { scores: sample.scores, topCareers, summary: sample.summary_text, label: sample.label }
  }

  const entry = stateResult ?? (await getSurveyHistory()).find((h) => h.id === resultId)
  if (!entry) return null
  return { scores: entry.scores, topCareers: entry.topCareers, summary: buildSummary(entry.scores), label: null }
}

export default function ResultsPage() {
  const { resultId } = useParams()
  const location = useLocation()
  const [result, setResult] = useState(null)
  const [availableSimulations, setAvailableSimulations] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    setStatus('loading')
    Promise.all([loadResult(resultId, location.state?.result), getSimulations()]).then(
      ([res, sims]) => {
        setResult(res)
        setAvailableSimulations(sims.map((s) => s.career_id))
        setStatus(res ? 'ready' : 'not-found')
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultId])

  if (status === 'loading') {
    return <div className="mx-auto max-w-4xl px-4 py-20 text-center text-text-muted">Đang tổng hợp kết quả...</div>
  }

  if (status === 'not-found') {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-text-muted mb-4">Không tìm thấy kết quả này.</p>
        <Button as={Link} to="/khao-sat">
          Làm khảo sát ngay
        </Button>
      </div>
    )
  }

  const { scores, topCareers, summary, label } = result

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 fade-in-up">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Badge>Kết quả trắc nghiệm RIASEC</Badge>
        <h1 className="font-heading mt-3 text-2xl sm:text-3xl font-semibold">
          {label ?? 'Hồ sơ tính cách nghề nghiệp của bạn'}
        </h1>
        <p className="mt-3 text-sm text-text-muted leading-relaxed">{summary}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5 mb-12">
        <Card className="lg:col-span-3" hover={false}>
          <RiasecRadarChart scores={scores} height={360} />
        </Card>
        <Card className="lg:col-span-2" hover={false}>
          <p className="font-heading text-sm font-semibold mb-4">Chi tiết điểm số</p>
          <div className="space-y-3">
            {RIASEC_GROUPS.map((group) => (
              <div key={group}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-text-main">{GROUP_SHORT_LABELS[group]}</span>
                  <span className="text-text-muted">{scores[group]}/100</span>
                </div>
                <div className="h-1.5 rounded-full bg-primary-50 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${scores[group]}%`, backgroundColor: `var(--${group})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <h2 className="font-heading text-xl font-semibold mb-4">Ngành nghề phù hợp với bạn</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {topCareers.map((career) => {
          const hasSimulation = availableSimulations.includes(career.id)
          return (
            <Card key={career.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-lg font-medium">{career.name}</h3>
                  <Badge className="mt-1.5">{career.riasec_code}</Badge>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-heading text-2xl font-semibold text-primary-500">{career.match_percent}%</p>
                  <p className="text-[11px] text-text-muted">phù hợp</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-text-muted leading-relaxed">{career.reason}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {career.skills?.slice(0, 3).map((s) => (
                  <span key={s} className="text-[11px] rounded-full bg-primary-50 text-primary-700 px-2.5 py-1">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-text-muted">💰 {career.salary_range}</p>
              {hasSimulation ? (
                <Button as={Link} to={`/mo-phong/${career.id}`} variant="outline" className="mt-4 w-full">
                  Xem mô phỏng một ngày làm việc
                </Button>
              ) : (
                <p className="mt-4 text-xs text-text-muted italic">Mô phỏng chi tiết đang được cập nhật</p>
              )}
            </Card>
          )
        })}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button as={Link} to="/khao-sat" variant="ghost">
          Làm lại khảo sát
        </Button>
        <Button as={Link} to="/dashboard" variant="primary">
          Xem Dashboard của tôi
        </Button>
      </div>
    </div>
  )
}
