export default function ProgressBar({ value = 0, className = '', showLabel = false }) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full ${className}`}>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${clamped}%`,
            background: 'linear-gradient(90deg, #1B6B72 0%, #E07B39 100%)',
          }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-text-muted text-right mt-1">{clamped}%</p>
      )}
    </div>
  );
}
