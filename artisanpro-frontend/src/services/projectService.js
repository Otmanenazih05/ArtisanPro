import projects from '../data/projects.json';

export const getProjects = (artisanId) => {
  if (artisanId) {
    return Promise.resolve(projects.filter(p => p.artisanId === artisanId));
  }
  return Promise.resolve(projects);
};

export const getProjectsByClient = (clientId) => {
  return Promise.resolve(projects.filter(p => p.clientId === clientId));
};

export const getProjectById = (id) => {
  const project = projects.find(p => p.id === id);
  return project
    ? Promise.resolve(project)
    : Promise.reject(new Error('Projet introuvable.'));
};

export const createProject = (data) => {
  const newProject = {
    id: `p${Date.now()}`,
    ...data,
    statut: 'En cours',
    progression: 0,
    etapes: [],
  };
  return Promise.resolve(newProject);
};

export const updateProject = (id, data) => {
  const project = projects.find(p => p.id === id);
  if (!project) return Promise.reject(new Error('Projet introuvable.'));
  return Promise.resolve({ ...project, ...data });
};
