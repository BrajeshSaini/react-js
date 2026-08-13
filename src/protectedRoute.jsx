import { Navigate, Outlet } from 'react-router'
import { useSelector } from 'react-redux'

export const  ProtectedRoute =() => {
  const isAuthenticate = useSelector((state) => state.auth.isAuthenticate)
  console.log(isAuthenticate);
  
  return isAuthenticate ? <Outlet /> : <Navigate to="/login" replace />
}


