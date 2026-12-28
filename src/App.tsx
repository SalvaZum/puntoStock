import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './services/firebase.ts'
import { lazy, Suspense } from 'react'
import { Toaster } from 'sonner'
import { Home } from './pages/Home.tsx'
import './App.css'

const LazyLogin = lazy(() => import('./pages/Login.tsx'))
const LazyDashboard = lazy(() => import('./pages/Dashboard.tsx'))
const LazyProductsPage = lazy(() => import('./pages/ProductsPage.tsx'))
const LazyMovesPage = lazy(() => import('./pages/MovesPage.tsx'))

function App() {
  const { user, isLoading } = useAuth()

  if (isLoading) return null;
  return(
    <>
      <Toaster richColors expand position='bottom-right' />
      <BrowserRouter>
        <Suspense fallback={<div className="p-6 text-sm text-gray-500">Cargando...</div>}>
          <Routes>
            <Route path='/' element={<LazyLogin />} />
            
            <Route path='/dashboard' element={ user ? <LazyDashboard /> : <Navigate to='/' replace /> }>
              <Route index element={<Home />} />
              <Route path='products' element={<LazyProductsPage />} />
              <Route path='moves' element={<LazyMovesPage />} />
            </Route>
          
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  )
}

export default App
