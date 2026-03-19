import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function PrivateRoute({ allowedRoles = [], children }) {
  const { isAuthenticated, userRole, loading } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-text-secondary text-body">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg">
        <div className="text-center p-8 bg-surface rounded-card shadow-card max-w-sm w-full">
          <div className="w-14 h-14 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-h3 text-text-primary mb-2">Connexion requise</h2>
          <p className="text-text-secondary text-body mb-6">
            Vous devez être connecté pour accéder à cette page.
          </p>
          <Link
            to="/login"
            className="inline-block w-full py-3 px-6 bg-primary text-white text-btn rounded-lg text-center hover:bg-opacity-90 transition-all"
          >
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg">
        <div className="text-center p-8 bg-surface rounded-card shadow-card max-w-sm w-full">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
          </div>
          <h2 className="text-h3 text-text-primary mb-2">Accès refusé</h2>
          <p className="text-text-secondary text-body mb-6">
            Vous n&apos;avez pas les permissions nécessaires pour accéder à cette page.
          </p>
          <Link
            to="/dashboard"
            className="inline-block w-full py-3 px-6 bg-primary text-white text-btn rounded-lg text-center hover:bg-opacity-90 transition-all"
          >
            Retour au tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
