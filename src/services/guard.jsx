import { Navigate, useLocation } from "react-router-dom";
import { apiService } from "./api";

export const CustomerRoute = ({ element }) => {
  const location = useLocation();

  if (!apiService.isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return apiService.isCustomer() ? (
    element
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

export const AdminRoute = ({ element }) => {
  const location = useLocation();

  if (!apiService.isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return apiService.isAdmin() ? (
    element
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};
