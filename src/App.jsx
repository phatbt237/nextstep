import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import SurveyPage from './pages/SurveyPage'
import ResultsPage from './pages/ResultsPage'
import SimulationPage from './pages/SimulationPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/khao-sat" element={<SurveyPage />} />
          <Route path="/ket-qua/:resultId" element={<ResultsPage />} />
          <Route path="/mo-phong/:careerId" element={<SimulationPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
