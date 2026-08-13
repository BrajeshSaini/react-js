// src/components/PublicRoute.jsx
import { Navigate, Outlet } from 'react-router'
import { useSelector } from 'react-redux'

export const PublicRoute =() => {
  const isAuthenticate = useSelector((state) => state.auth.isAuthenticate)

  return isAuthenticate ? <Navigate to="/" replace /> : <Outlet />
}

export default PublicRoute