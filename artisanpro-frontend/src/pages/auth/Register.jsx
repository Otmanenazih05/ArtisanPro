import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/authSlice';
import { registerUser } from '../../services/authService';

const specialites = [
  'Menuisier Ébéniste', 'Menuiserie Traditionnelle', 'Plombier', 'Électricien',
  'Peintre', 'Maçon', 'Carreleur', 'Ferronnier', 'Potier', 'Tisserand',
];

export default function Register() {
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);
  const [form, setForm] = useState({
    nom: '', email: '', telephone: '', password: '', passwordConfirm: '',
    specialite: '', biographie: '', adresse: '', entreprise: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [registeredRole, setRegisteredRole] = useState(null);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.nom.trim()) errs.nom = 'Nom requis.';
    if (!form.email.trim()) errs.email = 'Email requis.';
    if (!form.telephone.trim()) errs.telephone = 'Téléphone requis.';
    if (!form.password) errs.password = 'Mot de passe requis.';
    if (form.password !== form.passwordConfirm) errs.passwordConfirm = 'Les mots de passe ne correspondent pas.';
    if (role === 'artisan' && !form.specialite) errs.specialite = 'Spécialité requise.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const userData = { ...form, role };
    const user = await registerUser(userData);

    if (role === 'client') {
      dispatch(setUser(user));
    }

    setRegisteredRole(role);
    setSubmitted(true);
  };

  // Success screen
  if (submitted) {
    if (registeredRole === 'artisan') {
      return (
        <div className="min-h-screen bg-bg flex items-center justify-center px-4">
          <div className="bg-white rounded-card shadow-card p-10 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-3">Compte en attente</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              Votre compte est en attente de validation par l&apos;administrateur. Vous recevrez une notification dès que votre profil sera approuvé.
            </p>
            <Link to="/login" className="block w-full py-3 bg-primary text-white text-btn font-semibold rounded-lg text-center hover:bg-[#155a60] transition-colors">
              Retour à la connexion
            </Link>
          </div>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="bg-white rounded-card shadow-card p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-3">Compte créé avec succès !</h2>
          <p className="text-sm text-text-secondary mb-6">Bienvenue sur ArtisanPro.</p>
          <Link to="/dashboard" className="block w-full py-3 bg-primary text-white text-btn font-semibold rounded-lg text-center hover:bg-[#155a60] transition-colors">
            Accéder au tableau de bord →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-12 font-sans">
      <div className="bg-white rounded-card shadow-card w-full max-w-lg p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-primary">Créer un compte</h1>
          <p className="text-sm text-text-secondary mt-1">Quel est votre rôle ?</p>
        </div>

        {/* Progress indicator */}
        {role && (
          <div className="flex items-center gap-2 mb-6">
            <div className="flex-1 h-1 rounded-full bg-primary" />
            <div className={`flex-1 h-1 rounded-full ${step === 2 ? 'bg-primary' : 'bg-border-custom'}`} />
            <span className="text-xs text-text-muted font-semibold ml-1">ETAPE {step}/2</span>
          </div>
        )}

        {/* Step 1 — Role selection */}
        {step === 1 && (
          <div className="space-y-4">
            {[
              { val: 'artisan', label: 'Je suis Artisan', sub: 'Menuisier, plombier, peintre, électricien…', icon: '🔧' },
              { val: 'client', label: 'Je suis Client', sub: 'Je cherche des artisans qualifiés', icon: '👤' },
            ].map(r => (
              <button
                key={r.val}
                type="button"
                onClick={() => { setRole(r.val); setStep(2); }}
                className={`w-full flex items-center gap-4 p-5 rounded-xl border-2 text-left transition-all relative
                  ${role === r.val ? 'border-primary bg-primary-light' : 'border-border-custom hover:border-primary/40 bg-white'}`}
              >
                <span className="text-3xl">{r.icon}</span>
                <div>
                  <p className="font-semibold text-text-primary">{r.label}</p>
                  <p className="text-sm text-text-secondary mt-0.5">{r.sub}</p>
                </div>
                {role === r.val && (
                  <span className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Step 2 — Form */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom complet */}
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Nom complet</label>
              <input name="nom" value={form.nom} onChange={handleChange} placeholder="Jean Dupont"
                className={`w-full px-4 py-2.5 border rounded-lg bg-bg text-sm text-text-primary placeholder-text-muted outline-none focus:ring-2 transition-all
                  ${errors.nom ? 'border-danger focus:ring-danger/20' : 'border-border-custom focus:border-primary focus:ring-primary/20'}`}
              />
              {errors.nom && <p className="text-xs text-danger mt-1">{errors.nom}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="jean.dupont@example.com"
                className={`w-full px-4 py-2.5 border rounded-lg bg-bg text-sm text-text-primary placeholder-text-muted outline-none focus:ring-2 transition-all
                  ${errors.email ? 'border-danger focus:ring-danger/20' : 'border-border-custom focus:border-primary focus:ring-primary/20'}`}
              />
              {errors.email && <p className="text-xs text-danger mt-1">{errors.email}</p>}
            </div>

            {/* Téléphone */}
            <div>
              <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Téléphone</label>
              <input name="telephone" value={form.telephone} onChange={handleChange} placeholder="+212 600 000 000"
                className={`w-full px-4 py-2.5 border rounded-lg bg-bg text-sm text-text-primary placeholder-text-muted outline-none focus:ring-2 transition-all
                  ${errors.telephone ? 'border-danger focus:ring-danger/20' : 'border-border-custom focus:border-primary focus:ring-primary/20'}`}
              />
              {errors.telephone && <p className="text-xs text-danger mt-1">{errors.telephone}</p>}
            </div>

            {/* Artisan specific */}
            {role === 'artisan' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Spécialité</label>
                  <select name="specialite" value={form.specialite} onChange={handleChange}
                    className={`w-full px-4 py-2.5 border rounded-lg bg-bg text-sm text-text-primary outline-none focus:ring-2 transition-all
                      ${errors.specialite ? 'border-danger focus:ring-danger/20' : 'border-border-custom focus:border-primary focus:ring-primary/20'}`}
                  >
                    <option value="">Menuiserie Traditionnelle</option>
                    {specialites.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.specialite && <p className="text-xs text-danger mt-1">{errors.specialite}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Biographie</label>
                  <textarea name="biographie" value={form.biographie} onChange={handleChange}
                    rows={3} placeholder="Parlez-nous de votre savoir-faire..."
                    className="w-full px-4 py-2.5 border border-border-custom rounded-lg bg-bg text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                </div>
              </>
            )}

            {/* Client specific */}
            {role === 'client' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Adresse</label>
                  <input name="adresse" value={form.adresse} onChange={handleChange} placeholder="12 Avenue Hassan II, Rabat"
                    className="w-full px-4 py-2.5 border border-border-custom rounded-lg bg-bg text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Entreprise</label>
                  <input name="entreprise" value={form.entreprise} onChange={handleChange} placeholder="Nom de votre entreprise (optionnel)"
                    className="w-full px-4 py-2.5 border border-border-custom rounded-lg bg-bg text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </>
            )}

            {/* Passwords */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Mot de passe</label>
                <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••"
                  className={`w-full px-4 py-2.5 border rounded-lg bg-bg text-sm placeholder-text-muted outline-none focus:ring-2 transition-all
                    ${errors.password ? 'border-danger focus:ring-danger/20' : 'border-border-custom focus:border-primary focus:ring-primary/20'}`}
                />
                {errors.password && <p className="text-xs text-danger mt-1">{errors.password}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Confirmer</label>
                <input name="passwordConfirm" type="password" value={form.passwordConfirm} onChange={handleChange} placeholder="••••••••"
                  className={`w-full px-4 py-2.5 border rounded-lg bg-bg text-sm placeholder-text-muted outline-none focus:ring-2 transition-all
                    ${errors.passwordConfirm ? 'border-danger focus:ring-danger/20' : 'border-border-custom focus:border-primary focus:ring-primary/20'}`}
                />
                {errors.passwordConfirm && <p className="text-xs text-danger mt-1">{errors.passwordConfirm}</p>}
              </div>
            </div>

            <button type="submit"
              className="w-full py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-[#155a60] active:scale-[0.98] transition-all shadow-sm flex items-center justify-center gap-2 mt-2"
            >
              Créer mon compte →
            </button>
          </form>
        )}

        {/* Back to role selection */}
        {step === 2 && (
          <button
            type="button"
            onClick={() => { setStep(1); setRole(null); }}
            className="block w-full text-center text-sm text-primary mt-4 hover:underline"
          >
            choisir un autre rôle
          </button>
        )}
      </div>
    </div>
  );
}
