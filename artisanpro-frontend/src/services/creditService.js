import credits from '../data/credits.json';

export const getCredits = (artisanId) => {
  if (artisanId) {
    return Promise.resolve(credits.filter(c => c.artisanId === artisanId));
  }
  return Promise.resolve(credits);
};

export const getCreditById = (id) => {
  const credit = credits.find(c => c.id === id);
  return credit
    ? Promise.resolve(credit)
    : Promise.reject(new Error('Crédit introuvable.'));
};

export const createCredit = (data) => {
  const newCredit = {
    id: `cr${Date.now()}`,
    ...data,
    statut: 'En cours',
    soldeRestant: data.montant,
    paiements: [],
  };
  return Promise.resolve(newCredit);
};

export const markEcheancePaid = (creditId, echeanceId) => {
  const credit = credits.find(c => c.id === creditId);
  if (!credit) return Promise.reject(new Error('Crédit introuvable.'));
  const updated = {
    ...credit,
    echeances: credit.echeances.map(e =>
      e.id === echeanceId ? { ...e, statut: 'Paye' } : e
    ),
  };
  return Promise.resolve(updated);
};
