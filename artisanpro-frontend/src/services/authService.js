import users from '../data/users.json';

export const loginUser = (email, password) => {
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    return Promise.resolve(user);
  }
  return Promise.reject(new Error('Email ou mot de passe incorrect.'));
};

export const registerUser = (userData) => {
  const newUser = {
    id: `u${Date.now()}`,
    ...userData,
    statut: userData.role === 'artisan' ? 'en_attente' : 'actif',
    nombreProjets: 0,
  };
  return Promise.resolve(newUser);
};

export const getCurrentUser = () => {
  return Promise.resolve(users[0]);
};
