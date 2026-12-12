import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({ children, roles }) {
  const { user, token } = useAuth();
  const location = useLocation();
  if (!token || !user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) {
    const redirect = user.role === "ADMIN" ? "/admin" : user.role === "WORKER" ? "/worker" : "/dashboard";
    return <Navigate to={redirect} replace />;
  }
  return children;
}

export function PublicRoute({ children }) {
  const { user } = useAuth();
  if (user) {
    const redirect = user.role === "ADMIN" ? "/admin" : user.role === "WORKER" ? "/worker" : "/dashboard";
    return <Navigate to={redirect} replace />;
  }
  return children;
}
