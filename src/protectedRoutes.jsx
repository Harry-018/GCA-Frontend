import { Navigate } from "react-router-dom";
import authStore from "./stores/authStore";

const protectedRoutes = ({ children, allowedRole }) => {
  const user = authStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.role !== allowedRole) {
    return <Navigate to="/notauth" replace />;
  }

  return children;
};

export default protectedRoutes;
