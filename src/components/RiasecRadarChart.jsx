import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { GROUP_SHORT_LABELS } from '../lib/riasec'

const GROUP_COLORS = {
  realistic: '#5936A8',
  investigative: '#7C5CD9',
  artistic: '#B8A3EC',
  social: '#F5A742',
  enterprising: '#E8896B',
  conventional: '#6B647F',
}

function ColoredTick({ x, y, payload, textAnchor }) {
  const color = GROUP_COLORS[payload.value] ?? '#6B647F'
  return (
    <text x={x} y={y} textAnchor={textAnchor} fill={color} fontSize={13} fontWeight={600}>
      {GROUP_SHORT_LABELS[payload.value] ?? payload.value}
    </text>
  )
}

function ColoredDot({ cx, cy, payload }) {
  const color = GROUP_COLORS[payload.group] ?? '#7C5CD9'
  return <circle cx={cx} cy={cy} r={5} fill={color} stroke="#fff" strokeWidth={2} />
}

/** scores: { realistic, investigative, artistic, social, enterprising, conventional } */
export default function RiasecRadarChart({ scores, height = 340 }) {
  const data = Object.entries(scores).map(([group, value]) => ({ group, value }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="62%" margin={{ top: 24, right: 34, bottom: 24, left: 34 }}>
        <PolarGrid stroke="#E5E1EE" />
        <PolarAngleAxis dataKey="group" tick={<ColoredTick />} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B647F' }} tickCount={5} />
        <Radar
          name="Điểm RIASEC"
          dataKey="value"
          stroke="#7C5CD9"
          fill="#7C5CD9"
          fillOpacity={0.25}
          dot={<ColoredDot />}
          isAnimationActive={false}
        />
        <Tooltip
          formatter={(value, _name, item) => [`${value}/100`, GROUP_SHORT_LABELS[item.payload.group]]}
          contentStyle={{ borderRadius: 12, border: '1px solid #E5E1EE', fontSize: 13 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
