// src/routes/ProtectedRoute.jsx
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, allow = [] }) {
  const { user } = useAuth();
  const loc = useLocation();

  // Not logged in → go to login
  if (!user) {
    return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  }

  // Normalize roles (avoids "Developer" vs "developer" issues)
  const role = String(user.role || '').toLowerCase();
  const allowed = allow.map((r) => String(r).toLowerCase());

  if (allow.length && !allowed.includes(role)) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-xl font-semibold text-slate-300">Access denied</h1>
        <p className="text-slate-500 mt-1">
          This page is for: <span className="font-medium">{allowed.join(', ')}</span>. Your role is{' '}
          <span className="font-medium">{role || 'unknown'}</span>.
        </p>
        <a href="/profile" className="btn-primary mt-4 inline-block">Go to Profile</a>
      </main>
    );
  }

  return children;
}