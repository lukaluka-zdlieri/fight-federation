import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import FightersList from './pages/FightersList'
import FighterDetail from './pages/FighterDetail'
import FighterForm from './pages/FighterForm'
import Login from './pages/Login'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/fighters" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/fighters" element={<FightersList />} />
          <Route path="/fighters/new" element={<FighterForm />} />
          <Route path="/fighters/:id" element={<FighterDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App