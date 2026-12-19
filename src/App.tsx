import { Login } from './pages/Login.tsx'
import { Dashboard } from './pages/Dashboard.tsx'
import { ProtectedRoute } from './components/ProtectedRoute.tsx'
import './App.css'


function App() {
  return(
    <>
      <ProtectedRoute fallback={<Login />}>
        <Dashboard />
      </ProtectedRoute>
    </>
  )
}

export default App
