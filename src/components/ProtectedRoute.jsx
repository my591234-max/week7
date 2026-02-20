import { Navigate } from 'react-router-dom';

// Checks if the user is logged in
// If not logged in → redirect to /login
// If logged in → allow access to admin pages
export default function ProtectedRoute({ children }) {
  const token = document.cookie.includes('hexToken'); // or your token logic

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
