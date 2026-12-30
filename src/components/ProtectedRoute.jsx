import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary-bg text-text-primary">
        <div
          className="flex items-center gap-gutter-sm"
          aria-live="polite"
          aria-label="Checking authentication"
        >
          <span className="w-2 h-2 rounded-full bg-text-secondary dot-1" />
          <span className="w-2 h-2 rounded-full bg-text-secondary dot-2" />
          <span className="w-2 h-2 rounded-full bg-text-secondary dot-3" />
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
