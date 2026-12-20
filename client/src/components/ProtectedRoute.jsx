import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const role = typeof user.role === 'string' ? user.role.trim().toLowerCase() : '';
  const hasAccess = !allowedRoles || allowedRoles.some((allowedRole) => role === allowedRole.toLowerCase());

  if (!hasAccess) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default ProtectedRoute;
