import tools from '../data/tools.json';

export const getTools = () => {
  return Promise.resolve(tools.filter(t => t.annonceStatut === 'Publie'));
};

export const getToolById = (id) => {
  const tool = tools.find(t => t.id === id);
  return tool
    ? Promise.resolve(tool)
    : Promise.reject(new Error('Outil introuvable.'));
};

export const publishTool = (data) => {
  const newTool = {
    id: `tool${Date.now()}`,
    ...data,
    datePublication: new Date().toISOString().split('T')[0],
    vues: 0,
    annonceStatut: 'Publie',
  };
  return Promise.resolve(newTool);
};

export const getMyListings = (artisanId) => {
  return Promise.resolve(tools.filter(t => t.artisanId === artisanId));
};

export const archiveTool = (id) => {
  const tool = tools.find(t => t.id === id);
  if (!tool) return Promise.reject(new Error('Outil introuvable.'));
  return Promise.resolve({ ...tool, annonceStatut: 'Archive' });
};
