// src/components/RedirectIfLoggedIn.jsx
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const PublicRoutes = ({ children }) => {
  const { token } = useSelector((state) => state.auth);

  if (token) return <Navigate to="/" replace />;
  return children;
};

export default PublicRoutes;
