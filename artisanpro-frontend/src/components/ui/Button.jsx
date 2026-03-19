export default function Button({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  fullWidth = false,
  size = 'md',
}) {
  const base = `inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-150 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ${fullWidth ? 'w-full' : ''}`;

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm',
  };

  const variants = {
    primary: 'bg-primary text-white hover:bg-[#155a60] active:scale-[0.98] shadow-sm',
    secondary: 'bg-white text-primary border border-primary hover:bg-primary-light active:scale-[0.98]',
    ghost: 'bg-transparent text-text-muted hover:bg-gray-100 hover:text-text-secondary',
    accent: 'bg-accent text-white hover:bg-[#c9682a] active:scale-[0.98] shadow-sm',
    danger: 'bg-danger text-white hover:bg-[#a93226] active:scale-[0.98] shadow-sm',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
