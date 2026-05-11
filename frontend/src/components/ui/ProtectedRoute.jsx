// src/components/ui/ProtectedRoute.jsx
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-gray-300 border-t-[#E10600] rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-500 text-sm">Chargement...</p>
      </div>
    </div>
  )

  if (!isAuthenticated)
    return <Navigate to="/login" state={{ from: location.pathname }} replace />

  return children
}