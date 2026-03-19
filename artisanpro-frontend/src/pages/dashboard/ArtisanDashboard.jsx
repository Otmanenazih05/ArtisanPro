import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import ProgressBar from '../../components/ui/ProgressBar';
import { getProjects } from '../../services/projectService';
import { getCredits } from '../../services/creditService';

const typeIcons = {
  paiement: { bg: 'bg-amber-100', color: 'text-warning', emoji: '💰' },
  projet: { bg: 'bg-primary-light', color: 'text-primary', emoji: '🔨' },
  message: { bg: 'bg-purple-100', color: 'text-purple-600', emoji: '💬' },
};

const mockNotifs = [
  { id: 'n1', type: 'paiement', contenu: 'Paiement reçu pour "Table Zellige"', time: 'Il y a 2 heures', estLue: false },
  { id: 'n2', type: 'projet', contenu: 'Nouveau document ajouté au projet "Porte Riad"', time: 'Il y a 5 heures', estLue: true },
  { id: 'n3', type: 'message', contenu: 'Nouveau message de Karim Bennis', time: 'Hier', estLue: true },
];

const mockTools = [
  { id: 'tool1', nom: 'Raboteuse Éle...', prix: 1200, image: 'https://placehold.co/40x40/1B6B72/white?text=R' },
  { id: 'tool2', nom: 'Ensemble Cise...', prix: 450, image: 'https://placehold.co/40x40/E07B39/white?text=C' },
];

const statusBorderColors = {
  'En cours': 'border-l-primary',
  'Termine': 'border-l-success',
  'En retard': 'border-l-danger',
  'En attente': 'border-l-warning',
};

export default function ArtisanDashboard() {
  const { currentUser } = useSelector((state) => state.auth);
  const [projects, setProjects] = useState([]);
  const [credits, setCredits] = useState([]);

  useEffect(() => {
    if (currentUser?.id) {
      getProjects(currentUser.id).then(setProjects);
      getCredits(currentUser.id).then(setCredits);
    }
  }, [currentUser]);

  const activeProjects = projects.filter(p => p.statut === 'En cours').length;
  const activeCredits = credits.filter(c => c.statut === 'En cours').length;

  // Next échéances from credits
  const nextEcheances = credits
    .flatMap(c => c.echeances?.filter(e => e.statut !== 'Paye').map(e => ({
      ...e,
      creditId: c.id,
      clientId: c.clientId,
      outilNom: c.outilNom,
    })) || [])
    .sort((a, b) => new Date(a.dateEcheance) - new Date(b.dateEcheance))
    .slice(0, 3);

  const clientNames = { u3: 'Karim Bennis', u4: 'Maison Salma', u5: 'Dr. Alami' };
  const clientInitials = { u3: 'KB', u4: 'MS', u5: 'DA' };

  const initials = currentUser?.nom
    ? currentUser.nom.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'AF';

  // Format date
  const fmtDate = (d) => {
    const dt = new Date(d);
    return dt.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-bg font-sans">
      <Sidebar />
      <div className="ml-[260px]">
        <Topbar title="Tableau de bord" breadcrumb={['Accueil', 'Dashboard']} />
        <main className="pt-16 p-8 space-y-6">

          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary to-dark-bg rounded-card p-6 flex items-start justify-between relative overflow-hidden">
            <div className="z-10">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-white">
                  Bonjour, {currentUser?.nom?.split(' ')[0] || 'Ahmed'}
                </h2>
                <span className="px-2.5 py-0.5 bg-white/20 text-white text-xs font-semibold rounded-badge uppercase tracking-wide">
                  {currentUser?.specialite || 'Menuisier Ébéniste'}
                </span>
              </div>
              <div className="flex gap-3 mt-4">
                {[
                  { label: 'Projets actifs', val: activeProjects },
                  { label: 'Crédits en cours', val: activeCredits },
                  { label: 'Messages', val: 2 },
                ].map(s => (
                  <div key={s.label} className="px-3 py-1.5 bg-white/15 rounded-badge flex items-center gap-2">
                    <span className="text-white font-bold text-sm">{s.label}:</span>
                    <span className="text-white font-bold">{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 z-10">
              <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-white text-xl font-bold">
                {initials}
              </div>
              <Link to="/profile" className="text-xs text-white/80 hover:text-white underline">Voir mon profil</Link>
            </div>
            {/* Decorative circle */}
            <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5" />
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>}
              value={projects.length || 24}
              label="Total Projets"
              color="teal"
            />
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
              value={activeProjects || 5}
              label="En cours"
              color="blue"
            />
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>}
              value={activeCredits || 3}
              label="Crédits actifs"
              color="amber"
            />
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
              value="2"
              label="Messages"
              color="purple"
            />
          </div>

          {/* Middle Row */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Projets Récents */}
            <div className="lg:col-span-3 bg-white rounded-card shadow-card border border-border-custom p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-semibold text-text-primary">Projets Récents</h3>
                <Link to="/projects" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                  Voir tout <span>›</span>
                </Link>
              </div>
              <div className="space-y-4">
                {(projects.length ? projects : [
                  { id: 'p1', titre: 'Table à manger Zellige Custom', clientId: 'u3', statut: 'En cours', progression: 65, dateFin: '2024-10-12' },
                  { id: 'p2', titre: 'Restauration Porte Riad', clientId: 'u4', statut: 'En cours', progression: 15, dateFin: '2024-10-15' },
                  { id: 'p3', titre: 'Commode Cèdre Sculpté', clientId: 'u5', statut: 'En cours', progression: 40, dateFin: '2024-10-18' },
                ]).slice(0, 3).map(p => (
                  <div key={p.id} className={`border-l-4 pl-4 pb-4 border-b border-border-custom last:border-b-0 ${statusBorderColors[p.statut] || 'border-l-gray-200'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <p className="text-sm font-semibold text-text-primary">{p.titre}</p>
                        <p className="text-xs text-text-muted">Client: {clientNames[p.clientId] || p.clientId}</p>
                      </div>
                      <StatusBadge status={p.statut === 'En cours' ? 'En production' : p.statut} />
                    </div>
                    <ProgressBar value={p.progression} />
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-text-muted">{p.progression}%  {fmtDate(p.dateFin)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prochaines Échéances */}
            <div className="lg:col-span-2 bg-white rounded-card shadow-card border border-border-custom p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-semibold text-text-primary">Prochaines Échéances</h3>
              </div>
              <div className="space-y-4">
                {(nextEcheances.length ? nextEcheances : [
                  { id: 'e1', clientId: 'u3', outilNom: 'Table Zellige', montant: 4500, dateEcheance: '2024-10-22' },
                  { id: 'e2', clientId: 'u4', outilNom: 'Porte Riad', montant: 12000, dateEcheance: '2024-10-22' },
                  { id: 'e3', clientId: 'u5', outilNom: 'Commode Cèdre', montant: 3200, dateEcheance: '2024-10-28' },
                ]).slice(0, 3).map(e => {
                  const daysLeft = Math.ceil((new Date(e.dateEcheance) - new Date()) / (1000 * 60 * 60 * 24));
                  return (
                    <div key={e.id} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-bg flex items-center justify-center text-xs font-bold text-text-secondary flex-shrink-0">
                        {clientInitials[e.clientId] || 'XX'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-text-primary truncate">{clientNames[e.clientId] || e.clientId}</p>
                        <p className="text-xs text-text-muted truncate">{e.outilNom}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-primary">{e.montant.toLocaleString()} DH</p>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-badge ${daysLeft <= 1 ? 'bg-red-100 text-danger' : daysLeft <= 7 ? 'bg-amber-100 text-warning' : 'bg-primary-light text-primary'}`}>
                          {daysLeft <= 0 ? 'Demain' : `${daysLeft > 0 ? fmtDate(e.dateEcheance) : 'Aujourd\'hui'}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <Link to="/credits" className="block text-center text-sm text-primary font-medium mt-5 hover:underline">Voir tout</Link>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Actions Rapides */}
            <div className="bg-white rounded-card shadow-card border border-border-custom p-6">
              <h3 className="text-base font-semibold text-text-primary mb-4">Actions Rapides</h3>
              <div className="space-y-3">
                <Link to="/projects/create" className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-[#155a60] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  Créer un projet
                </Link>
                <Link to="/marketplace/publish" className="flex items-center justify-center gap-2 w-full py-2.5 bg-white text-primary text-sm font-semibold rounded-lg border border-primary hover:bg-primary-light transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                  Publier un outil
                </Link>
                <Link to="/credits/create" className="flex items-center justify-center gap-2 w-full py-2.5 bg-accent-light text-accent text-sm font-semibold rounded-lg border border-accent/30 hover:bg-[#fbe0d0] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                  Nouveau crédit
                </Link>
              </div>
            </div>

            {/* Notifications Récentes */}
            <div className="bg-white rounded-card shadow-card border border-border-custom p-6">
              <h3 className="text-base font-semibold text-text-primary mb-4">Notifications Récentes</h3>
              <div className="space-y-3">
                {mockNotifs.map(n => {
                  const t = typeIcons[n.type] || typeIcons.projet;
                  return (
                    <div key={n.id} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full ${t.bg} flex items-center justify-center flex-shrink-0 text-sm`}>
                        {t.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-text-primary leading-relaxed">{n.contenu}</p>
                        <p className="text-[10px] text-text-muted mt-0.5">{n.time}</p>
                      </div>
                      {!n.estLue && <div className="w-2 h-2 rounded-full bg-primary mt-1 flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Aperçu Marketplace */}
            <div className="bg-white rounded-card shadow-card border border-border-custom p-6">
              <h3 className="text-base font-semibold text-text-primary mb-4">Aperçu Marketplace</h3>
              <div className="space-y-3">
                {mockTools.map(t => (
                  <div key={t.id} className="flex items-center gap-3">
                    <img src={t.image} alt={t.nom} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-text-primary truncate">{t.nom}</p>
                      <p className="text-xs text-primary font-bold">{t.prix.toLocaleString()} DH</p>
                    </div>
                    <Link to={`/marketplace/${t.id}`} className="text-xs text-primary font-semibold hover:underline">Voir</Link>
                  </div>
                ))}
              </div>
              <Link to="/marketplace" className="block text-center text-sm text-primary font-medium mt-5 hover:underline">Voir la marketplace</Link>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
