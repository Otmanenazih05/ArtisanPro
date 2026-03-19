const statusMap = {
  'En cours': { bg: 'bg-primary-light', text: 'text-primary' },
  'Termine': { bg: 'bg-green-100', text: 'text-success' },
  'En retard': { bg: 'bg-red-100', text: 'text-danger' },
  'En attente': { bg: 'bg-amber-100', text: 'text-warning' },
  'Publie': { bg: 'bg-primary-light', text: 'text-primary' },
  'Archive': { bg: 'bg-gray-100', text: 'text-text-muted' },
  'Paye': { bg: 'bg-green-100', text: 'text-success' },
  'Planifié': { bg: 'bg-blue-100', text: 'text-blue-600' },
  'En production': { bg: 'bg-purple-100', text: 'text-purple-700' },
  'Acompte reçu': { bg: 'bg-amber-100', text: 'text-warning' },
  'Finalisation': { bg: 'bg-teal-100', text: 'text-teal-700' },
  'Attente matériel': { bg: 'bg-orange-100', text: 'text-orange-600' },
};

export default function StatusBadge({ status, className = '' }) {
  const style = statusMap[status] || { bg: 'bg-gray-100', text: 'text-text-muted' };
  const displayLabel = status?.replace('_', ' ') || 'Inconnu';

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-badge text-xs font-semibold uppercase tracking-wide ${style.bg} ${style.text} ${className}`}>
      {displayLabel}
    </span>
  );
}
