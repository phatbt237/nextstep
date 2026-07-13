import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import HexIcon from '../components/HexIcon'
import RiasecRadarChart from '../components/RiasecRadarChart'

const DEMO_SCORES = {
  realistic: 55,
  investigative: 85,
  artistic: 45,
  social: 40,
  enterprising: 60,
  conventional: 50,
}

const FEATURES = [
  {
    title: 'Trắc nghiệm RIASEC khoa học',
    description: 'Bộ câu hỏi dựa trên mô hình Holland Code, giúp khám phá xu hướng tính cách nghề nghiệp của bạn chỉ trong 10-15 phút.',
  },
  {
    title: 'AI gợi ý ngành nghề phù hợp',
    description: 'Phân tích kết quả và đề xuất top ngành nghề phù hợp nhất kèm lý do cụ thể, dễ hiểu.',
  },
  {
    title: 'Mô phỏng "một ngày làm việc"',
    description: 'Trải nghiệm timeline công việc thực tế theo giờ của từng ngành nghề trước khi quyết định lựa chọn.',
  },
]

const TIMELINE_PREVIEW = [
  { time: '08:30', title: 'Daily stand-up cùng team' },
  { time: '11:00', title: 'Code review tính năng mới' },
  { time: '15:30', title: 'Trao đổi với Product Manager' },
]

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge>Đề tài nghiên cứu khoa học</Badge>
            <h1 className="font-heading mt-4 text-4xl font-semibold leading-tight text-text-main sm:text-[40px]">
              Nền tảng hướng nghiệp thông minh ứng dụng <span className="text-primary-500">Trí tuệ nhân tạo</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              Hỗ trợ học sinh THPT khám phá bản thân qua trắc nghiệm RIASEC, nhận gợi ý ngành nghề phù hợp từ AI,
              và đặc biệt — <strong className="text-text-main">trải nghiệm mô phỏng một ngày làm việc thực tế</strong> trước khi chọn ngành.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={Link} to="/khao-sat" variant="primary">
                Bắt đầu khảo sát
              </Button>
              <Button as={Link} to="/ket-qua/sample-ir" variant="outline">
                Xem kết quả mẫu
              </Button>
            </div>
            <div className="mt-10 flex gap-8">
              <div>
                <p className="font-heading text-2xl font-semibold text-primary-700">2.400+</p>
                <p className="text-xs text-text-muted">Học sinh đã trải nghiệm</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-semibold text-primary-700">36</p>
                <p className="text-xs text-text-muted">Ngành nghề trong hệ thống</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-semibold text-primary-700">92%</p>
                <p className="text-xs text-text-muted">Học sinh thấy hữu ích</p>
              </div>
            </div>
          </div>

          <Card className="relative overflow-visible" hover={false}>
            <div className="absolute -top-4 -right-4">
              <HexIcon size={44} />
            </div>
            <p className="font-heading text-sm font-semibold text-text-main">Hồ sơ RIASEC minh họa</p>
            <p className="text-xs text-text-muted mb-2">Kết quả sẽ được cá nhân hóa sau khi bạn hoàn thành khảo sát</p>
            <RiasecRadarChart scores={DEMO_SCORES} height={280} />
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title}>
              <HexIcon size={28} />
              <h3 className="font-heading mt-3 text-lg font-medium">{f.title}</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">{f.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Simulation teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge group="investigative">Tính năng nổi bật</Badge>
            <h2 className="font-heading mt-3 text-2xl font-semibold sm:text-[28px]">
              Đừng chỉ đọc mô tả ngành nghề — hãy "sống thử" một ngày làm việc
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Với mỗi ngành nghề gợi ý, bạn có thể xem timeline công việc thực tế theo từng mốc giờ, kèm các câu hỏi
              tình huống giúp bạn hình dung rõ hơn liệu công việc đó có thực sự phù hợp với mình.
            </p>
            <Button as={Link} to="/mo-phong/software-engineer" variant="primary" className="mt-6">
              Trải nghiệm mô phỏng mẫu
            </Button>
          </div>

          <Card hover={false}>
            <p className="font-heading text-sm font-semibold mb-4">Kỹ sư Phần mềm — hôm nay của bạn</p>
            <div className="space-y-4 border-l-2 border-primary-100 pl-4">
              {TIMELINE_PREVIEW.map((item) => (
                <div key={item.time} className="relative">
                  <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-primary-500" />
                  <p className="text-xs font-medium text-primary-700">{item.time}</p>
                  <p className="text-sm text-text-main">{item.title}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
