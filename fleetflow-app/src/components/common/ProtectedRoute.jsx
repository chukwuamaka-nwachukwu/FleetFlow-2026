
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRoles }) {
  const savedUser =
    localStorage.getItem("fleetflowUser") ||
    sessionStorage.getItem("fleetflowUser");

  if (!savedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("fleetflowUser");
    localStorage.removeItem("fleetflowToken");
    sessionStorage.removeItem("fleetflowUser");
    sessionStorage.removeItem("fleetflowToken");

    return <Navigate to="/login" replace />;
  }

  if (!user?.role || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
