
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

function ProtectedRoute({ children, allowedRoles }) {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const userRoles = user.roles || [];

  if (!allowedRoles.some((role) => userRoles.includes(role))) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      
<div className="page-navigation">
  <button
    type="button"
    onClick={() => {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/", { replace: true });
      }
    }}
    title="Go Back"
  >
    <ArrowLeft size={20} />
    Back
  </button>

  <button
    type="button"
    onClick={() => navigate(1)}
    title="Go Forward"
  >
    Forward
    <ArrowRight size={20} />
  </button>
</div>


      {children}
    </>
  );
}

export default ProtectedRoute;
