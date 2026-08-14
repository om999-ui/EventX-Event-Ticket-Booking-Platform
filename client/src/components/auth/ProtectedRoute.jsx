import { Navigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

function ProtectedRoute({ children, roles = [] }) {
  const { user, isAuthenticated } = useAuth()

  // Not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Role restriction
  if (
    roles.length > 0 &&
    !roles.includes(user?.role)
  ) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute