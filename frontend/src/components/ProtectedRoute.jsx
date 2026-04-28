import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { useEffect } from 'react';

export default function ProtectedRoute({ adminOnly = false }) {
  const { user, token, isLoading, fetchUser } = useAuthStore();

  useEffect(() => {
    if (token && !user && !isLoading) {
      fetchUser();
    }
  }, [token, user, isLoading, fetchUser]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Admin check
  if (adminOnly && user?.role?.name !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
