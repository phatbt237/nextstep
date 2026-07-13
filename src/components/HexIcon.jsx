// Signature element xuyên suốt sản phẩm: lục giác radar 6 trục RIASEC.
// Dùng làm logo, icon trang trí, lặp lại ở nhiều trang để tạo nhận diện thống nhất.
export default function HexIcon({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="50,4 91,27 91,73 50,96 9,73 9,27"
        stroke="var(--primary-500)"
        strokeWidth="4"
        fill="var(--primary-50)"
      />
      <polygon
        points="50,20 78,35 78,65 50,80 22,65 22,35"
        stroke="var(--primary-300)"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="50" cy="50" r="6" fill="var(--accent-400)" />
    </svg>
  )
}
