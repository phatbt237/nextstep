// Data-fetching layer: tách riêng khỏi UI để sau này chỉ cần thay nội dung
// các hàm dưới đây bằng lời gọi API thật (fetch/axios) mà không phải sửa component.

import questionsData from '../data/questions.json'
import careersData from '../data/careers.json'
import simulationsData from '../data/simulations.json'
import sampleResultsData from '../data/sampleResults.json'

const HISTORY_KEY = 'hn_survey_history'
const FEEDBACK_KEY = 'hn_feedback'

// Mock user đã đăng nhập — sau này thay bằng dữ liệu từ auth thật.
export const MOCK_USER = {
  id: 'u-001',
  name: 'Nguyễn Minh Anh',
  grade: 'Lớp 11',
  school: 'THPT Nguyễn Huệ',
  avatar_seed: 'minh-anh',
}

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getQuestions() {
  await delay()
  return questionsData
}

export async function getCareers() {
  await delay()
  return careersData
}

export async function getCareerById(id) {
  await delay()
  return careersData.find((c) => c.id === id) ?? null
}

export async function getSimulations() {
  await delay()
  return simulationsData
}

export async function getSimulationByCareerId(careerId) {
  await delay()
  return simulationsData.find((s) => s.career_id === careerId) ?? null
}

export async function getSampleResults() {
  await delay()
  return sampleResultsData
}

export async function getSampleResultById(id) {
  await delay()
  return sampleResultsData.find((r) => r.id === id) ?? null
}

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

/** Lưu kết quả một lần làm khảo sát vào lịch sử (mock, lưu ở localStorage). */
export async function saveSurveyResult(result) {
  await delay(80)
  const history = readLocal(HISTORY_KEY, [])
  const entry = {
    id: `res-${Date.now()}`,
    date: new Date().toISOString(),
    ...result,
  }
  const updated = [entry, ...history]
  writeLocal(HISTORY_KEY, updated)
  return entry
}

export async function getSurveyHistory() {
  await delay(80)
  return readLocal(HISTORY_KEY, [])
}

/** Lưu form đánh giá mức độ hài lòng (phục vụ thực nghiệm đề tài nghiên cứu). */
export async function saveFeedback(feedback) {
  await delay(80)
  const all = readLocal(FEEDBACK_KEY, [])
  const entry = { id: `fb-${Date.now()}`, date: new Date().toISOString(), ...feedback }
  writeLocal(FEEDBACK_KEY, [entry, ...all])
  return entry
}

export async function getFeedbackHistory() {
  await delay(80)
  return readLocal(FEEDBACK_KEY, [])
}
