
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const userRoles = user.roles || [];

  if (!allowedRoles.some((role) => userRoles.includes(role))) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
