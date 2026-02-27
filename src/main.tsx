import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { CompanyOnboarding } from './pages/auth/CompanyOnboarding'
import { DeclarantDashboard } from './pages/dashboard/DeclarantDashboard'



const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  },
  {
    path: '/onboarding/company',
    element: <CompanyOnboarding />
  },
  {
    path: '/',
    element: <ProtectedRoute><Navigate to="/dashboard" replace /></ProtectedRoute>
  },
  {
    path: '/dashboard',
    element: <ProtectedRoute><DeclarantDashboard /></ProtectedRoute>
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
