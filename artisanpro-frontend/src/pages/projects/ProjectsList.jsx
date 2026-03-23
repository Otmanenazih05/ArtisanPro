import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";

function ProjectsList() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const navigate = useNavigate();

  const filteredProjects = projectsData.filter((p) => {
    if (activeFilter === 'Tous') return true;
    if (activeFilter === 'En cours') return p.status === 'EN COURS';
    if (activeFilter === 'Terminé') return p.status === 'TERMINÉ';
    if (activeFilter === 'En retard') return p.status === 'EN RETARD';
    return true;
  });

  return (
    <>
      <Sidebar />
      <div className="ml-[260px] pt-16">
        <Topbar title="Mes Projets" />
        <div className="p-8">
          <div className="pb-6">
            {/* Custom topbar content would go here if needed */}
          </div>

      {/* Filter tabs + actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-1 bg-white border border-border-custom rounded-xl p-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150
                ${activeFilter === f
                  ? 'bg-white shadow text-text-primary border border-border-custom'
                  : 'text-text-muted hover:text-text-primary'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-border-custom rounded-lg text-sm text-text-secondary hover:bg-gray-50 transition">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Derniers 30 jours
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <button className="p-2 bg-white border border-border-custom rounded-lg hover:bg-gray-50 transition">
            <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M6 8h12M9 12h6" />
            </svg>
          </button>

          <button
            onClick={() => navigate('/projects/create')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Créer un projet
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {statsData.map((stat) => (
          <div key={stat.label} className="bg-white border border-border-custom rounded-xl p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-full ${stat.bgColor} flex items-center justify-center flex-shrink-0`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wide">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Project cards */}
      <div className="grid grid-cols-3 gap-5">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`bg-white border border-border-custom rounded-xl border-t-4 ${project.borderColor} p-5 flex flex-col gap-4 hover:shadow-md transition-shadow`}
          >
            {/* Status + menu */}
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-semibold px-3 py-1 rounded-full ${project.statusColor}`}>
                {project.status}
              </span>
              <button className="p-1 hover:bg-gray-100 rounded-lg transition">
                <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                </svg>
              </button>
            </div>

            {/* Title + description */}
            <div>
              <h3 className="text-[15px] font-bold text-text-primary mb-1">{project.title}</h3>
              <p className="text-[13px] text-text-muted leading-relaxed">{project.description}</p>
            </div>

            {/* Artisan */}
            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
              <div className={`w-7 h-7 rounded-full ${project.avatarBg} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                {project.avatarInitials}
              </div>
              <span className="text-sm text-text-secondary font-medium">{project.artisan}</span>
            </div>

            {/* Progression */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wide">Progression</span>
                <span className={`text-[13px] font-bold ${project.progressTextColor}`}>{project.progression}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full">
                <div
                  className={`h-1.5 rounded-full ${project.progressColor}`}
                  style={{ width: `${project.progression}%` }}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-border-custom">
              <div>
                {project.retardLabel
                  ? <p className="text-[10px] font-semibold text-red-500 uppercase tracking-wide mb-0.5">{project.retardLabel}</p>
                  : <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wide mb-0.5">{project.dateLabel}</p>
                }
                <p className="text-[13px] font-semibold text-text-primary">{project.dateValue}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-lg text-[13px] font-semibold
                  ${project.status === 'EN RETARD' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'}`}>
                  {project.budget}
                </span>
                <button className="p-1.5 hover:bg-gray-100 rounded-lg transition">
                  <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
        </div>
      </div>
    </>
  );
}

const statsData = [
  {
    label: 'TOTAL PROJETS',
    value: '24',
    color: 'text-text-primary',
    bgColor: 'bg-gray-100',
    icon: (
      <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    label: 'EN COURS',
    value: '12',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    icon: (
      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: 'TERMINÉS',
    value: '09',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    icon: (
      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: 'EN RETARD',
    value: '03',
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    icon: (
      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const projectsData = [
  {
    id: 1,
    status: 'EN COURS',
    statusColor: 'bg-orange-100 text-orange-700',
    borderColor: 'border-t-orange-500',
    title: 'Rénovation Villa Majorelle',
    description: "Installation de zelliges traditionnels et réfection complète de la terrasse...",
    artisan: 'Laila Benjelloun',
    avatarInitials: 'LB',
    avatarBg: 'bg-orange-400',
    progression: 65,
    progressColor: 'bg-yellow-600',
    progressTextColor: 'text-text-primary',
    dateLabel: 'ÉCHÉANCE',
    dateValue: '15 Oct. 2023',
    budget: '12,500 MAD',
    retardLabel: null,
  },
  {
    id: 2,
    status: 'TERMINÉ',
    statusColor: 'bg-green-100 text-green-700',
    borderColor: 'border-t-green-500',
    title: 'Mobilier Cèdre Sculpté',
    description: "Conception et fabrication d'un ensemble de salon traditionnel en...",
    artisan: 'Omar Alaoui',
    avatarInitials: 'OA',
    avatarBg: 'bg-blue-400',
    progression: 100,
    progressColor: 'bg-green-500',
    progressTextColor: 'text-green-600',
    dateLabel: 'TERMINÉ LE',
    dateValue: '02 Sep. 2023',
    budget: '8,200 MAD',
    retardLabel: null,
  },
  {
    id: 3,
    status: 'EN RETARD',
    statusColor: 'bg-red-100 text-red-600',
    borderColor: 'border-t-red-500',
    title: 'Ferronnerie Portails Ryad',
    description: "Forge artisanale de deux portails monumentaux en fer forgé avec...",
    artisan: 'Sara El Fassi',
    avatarInitials: 'SF',
    avatarBg: 'bg-purple-400',
    progression: 30,
    progressColor: 'bg-red-500',
    progressTextColor: 'text-red-500',
    dateLabel: '25 Sep. 2023',
    dateValue: '25 Sep. 2023',
    budget: '24,000 MAD',
    retardLabel: 'RETARD: 5 JOURS',
  },
];

const filters = ['Tous', 'En cours', 'Terminé', 'En retard'];

export default ProjectsList;

