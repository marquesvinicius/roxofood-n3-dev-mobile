import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redireciona para login, mas salva de onde a pessoa veio para voltar depois
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

