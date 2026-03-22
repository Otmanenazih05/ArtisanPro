import { useState } from 'react';
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

// --- Static Data ---
const project = {
  title: 'Rénovation Villa Casablanca',
  status: 'EN COURS',
  description:
    'Réfection complète du rez-de-chaussée incluant le salon marocain traditionnel, la cuisine moderne et le revêtement de sol en marbre de Carrare.',
  progression: 72,
  client: 'Ahmed Alami',
  montant: '45,000.00 MAD',
  periode: '12 Jan – 15 Mar 2024',
};

const clientInfo = {
  name: 'Ahmed Alami',
  role: 'Client Particulier Premium',
  email: 'ahmed.alami@email.com',
  phone: '+212 661 234 567',
  location: 'Anfa, Casablanca',
  avatar: null,
};

const documents = [
  { id: 1, name: 'Devis_Final_V2.pdf', type: 'pdf' },
  { id: 2, name: 'Plan_Amenagement.jpg', type: 'img' },
];

const initialEtapes = [
  {
    id: 1,
    title: 'Gros œuvre & Démolition',
    status: 'TERMINÉ',
    dates: '12 Jan – 25 Jan',
    description: "Démolition des cloisons existantes, retrait de l'ancien carrelage et préparation des surfaces pour le nouveau câblage électrique.",
    taches: [
      { id: 1, label: 'Démolition mur porteur salon', montant: '1,200 MAD', date: '15 Jan', done: true },
      { id: 2, label: 'Évacuation des gravats', montant: '800 MAD', date: '18 Jan', done: true },
    ],
  },
  {
    id: 2,
    title: 'Pose du Marbre & Carrelage',
    status: 'EN COURS',
    dates: '26 Jan – 10 Fév',
    description: 'Installation du marbre de Carrare dans le salon principal et pose de la mosaïque zellige dans la cuisine.',
    taches: [
      { id: 1, label: 'Nivellement du sol', montant: '1,500 MAD', date: '28 Jan', done: true },
      { id: 2, label: 'Dépose et pose du marbre (Salon)', montant: '12,000 MAD', date: '05 Fév', done: false },
    ],
  },
  {
    id: 3,
    title: 'Peinture & Finitions',
    status: 'PLANIFIÉ',
    dates: '11 Fév – 15 Mar',
    description: 'Aucune description fournie pour cette étape.',
    taches: [],
  },
];

// --- Helpers ---
const statusStyle = {
  'TERMINÉ':   { badge: 'bg-green-100 text-green-700', dot: 'bg-primary border-4 border-primary' },
  'EN COURS':  { badge: 'bg-yellow-100 text-yellow-700', dot: 'border-4 border-yellow-400 bg-white' },
  'PLANIFIÉ':  { badge: 'bg-gray-100 text-gray-500', dot: 'border-4 border-gray-300 bg-white' },
};

const taskStatusStyle = {
  done:  'bg-green-100 text-green-600',
  todo:  'bg-orange-100 text-orange-500',
};

// --- Circular Progress ---
function CircularProgress({ value }) {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="100" height="100" className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r}
          fill="none"
          stroke="#0d9488"
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="text-2xl font-bold text-text-primary -mt-[68px] mb-[44px] z-10 relative">{value}%</span>
      <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mt-1">Progression Globale</p>
    </div>
  );
}

// --- Main Page ---
export default function ProjectDetail() {
  const [etapes, setEtapes] = useState(initialEtapes);

  const toggleTache = (etapeId, tacheId) => {
    setEtapes(prev =>
      prev.map(e =>
        e.id === etapeId
          ? { ...e, taches: e.taches.map(t => t.id === tacheId ? { ...t, done: !t.done } : t) }
          : e
      )
    );
  };

  return (
    <>
      <Sidebar />
      <div className="ml-[260px] pt-16">
        <Topbar title="Détail Projet" />
        <div className="p-8 flex gap-6">

      {/* ── LEFT COLUMN ── */}
      <div className="flex-1 min-w-0 flex flex-col gap-6">

        {/* Hero card */}
        <div className="bg-white border border-border-custom rounded-2xl p-6 flex items-start justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-text-primary">{project.title}</h2>
              <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${statusStyle[project.status].badge}`}>
                {project.status}
              </span>
            </div>
            <p className="text-sm text-text-muted leading-relaxed max-w-md">{project.description}</p>
          </div>

          {/* Circular progress */}
          <div className="flex-shrink-0">
            <CircularProgress value={project.progression} />
          </div>

          {/* Right info cards */}
          <div className="flex flex-col gap-2 min-w-[180px]">
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 01-8 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <div>
                <p className="text-[10px] text-text-muted uppercase font-semibold">Client</p>
                <p className="text-sm font-semibold text-text-primary">{project.client}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <div>
                <p className="text-[10px] text-text-muted uppercase font-semibold">Montant Total</p>
                <p className="text-sm font-semibold text-text-primary">{project.montant}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-[10px] text-text-muted uppercase font-semibold">Période</p>
                <p className="text-sm font-semibold text-text-primary">{project.periode}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Étapes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-text-primary">Étapes du projet</h3>
            <button className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Ajouter une étape
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {etapes.map((etape) => {
              const style = statusStyle[etape.status] || statusStyle['PLANIFIÉ'];
              const isActive = etape.status !== 'PLANIFIÉ';
              return (
                <div key={etape.id} className="flex gap-4">
                  {/* Timeline dot */}
                  <div className="flex flex-col items-center pt-1">
                    <div className={`w-5 h-5 rounded-full flex-shrink-0 ${style.dot}`} />
                    <div className="w-0.5 bg-gray-200 flex-1 mt-1" />
                  </div>

                  {/* Card */}
                  <div className={`flex-1 bg-white border rounded-2xl p-5 mb-2 ${etape.status === 'EN COURS' ? 'border-yellow-300' : 'border-border-custom'}`}>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-[15px] font-bold ${isActive ? 'text-text-primary' : 'text-text-muted'}`}>{etape.title}</h4>
                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${style.badge}`}>{etape.status}</span>
                      </div>
                      <button className={`px-4 py-1.5 rounded-lg text-sm font-medium transition
                        ${etape.status === 'EN COURS'
                          ? 'bg-primary text-white hover:bg-opacity-90'
                          : 'bg-gray-100 text-text-muted cursor-default'}`}>
                        Compléter
                      </button>
                    </div>
                    <p className="text-[12px] text-text-muted mb-3">{etape.dates}</p>
                    <p className="text-[13px] text-text-secondary leading-relaxed mb-4">{etape.description}</p>

                    {/* Tasks */}
                    {etape.taches.length > 0 && (
                      <div className="flex flex-col gap-2 mb-3">
                        {etape.taches.map((tache) => (
                          <div key={tache.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                            <button
                              onClick={() => toggleTache(etape.id, tache.id)}
                              className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition
                                ${tache.done ? 'bg-primary border-primary' : 'border-gray-300 bg-white'}`}
                            >
                              {tache.done && (
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </button>
                            <span className={`flex-1 text-sm ${tache.done ? 'line-through text-text-muted' : 'text-text-secondary'}`}>
                              {tache.label}
                            </span>
                            <span className="text-sm text-text-muted">{tache.montant}</span>
                            <span className="text-sm text-text-muted">{tache.date}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tache.done ? taskStatusStyle.done : taskStatusStyle.todo}`}>
                              {tache.done ? '✓' : 'À FAIRE'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add task */}
                    <button className="flex items-center gap-1.5 text-sm text-primary hover:underline font-medium">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Ajouter une tâche
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── RIGHT COLUMN ── */}
      <div className="w-[260px] flex-shrink-0 flex flex-col gap-5">

        {/* Client info */}
        <div className="bg-white border border-border-custom rounded-2xl p-5">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-4">Informations Client</p>
          <div className="flex flex-col items-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-white bg-primary overflow-hidden">
                AA
              </div>
              <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
            </div>
            <p className="text-[15px] font-bold text-text-primary mt-2">{clientInfo.name}</p>
            <p className="text-[11px] text-text-muted">{clientInfo.role}</p>
          </div>
          <div className="flex flex-col gap-2.5 text-sm text-text-secondary mb-4">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {clientInfo.email}
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {clientInfo.phone}
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 01-6 0z" />
              </svg>
              {clientInfo.location}
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 bg-primary text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-opacity-90 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            Envoyer un message
          </button>
        </div>

        {/* Documents */}
        <div className="bg-white border border-border-custom rounded-2xl p-5">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-3">Documents du Projet</p>
          <div className="flex flex-col gap-2 mb-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold
                    ${doc.type === 'pdf' ? 'bg-red-500' : 'bg-blue-500'}`}>
                    {doc.type === 'pdf' ? 'PDF' : 'IMG'}
                  </div>
                  <span className="text-[12px] text-text-secondary font-medium truncate max-w-[120px]">{doc.name}</span>
                </div>
                <button className="p-1.5 hover:bg-gray-200 rounded-lg transition">
                  <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          <button className="w-full py-2 border-2 border-dashed border-border-custom rounded-xl text-sm text-text-muted hover:border-primary hover:text-primary transition font-medium">
            + Téléverser un fichier
          </button>
        </div>

      </div>
        </div>
      </div>
    </>  
  );
}

