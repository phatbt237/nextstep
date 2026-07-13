import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import { MOCK_USER, getSurveyHistory, saveFeedback } from '../lib/dataService'
import { GROUP_LABELS, getTopGroups } from '../lib/riasec'

const RATING_ITEMS = [
  { key: 'accuracy', label: 'Kết quả gợi ý ngành nghề chính xác, phù hợp với bạn' },
  { key: 'simulation_usefulness', label: 'Mô phỏng "một ngày làm việc" giúp bạn hình dung rõ hơn về ngành nghề' },
  { key: 'ease_of_use', label: 'Giao diện dễ sử dụng, thao tác thuận tiện' },
]

function RatingScale({ value, onChange }) {
  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          className={`h-9 w-9 rounded-full border text-sm font-medium transition-colors ${
            value >= n
              ? 'border-accent-400 bg-accent-400 text-white'
              : 'border-border text-text-muted hover:border-accent-400'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  )
}

function FeedbackForm() {
  const [ratings, setRatings] = useState({ accuracy: 0, simulation_usefulness: 0, ease_of_use: 0 })
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)

  const allRated = RATING_ITEMS.every((item) => ratings[item.key] > 0)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!allRated) return
    setSaving(true)
    await saveFeedback({ ratings, comment, user_id: MOCK_USER.id })
    setSaving(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Card hover={false} className="text-center py-10">
        <p className="font-heading text-lg font-medium text-primary-700">Cảm ơn bạn đã đánh giá!</p>
        <p className="mt-1 text-sm text-text-muted">Phản hồi của bạn giúp cải thiện đề tài nghiên cứu.</p>
        <Button variant="ghost" className="mt-4" onClick={() => setSubmitted(false)}>
          Gửi thêm phản hồi khác
        </Button>
      </Card>
    )
  }

  return (
    <Card hover={false}>
      <p className="font-heading text-base font-semibold mb-1">Đánh giá mức độ hài lòng</p>
      <p className="text-xs text-text-muted mb-5">Dữ liệu này phục vụ phần thực nghiệm của đề tài nghiên cứu.</p>
      <form onSubmit={handleSubmit} className="space-y-5">
        {RATING_ITEMS.map((item) => (
          <div key={item.key}>
            <p className="text-sm text-text-main mb-2">{item.label}</p>
            <RatingScale
              value={ratings[item.key]}
              onChange={(v) => setRatings((prev) => ({ ...prev, [item.key]: v }))}
            />
          </div>
        ))}
        <div>
          <label className="text-sm text-text-main mb-2 block" htmlFor="comment">
            Góp ý thêm (không bắt buộc)
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Bạn thấy điều gì hữu ích nhất hoặc cần cải thiện?"
            className="w-full rounded-control border border-border bg-surface p-3 text-sm outline-none focus:border-primary-500"
          />
        </div>
        <Button type="submit" variant="primary" disabled={!allRated || saving}>
          {saving ? 'Đang gửi...' : 'Gửi đánh giá'}
        </Button>
      </form>
    </Card>
  )
}

export default function DashboardPage() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSurveyHistory().then((h) => {
      setHistory(h)
      setLoading(false)
    })
  }, [])

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <Badge>Dashboard học sinh</Badge>
        <h1 className="font-heading mt-2 text-2xl font-semibold">Xin chào, {MOCK_USER.name} 👋</h1>
        <p className="text-sm text-text-muted mt-1">{MOCK_USER.school} · {MOCK_USER.grade}</p>
      </div>

      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold">Lịch sử khảo sát</h2>
          <Button as={Link} to="/khao-sat" variant="outline">
            + Làm khảo sát mới
          </Button>
        </div>

        {loading ? (
          <p className="text-sm text-text-muted">Đang tải...</p>
        ) : history.length === 0 ? (
          <Card hover={false} className="text-center py-10">
            <p className="text-text-muted text-sm">Bạn chưa làm khảo sát nào.</p>
            <Button as={Link} to="/khao-sat" variant="primary" className="mt-4">
              Bắt đầu khảo sát đầu tiên
            </Button>
          </Card>
        ) : (
          <div className="space-y-3">
            {history.map((entry) => {
              const topGroups = getTopGroups(entry.scores, 2)
              const topCareer = entry.topCareers?.[0]
              return (
                <Card key={entry.id} hover={false} className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-text-main">
                      {new Date(entry.date).toLocaleString('vi-VN')}
                    </p>
                    <p className="text-xs text-text-muted mt-1">
                      Nhóm nổi trội: {topGroups.map((g) => GROUP_LABELS[g]).join(' - ')}
                    </p>
                    {topCareer && (
                      <p className="text-xs text-primary-700 mt-1">
                        Gợi ý hàng đầu: {topCareer.name} ({topCareer.match_percent}%)
                      </p>
                    )}
                  </div>
                  <Button as={Link} to={`/ket-qua/${entry.id}`} state={{ result: entry }} variant="ghost">
                    Xem chi tiết →
                  </Button>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      <FeedbackForm />
    </div>
  )
}
