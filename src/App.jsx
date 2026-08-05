import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user, isConnecting, connectWithX, disconnect } = useAuth()

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Landing onConnect={connectWithX} isConnecting={isConnecting} />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} onDisconnect={disconnect} /> : <Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
