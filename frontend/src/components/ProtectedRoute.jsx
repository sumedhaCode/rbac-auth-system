import { Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard";

function ProtectedRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return <Dashboard />;
}

export default ProtectedRoute;