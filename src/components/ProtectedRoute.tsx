import { Navigate, Outlet } from "react-router-dom";

// interface ProtectedRouteProps {
//   children: React.ReactNode;
// }
// { children }: ProtectedRouteProps

const ProtectedRoute = () => {
  const isAuth = localStorage.getItem("token");
  return isAuth ? <Outlet /> : <Navigate to="/sign-in" />;
};

export default ProtectedRoute;
