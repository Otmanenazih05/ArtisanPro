export default function StatCard({ icon, value, label, trend, color = 'teal', className = '' }) {
  const iconColors = {
    teal: 'bg-primary-light text-primary',
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-amber-100 text-warning',
    purple: 'bg-purple-100 text-purple-600',
    green: 'bg-green-100 text-success',
    red: 'bg-red-100 text-danger',
    orange: 'bg-accent-light text-accent',
  };

  return (
    <div className={`bg-white rounded-card shadow-card border border-border-custom p-5 flex items-center gap-4 ${className}`}>
      {/* Icon box */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconColors[color] || iconColors.teal}`}>
        {icon}
      </div>

      {/* Value + label */}
      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-text-primary leading-none">{value}</span>
          {trend && (
            <span className={`text-xs font-semibold ${trend > 0 ? 'text-success' : 'text-danger'}`}>
              {trend > 0 ? `+${trend}%` : `${trend}%`}
            </span>
          )}
        </div>
        <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mt-1">{label}</p>
      </div>
    </div>
  );
}
