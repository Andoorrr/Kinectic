import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import SedesPage from './pages/SedesPage'
import ProgramasPage from './pages/ProgramasPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/sedes" element={<SedesPage />} />
        <Route path="/programas" element={<ProgramasPage />} />
      </Routes>
    </BrowserRouter>
  )
}