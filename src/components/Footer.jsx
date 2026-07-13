import HexIcon from './HexIcon'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <HexIcon size={22} />
          <span className="font-heading text-sm font-semibold text-primary-900">NextStep</span>
        </div>
        <p className="text-xs text-text-muted text-center">
          Sản phẩm demo phục vụ đề tài nghiên cứu khoa học · Dữ liệu mô phỏng, không thu thập thông tin thật.
        </p>
      </div>
    </footer>
  )
}
