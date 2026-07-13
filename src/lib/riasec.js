// Logic tính điểm RIASEC và gợi ý ngành nghề phù hợp.
// Toàn bộ hàm ở đây thuần tính toán (không gọi API) để dễ test độc lập.

export const RIASEC_GROUPS = [
  'realistic',
  'investigative',
  'artistic',
  'social',
  'enterprising',
  'conventional',
]

export const GROUP_LABELS = {
  realistic: 'Kỹ thuật - Thực tế',
  investigative: 'Nghiên cứu - Phân tích',
  artistic: 'Nghệ thuật - Sáng tạo',
  social: 'Xã hội - Hỗ trợ',
  enterprising: 'Quản lý - Kinh doanh',
  conventional: 'Tổ chức - Quy củ',
}

export const GROUP_SHORT_LABELS = {
  realistic: 'Thực tế',
  investigative: 'Nghiên cứu',
  artistic: 'Nghệ thuật',
  social: 'Xã hội',
  enterprising: 'Kinh doanh',
  conventional: 'Quy củ',
}

const LETTER_TO_GROUP = {
  R: 'realistic',
  I: 'investigative',
  A: 'artistic',
  S: 'social',
  E: 'enterprising',
  C: 'conventional',
}

/**
 * Tính điểm 6 nhóm RIASEC (thang 0-100) từ câu trả lời trắc nghiệm.
 * answers: { [questionId]: 1..5 }
 * questions: mảng câu hỏi có { id, group }
 */
export function computeRiasecScores(answers, questions) {
  const sums = Object.fromEntries(RIASEC_GROUPS.map((g) => [g, 0]))
  const counts = Object.fromEntries(RIASEC_GROUPS.map((g) => [g, 0]))

  for (const q of questions) {
    const value = answers[q.id]
    if (!value) continue
    sums[q.group] += value
    counts[q.group] += 1
  }

  const scores = {}
  for (const group of RIASEC_GROUPS) {
    const maxPossible = counts[group] * 5
    scores[group] = maxPossible > 0 ? Math.round((sums[group] / maxPossible) * 100) : 0
  }
  return scores
}

/** Trả về danh sách nhóm RIASEC sắp xếp giảm dần theo điểm số. */
export function getTopGroups(scores, n = 3) {
  return [...RIASEC_GROUPS].sort((a, b) => scores[b] - scores[a]).slice(0, n)
}

/** Mã Holland Code 3 ký tự, vd: "IRC" */
export function getHollandCode(scores) {
  return getTopGroups(scores, 3)
    .map((g) => g[0].toUpperCase())
    .join('')
}

/** Tính % phù hợp giữa hồ sơ điểm của học sinh và mã RIASEC của 1 ngành nghề. */
function matchPercentForCareer(scores, riasecCode) {
  const weights = [3, 2, 1]
  const letters = riasecCode.split('').slice(0, 3)
  let weightedSum = 0
  let totalWeight = 0

  letters.forEach((letter, i) => {
    const group = LETTER_TO_GROUP[letter]
    if (!group) return
    const w = weights[i] ?? 1
    weightedSum += (scores[group] / 100) * w
    totalWeight += w
  })

  if (totalWeight === 0) return 0
  return Math.round((weightedSum / totalWeight) * 100)
}

/** Sinh câu giải thích kiểu "AI-generated" dựa trên nhóm tính cách nổi trội. */
function buildReason(career, topGroups, scores) {
  const strongestGroup = topGroups[0]
  const matchedLetters = career.riasec_code
    .split('')
    .map((l) => LETTER_TO_GROUP[l])
    .filter(Boolean)
  const overlap = matchedLetters.find((g) => g === strongestGroup) || matchedLetters[0]
  const label = GROUP_LABELS[overlap] ?? ''
  return `Điểm ${label} (${scores[overlap]}/100) của bạn khá tương đồng với đặc điểm công việc "${career.name}", đặc biệt ở các kỹ năng: ${career.skills.slice(0, 2).join(', ')}.`
}

/**
 * Gợi ý top N ngành nghề phù hợp nhất với hồ sơ điểm RIASEC.
 * Trả về mảng { ...career, match_percent, reason }
 */
export function matchCareers(scores, careers, topN = 5) {
  const topGroups = getTopGroups(scores, 3)
  return careers
    .map((career) => ({
      ...career,
      match_percent: matchPercentForCareer(scores, career.riasec_code),
      reason: buildReason(career, topGroups, scores),
    }))
    .sort((a, b) => b.match_percent - a.match_percent)
    .slice(0, topN)
}
