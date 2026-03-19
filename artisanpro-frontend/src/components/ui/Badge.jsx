export default function Badge({ label, color = 'gray', className = '' }) {
  const colors = {
    teal: 'bg-primary-light text-primary',
    green: 'bg-green-100 text-success',
    red: 'bg-red-100 text-danger',
    amber: 'bg-amber-100 text-warning',
    gray: 'bg-gray-100 text-text-muted',
    orange: 'bg-accent-light text-accent',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-badge text-xs font-semibold ${colors[color] || colors.gray} ${className}`}>
      {label}
    </span>
  );
}
