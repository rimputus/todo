import { Outlet, Navigate } from 'react-router-dom'
import { useUser } from '../context/useUser'

export default function ProtectedRoute() {
  const { user } = useUser()
  if (!user || !user.id) return <Navigate to="/signin" replace />
  return <Outlet />
}
