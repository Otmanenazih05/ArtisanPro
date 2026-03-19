import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser, setLoading } from '../../store/authSlice';
import { loginUser } from '../../services/authService';

export default function Login() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    dispatch(setLoading(true));
    try {
      const user = await loginUser(email, password);
      dispatch(setUser(user));
      setLoggedIn(true);
    } catch (err) {
      setError(err.message || 'Email ou mot de passe incorrect.');
      dispatch(setLoading(false));
    }
  };

  if (loggedIn) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-card shadow-card max-w-sm w-full">
          <div className="w-14 h-14 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-h3 text-text-primary mb-2">Connexion réussie !</h2>
          <p className="text-text-muted text-sm mb-6">Bienvenue sur ArtisanPro.</p>
          <Link
            to="/dashboard"
            className="block w-full py-3 bg-primary text-white text-btn rounded-lg font-semibold text-center hover:bg-[#155a60] transition-colors"
          >
            Accéder au tableau de bord →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex font-sans">
      {/* Left panel — teal gradient */}
      <div className="hidden lg:flex lg:w-[60%] bg-gradient-to-br from-primary via-[#1a5e64] to-dark-bg flex-col justify-between p-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 0L4 4m5.121 5.121L4 9" />
            </svg>
          </div>
          <span className="text-lg font-bold text-white">ArtisanPro</span>
        </div>

        {/* Tagline */}
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            La plateforme des<br />artisans de confiance
          </h1>
          <div className="w-12 h-1 bg-white/40 rounded" />
        </div>

        {/* Feature highlights */}
        <div className="flex gap-8">
          {[
            { icon: '🛡️', title: 'Profils Vérifiés', sub: 'Excellence garantie' },
            { icon: '🔧', title: 'Gestion Projets', sub: 'Suivi en temps réel' },
            { icon: '💳', title: 'Paiement Sécurisé', sub: 'Transactions protégées' },
          ].map(f => (
            <div key={f.title}>
              <span className="text-2xl block mb-2">{f.icon}</span>
              <p className="text-sm font-semibold text-white">{f.title}</p>
              <p className="text-xs text-white/60">{f.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-[40%] flex items-center justify-center bg-bg px-8 py-12">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-bold text-text-primary mb-1">Bon retour</h2>
          <p className="text-sm text-text-secondary mb-8">Connectez-vous à votre compte ArtisanPro</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="nom@artisan.fr"
                required
                className="w-full px-4 py-3 border border-border-custom rounded-lg bg-white text-sm text-text-primary placeholder-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Mot de passe</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 border border-border-custom rounded-lg bg-white text-sm text-text-primary placeholder-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember + forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-border-custom accent-primary"
                />
                <span className="text-sm text-text-secondary">Se souvenir</span>
              </label>
              <button type="button" className="text-sm font-semibold text-primary hover:underline">
                Mot de passe oublié ?
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <svg className="w-4 h-4 text-danger flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-primary text-white text-btn font-semibold rounded-lg hover:bg-[#155a60] active:scale-[0.98] transition-all shadow-sm"
            >
              Se connecter
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border-custom" />
            <span className="text-xs text-text-muted">OU</span>
            <div className="flex-1 h-px bg-border-custom" />
          </div>

          <p className="text-center text-sm text-text-secondary">
            Pas encore de compte ?{' '}
            <Link to="/register" className="font-semibold text-primary hover:underline">
              S&apos;inscrire
            </Link>
          </p>

          <p className="text-center text-xs text-text-muted mt-8">
            © 2024 ARTISANPRO — PLATEFORME DIGITALE D&apos;ARTISANAT
          </p>
        </div>
      </div>
    </div>
  );
}
