import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from '../../components/layout/Sidebar';
import Topbar from '../../components/layout/Topbar';
import StatCard from '../../components/ui/StatCard';
import StatusBadge from '../../components/ui/StatusBadge';
import ProgressBar from '../../components/ui/ProgressBar';
import { getProjectsByClient } from '../../services/projectService';

const artisanData = [
  { id: 'u1', nom: 'Ahmed El Fassi', specialite: 'Menuisier', initials: 'AF' },
  { id: 'u2', nom: 'Youssef El Amrani', specialite: 'Plombier', initials: 'YA' },
];

const mockMessages = [
  { id: 'm1', from: 'Youssef El Amrani', initials: 'YA', preview: 'J\'ai envoyé le devis mis à jour...', time: '14:30', unread: true },
  { id: 'm2', from: 'Sara Alami', initials: 'SA', preview: 'Les finitions sont prêtes pour ins...', time: 'Hier', unread: false },
];

const statusColors = {
  'En cours': 'border-t-primary',
  'Termine': 'border-t-success',
  'En retard': 'border-t-danger',
};

export default function ClientDashboard() {
  const { currentUser } = useSelector((state) => state.auth);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (currentUser?.id) {
      getProjectsByClient(currentUser.id).then(setProjects);
    }
  }, [currentUser]);

  const activeProjects = projects.filter(p => p.statut === 'En cours').length;
  const initials = currentUser?.nom
    ? currentUser.nom.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'KB';

  const artisanNames = { u1: 'Ahmed El Fassi', u2: 'Youssef El Amrani' };

  return (
    <div className="min-h-screen bg-bg font-sans">
      <Sidebar />
      <div className="ml-[260px]">
        <Topbar title="ArtisanPro" breadcrumb={['Accueil', 'Dashboard']} />
        <main className="pt-16 p-8 space-y-6">

          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary to-dark-bg rounded-card p-6 flex items-center justify-between relative overflow-hidden">
            <div className="z-10">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-white">
                  Bonjour, {currentUser?.nom?.split(' ')[0] || 'Karim'}
                </h2>
                {currentUser?.entreprise && (
                  <span className="px-2.5 py-0.5 bg-white/20 text-white text-xs font-semibold rounded-badge uppercase tracking-wide">
                    {currentUser.entreprise}
                  </span>
                )}
              </div>
              <p className="text-white/70 text-sm">
                Ravi de vous revoir. Vous avez {activeProjects} projets en cours de réalisation cette semaine.
              </p>
            </div>
            <div className="z-10 w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-white text-xl font-bold">
              {initials}
            </div>
            <div className="absolute -right-6 -top-6 w-36 h-36 rounded-full bg-white/5" />
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
              value={activeProjects || 12}
              label="Projets actifs"
              color="teal"
            />
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
              value="04"
              label="Messages"
              color="purple"
            />
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
              value="08"
              label="Artisans"
              color="green"
            />
            <StatCard
              icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>}
              value="3.2k"
              label="Paiements"
              color="amber"
            />
          </div>

          {/* Main Content Row */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Mes Projets Actifs */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-text-primary">Mes Projets Actifs</h3>
                <Link to="/projects" className="text-sm text-primary font-medium hover:underline">Voir tout</Link>
              </div>
              {(projects.length ? projects : [
                { id: 'p4', titre: 'Rénovation Villa Anfa', artisanId: 'u2', statut: 'En cours', progression: 65, dateFin: '2024-10-15' },
                { id: 'p5', titre: 'Installation Solaire Riad', artisanId: 'u2', statut: 'En cours', progression: 20, dateFin: '2024-11-05' },
                { id: 'p6', titre: 'Menuiserie Appartement Gauthier', artisanId: 'u1', statut: 'Termine', progression: 95, dateFin: '2024-09-28' },
              ]).slice(0, 3).map(p => (
                <div key={p.id} className={`bg-white rounded-card shadow-card border-t-4 border border-border-custom p-5 ${statusColors[p.statut] || 'border-t-gray-200'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{p.titre}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[9px] font-bold text-primary">
                          {(artisanNames[p.artisanId] || 'XX').split(' ').map(w => w[0]).join('')}
                        </div>
                        <span className="text-xs text-text-muted">{artisanNames[p.artisanId] || p.artisanId}</span>
                      </div>
                    </div>
                    <StatusBadge status={p.statut === 'En cours' ? 'En cours' : p.statut} />
                  </div>
                  <div className="mb-2">
                    <div className="flex justify-between text-xs text-text-muted mb-1">
                      <span>Progression</span>
                      <span>{p.progression}%</span>
                    </div>
                    <ProgressBar value={p.progression} />
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-text-muted">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      Fin: {new Date(p.dateFin).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                    <Link to={`/projects/${p.id}`}
                      className="text-xs font-semibold text-primary border border-primary/30 px-3 py-1 rounded-lg hover:bg-primary-light transition-colors">
                      Voir détails
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Right column */}
            <div className="lg:col-span-2 space-y-5">
              {/* Mes Artisans */}
              <div className="bg-white rounded-card shadow-card border border-border-custom p-5">
                <h3 className="text-base font-semibold text-text-primary mb-4">Mes Artisans</h3>
                <div className="space-y-3">
                  {artisanData.map(a => (
                    <div key={a.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                          {a.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-text-primary">{a.nom}</p>
                          <p className="text-xs text-text-muted uppercase tracking-wide">{a.specialite}</p>
                        </div>
                      </div>
                      <Link to="/messages"
                        className="w-7 h-7 rounded-lg border border-border-custom flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Messages Récents */}
              <div className="bg-white rounded-card shadow-card border border-border-custom p-5">
                <h3 className="text-base font-semibold text-text-primary mb-4">Messages Récents</h3>
                <div className="space-y-3">
                  {mockMessages.map(m => (
                    <div key={m.id} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-bg flex items-center justify-center text-xs font-bold text-text-secondary flex-shrink-0">
                        {m.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-text-primary">{m.from}</p>
                          <span className="text-[10px] text-text-muted">{m.time}</span>
                        </div>
                        <p className="text-xs text-text-muted truncate">{m.preview}</p>
                      </div>
                      {m.unread && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Marketplace Banner */}
          <div className="bg-gradient-to-r from-primary to-dark-bg rounded-card p-7 flex items-center justify-between relative overflow-hidden">
            <div className="z-10">
              <h3 className="text-lg font-bold text-white mb-1">Découvrez des outils professionnels</h3>
              <p className="text-sm text-white/70 max-w-md">
                Accédez à notre catalogue exclusif de matériel de qualité artisanale à des tarifs préférentiels pour nos membres.
              </p>
            </div>
            <Link to="/marketplace"
              className="z-10 px-5 py-2.5 bg-white text-primary text-sm font-semibold rounded-lg hover:bg-primary-light transition-colors flex items-center gap-2 flex-shrink-0">
              Parcourir la marketplace →
            </Link>
            <div className="absolute right-32 top-0 bottom-0 flex items-center opacity-10">
              <svg className="w-32 h-32 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 0L4 4m5.121 5.121L4 9" />
              </svg>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
