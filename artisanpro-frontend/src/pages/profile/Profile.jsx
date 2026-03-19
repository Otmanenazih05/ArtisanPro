import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../../store/authSlice';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';

const specialites = [
  'Menuisier Ébéniste', 'Menuiserie Traditionnelle', 'Plombier', 'Électricien',
  'Peintre', 'Maçon', 'Carreleur', 'Ferronnier', 'Potier', 'Tisserand',
];

export default function Profile() {
  const dispatch = useDispatch();
  const { currentUser, userRole } = useSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState('informations');
  const [form, setForm] = useState({
    nom: '', email: '', telephone: '', specialite: '', biographie: '', adresse: '', entreprise: ''
  });
  const [securityForm, setSecurityForm] = useState({
    currentPassword: '', newPassword: '', confirmPassword: ''
  });
  
  // Pre-fill form from redux
  useEffect(() => {
    if (currentUser) {
      setForm({
        nom: currentUser.nom || '',
        email: currentUser.email || '',
        telephone: currentUser.telephone || '',
        specialite: currentUser.specialite || '',
        biographie: currentUser.biographie || '',
        adresse: currentUser.adresse || '',
        entreprise: currentUser.entreprise || '',
      });
    }
  }, [currentUser]);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSecurityChange = (e) => setSecurityForm({ ...securityForm, [e.target.name]: e.target.value });

  const handleSave = () => {
    // Dispatch updated info to Redux completely synchronously for the UI response
    const updatedUser = { ...currentUser, ...form };
    dispatch(setUser(updatedUser));
    // Provide a small visual feedback (e.g. alert or toast, we will just rely on state update for now)
  };

  const handleSecuritySave = () => {
    setSecurityForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  // derived values
  const isArtisan = userRole === 'artisan';
  const roleLabel = isArtisan ? 'ARTISAN' : (userRole === 'client' ? 'CLIENT' : 'ADMIN');
  
  return (
    <div className="min-h-screen bg-bg font-sans">
      <Sidebar />
      <div className="ml-[260px]">
        <Topbar title="Mon Profil" breadcrumb={['Compte', 'Mon Profil']} />
        
        <main className="pt-24 px-8 pb-12 flex flex-col lg:flex-row gap-6 items-start max-w-7xl mx-auto">
          
          {/* Left Column */}
          <div className="w-full lg:w-1/3 space-y-6">
            {/* User Intro Card */}
            <div className="bg-white rounded-card shadow-card border border-border-custom p-8 text-center relative">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 rounded-full bg-primary-light flex items-center justify-center text-primary text-3xl font-bold border-4 border-white shadow-sm overflow-hidden">
                   <span className="text-3xl font-bold uppercase">
                     {form.nom ? form.nom.split(' ').map(w => w[0]).join('').slice(0, 2) : 'AP'}
                   </span>
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white shadow-sm hover:bg-[#155a60] transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </button>
              </div>

              <h2 className="text-xl font-bold text-text-primary mb-3">
                {form.nom || 'Utilisateur'}
              </h2>
              
              <div className="flex items-center justify-center gap-2 mb-8">
                <span className="px-3 py-1 bg-primary-light text-primary text-[10px] font-bold uppercase tracking-wider rounded-full">
                  {roleLabel}
                </span>
                {currentUser?.statut === 'actif' || !currentUser?.statut ? (
                  <span className="px-3 py-1 bg-green-50 text-success text-[10px] font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-success rounded-full" /> ACTIF
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-amber-50 text-warning text-[10px] font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-warning rounded-full" /> EN ATTENTE
                  </span>
                )}
              </div>

              {isArtisan && (
                <div className="flex items-center justify-between border-t border-b border-border-custom py-4 mb-6">
                  <div className="text-center px-4 border-r border-border-custom">
                    <p className="text-xl font-bold text-text-primary">24</p>
                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">Projets</p>
                  </div>
                  <div className="text-center px-4 border-r border-border-custom">
                    <p className="text-xl font-bold text-text-primary">12</p>
                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">Annonces</p>
                  </div>
                  <div className="text-center px-4">
                    <p className="text-xl font-bold text-text-primary">850</p>
                    <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">Credits</p>
                  </div>
                </div>
              )}

              <Button variant="secondary" fullWidth className="py-2.5 shadow-sm text-sm">
                Voir profil public
              </Button>
            </div>

            {/* Verification Card */}
            {isArtisan && (
              <div className="bg-bg rounded-card border border-border-custom p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                  <h3 className="text-sm font-bold text-text-primary">Vérification du compte</h3>
                </div>
                <ul className="space-y-3.5">
                  <li className="flex justify-between items-center text-sm">
                    <span className="text-text-secondary">Identité</span>
                    <span className="font-bold text-primary">Vérifié</span>
                  </li>
                  <li className="flex justify-between items-center text-sm">
                    <span className="text-text-secondary">Diplômes</span>
                    <span className="font-bold text-primary">Vérifié</span>
                  </li>
                  <li className="flex justify-between items-center text-sm">
                    <span className="text-text-secondary">Assurance Pro</span>
                    <span className="font-medium text-text-muted">En attente</span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-2/3 bg-white rounded-card shadow-card border border-border-custom flex flex-col min-h-[600px]">
            {/* Tabs Header */}
            <div className="flex items-center gap-8 px-8 border-b border-border-custom">
              <button
                onClick={() => setActiveTab('informations')}
                className={`py-5 text-[15px] font-bold transition-colors relative ${
                  activeTab === 'informations' ? 'text-primary' : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                Informations
                {activeTab === 'informations' && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-primary rounded-t-sm" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('securite')}
                className={`py-5 text-[15px] font-bold transition-colors relative ${
                  activeTab === 'securite' ? 'text-primary' : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                Securite
                {activeTab === 'securite' && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-primary rounded-t-sm" />
                )}
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-8 flex-1">
              {activeTab === 'informations' && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  {/* Section Title */}
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1.5 h-6 bg-primary rounded-sm" />
                      <h3 className="text-[17px] font-bold text-text-primary">Informations personnelles</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        name="nom"
                        label="Nom complet"
                        value={form.nom}
                        onChange={handleFormChange}
                        className="bg-bg/50"
                      />
                      <Input
                        name="email"
                        label="Email"
                        type="email"
                        value={form.email}
                        onChange={handleFormChange}
                        className="bg-bg/50"
                      />
                      <Input
                        name="telephone"
                        label="Téléphone"
                        value={form.telephone}
                        onChange={handleFormChange}
                        className="bg-bg/50"
                      />
                      {isArtisan ? (
                        <div>
                          <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-1.5 align-middle">Spécialité</label>
                          <select
                            name="specialite"
                            value={form.specialite}
                            onChange={handleFormChange}
                            className="w-full px-4 py-[11px] border border-border-custom rounded-lg bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm font-medium text-text-primary cursor-pointer"
                          >
                            <option value="">Sélectionnez...</option>
                            {specialites.map(sp => <option key={sp} value={sp}>{sp}</option>)}
                          </select>
                        </div>
                      ) : (
                        <Input
                          name="entreprise"
                          label="Entreprise"
                          value={form.entreprise}
                          onChange={handleFormChange}
                          className="bg-bg/50"
                        />
                      )}
                    </div>
                  </div>

                  {/* Parcours Professionnel */}
                  {isArtisan && (
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-1.5 h-6 bg-primary rounded-sm" />
                        <h3 className="text-[17px] font-bold text-text-primary">Parcours Professionnel</h3>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-1.5">Biographie</label>
                        <textarea
                          name="biographie"
                          value={form.biographie}
                          onChange={handleFormChange}
                          rows={4}
                          className="w-full px-4 py-3 border border-border-custom rounded-lg bg-bg/30 text-sm md:text-[15px] font-medium text-text-primary placeholder-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none leading-relaxed"
                          placeholder="Décrivez votre expérience..."
                        />
                      </div>
                    </div>
                  )}
                  
                  {/* Adresse si Client */}
                  {!isArtisan && (
                     <div>
                       <div className="flex items-center gap-3 mb-6">
                         <div className="w-1.5 h-6 bg-primary rounded-sm" />
                         <h3 className="text-[17px] font-bold text-text-primary">Localisation</h3>
                       </div>
                       <Input
                         name="adresse"
                         label="Adresse"
                         value={form.adresse}
                         onChange={handleFormChange}
                         className="bg-bg/50"
                       />
                     </div>
                  )}

                  {/* Profile Completion Box */}
                  <div className="bg-bg rounded-xl p-6 shadow-sm border border-border-custom/50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-text-primary uppercase tracking-widest">Complétion du profil</span>
                      <span className="text-sm font-bold text-primary">85%</span>
                    </div>
                    <ProgressBar value={85} />
                    <p className="text-xs text-text-secondary mt-3 italic">
                      Ajoutez vos références pour atteindre 100% et obtenir le badge "Expert".
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-4 pt-4">
                    <Button variant="ghost" onClick={() => setActiveTab('informations')}>Annuler</Button>
                    <Button variant="primary" onClick={handleSave} className="px-6 py-2.5">Enregistrer les modifications</Button>
                  </div>
                </div>
              )}

              {activeTab === 'securite' && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1.5 h-6 bg-primary rounded-sm" />
                      <h3 className="text-[17px] font-bold text-text-primary">Mot de passe</h3>
                    </div>
                    <div className="space-y-5 max-w-md">
                      <Input
                        name="currentPassword"
                        label="Mot de passe actuel"
                        type="password"
                        value={securityForm.currentPassword}
                        onChange={handleSecurityChange}
                      />
                      <Input
                        name="newPassword"
                        label="Nouveau mot de passe"
                        type="password"
                        value={securityForm.newPassword}
                        onChange={handleSecurityChange}
                      />
                      <Input
                        name="confirmPassword"
                        label="Confirmer le nouveau mot de passe"
                        type="password"
                        value={securityForm.confirmPassword}
                        onChange={handleSecurityChange}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-start gap-4 pt-4">
                    <Button variant="primary" onClick={handleSecuritySave} disabled={!securityForm.newPassword} className="px-6 py-2.5">Mettre à jour le mot de passe</Button>
                  </div>
                </div>
              )}

            </div>
          </div>
          
        </main>
      </div>
    </div>
  );
}
