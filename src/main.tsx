import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { CompanyOnboarding } from './pages/auth/CompanyOnboarding'
import { DeclarantDashboard } from './pages/dashboard/DeclarantDashboard'
import { DeclarationsList } from './pages/declarations/DeclarationsList'
import { DeclarationForm } from './pages/declarations/DeclarationForm'
import { CertificatesList } from './pages/certificates/CertificatesList'
import { CertificateForm } from './pages/certificates/CertificateForm'
import { TasksList } from './pages/tasks/TasksList'
import { TaskForm } from './pages/tasks/TaskForm'
import { DocumentsList } from './pages/documents/DocumentsList'
import { ClientsList } from './pages/clients/ClientsList'
import { ClientForm } from './pages/clients/ClientForm'
import { PartnersList } from './pages/partners/PartnersList'
import { EmployeesList } from './pages/employees/EmployeesList'
import { RequestsList } from './pages/requests/RequestsList'
import { Settings } from './pages/settings/Settings'
import { AdminLogin } from './pages/admin/AdminLogin'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { ManageCompanies } from './pages/admin/ManageCompanies'
import { ManageUsers } from './pages/admin/ManageUsers'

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
    path: '/declarations',
    element: <ProtectedRoute><DeclarationsList /></ProtectedRoute>
  },
  {
    path: '/declarations/new',
    element: <ProtectedRoute><DeclarationForm /></ProtectedRoute>
  },
  {
    path: '/certificates',
    element: <ProtectedRoute><CertificatesList /></ProtectedRoute>
  },
  {
    path: '/certificates/new',
    element: <ProtectedRoute><CertificateForm /></ProtectedRoute>
  },
  {
    path: '/tasks',
    element: <ProtectedRoute><TasksList /></ProtectedRoute>
  },
  {
    path: '/tasks/new',
    element: <ProtectedRoute><TaskForm /></ProtectedRoute>
  },
  {
    path: '/documents',
    element: <ProtectedRoute><DocumentsList /></ProtectedRoute>
  },
  {
    path: '/clients',
    element: <ProtectedRoute><ClientsList /></ProtectedRoute>
  },
  {
    path: '/clients/new',
    element: <ProtectedRoute><ClientForm /></ProtectedRoute>
  },
  {
    path: '/partners',
    element: <ProtectedRoute><PartnersList /></ProtectedRoute>
  },
  {
    path: '/employees',
    element: <ProtectedRoute><EmployeesList /></ProtectedRoute>
  },
  {
    path: '/requests',
    element: <ProtectedRoute><RequestsList /></ProtectedRoute>
  },
  {
    path: '/settings',
    element: <ProtectedRoute><Settings /></ProtectedRoute>
  },
  // Admin Routes
  {
    path: '/admin/login',
    element: <AdminLogin />
  },
  {
    path: '/admin',
    element: <ProtectedRoute><AdminDashboard /></ProtectedRoute>
  },
  {
    path: '/admin/companies',
    element: <ProtectedRoute><ManageCompanies /></ProtectedRoute>
  },
  {
    path: '/admin/users',
    element: <ProtectedRoute><ManageUsers /></ProtectedRoute>
  },
  {
    path: '/admin/requests',
    element: <ProtectedRoute><RequestsList /></ProtectedRoute>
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
